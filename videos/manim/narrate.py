#!/usr/bin/env python3
"""narrate.py — voice the silent lesson drafts with Kokoro (OpenAI-compatible).

Reads each scene's manim subcaption SRT, synthesizes the cue text with the
configured voice, packs cues sequentially from the scene start, and muxes the
result onto the scene. Manim's SRT windows are animation beats, not narration
lengths, so cue timing is recomputed: if a scene's narration overruns the
animation, one scene-level speed ramp is applied (capped), and any remaining
overflow extends the video with a freeze-frame of the last frame — words are
never cut and cues never overlap.

usage:
  python narrate.py 3            # lesson 3
  python narrate.py all          # every lesson
  python narrate.py 3 --voice af_heart --speed 1.0

Requires the Kokoro server (default http://127.0.0.1:8880) and ffmpeg.
Outputs: media/narrated/<scene>.mp4, media/lesson_N-narrated.mp4/.srt
"""
import argparse
import json
import re
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
MEDIA = HERE / "media"
NARRATED = MEDIA / "narrated"
SERVER = "http://127.0.0.1:8880"
MAX_RAMP = 1.20   # absolute ceiling on scene-level speed compensation
SAMPLE_RATE = 24000


def sh(*args, **kw):
    return subprocess.run(args, check=True, capture_output=True, text=True, **kw)


def probe_duration(path):
    out = sh("ffprobe", "-v", "error", "-show_entries", "format=duration",
             "-of", "csv=p=0", str(path)).stdout.strip()
    return float(out)


def scenes_for(lesson):
    src = (HERE / f"lesson_{lesson}.py").read_text()
    return re.findall(rf"class (L{lesson}S\d+_\w+)", src)


def parse_srt(path):
    """Return [(start_sec, end_sec, text), ...] from a manim subcaption SRT."""
    if not path.exists():
        return None
    cues = []
    block = re.split(r"\n\s*\n", path.read_text().strip())
    ts_re = re.compile(
        r"(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)")
    for b in block:
        lines = [l for l in b.splitlines() if l.strip()]
        if not lines:
            continue
        ti = next((i for i, l in enumerate(lines) if ts_re.search(l)), None)
        if ti is None:
            continue
        m = ts_re.search(lines[ti])
        if m is None:
            continue
        g = [int(x) for x in m.groups()]
        start = g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000
        end = g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000
        text = " ".join(lines[ti + 1:]).strip()
        if text:
            cues.append((start, end, text))
    return cues or None


def tts(text, voice, speed, out_wav):
    body = json.dumps({
        "model": "kokoro", "input": text, "voice": voice,
        "response_format": "wav", "speed": speed,
    }).encode()
    req = urllib.request.Request(
        f"{SERVER}/v1/audio/speech", data=body,
        headers={"Content-Type": "application/json"})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                out_wav.write_bytes(r.read())
            return True
        except Exception as e:  # noqa: BLE001
            if attempt == 2:
                print(f"    TTS FAILED: {e}", file=sys.stderr)
                return False
            time.sleep(2 * (attempt + 1))


def synth_scene(cues, voice, base_speed, vdur, tag):
    """Synthesize all cues of a scene; pack sequentially; ramp once if needed.
    Returns (audio_wav, placed_cues[(start, dur, text)], speed_used) or None."""
    # pass 1: baseline durations
    items = []  # (wav_path, duration, text)
    for ci, (_s, _e, text) in enumerate(cues):
        wav = NARRATED / "cues" / f"{tag}_c{ci}.wav"
        if not tts(text, voice, base_speed, wav):
            return None
        items.append((wav, probe_duration(wav), text))
    total = sum(it[1] for it in items)
    speed = base_speed
    # one scene-level ramp when narration overruns the animation
    if total > vdur and base_speed * vdur / total < MAX_RAMP:
        speed = min(MAX_RAMP, base_speed * total / vdur * 1.02)
        items = [(it[0], probe_duration(it[0]) if tts(it[2], voice, speed, it[0]) else -1, it[2])
                 for it in items]
        if any(it[1] < 0 for it in items):
            return None
        total = sum(it[1] for it in items)
    # pack sequentially from t=0
    placed = []
    t = 0.0
    for wav, dur, text in items:
        placed.append((t, dur, text))
        t += dur
    # concatenate cue wavs into one scene track, padded/trimmed to final length
    aud = NARRATED / f"{tag}.m4a"
    final_len = max(total, vdur)
    if len(items) == 1:
        src = str(items[0][0])
        sh("ffmpeg", "-y", "-i", src, "-af",
           f"apad,atrim=0:{final_len:.3f}", "-ar", str(SAMPLE_RATE),
           "-c:a", "aac", "-b:a", "96k", str(aud))
    else:
        lst = NARRATED / "cues" / f"{tag}_list.txt"
        lst.write_text("".join(f"file '{it[0]}'\n" for it in items))
        sh("ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst),
           "-af", f"apad,atrim=0:{final_len:.3f}", "-ar", str(SAMPLE_RATE),
           "-c:a", "aac", "-b:a", "96k", str(aud))
    return aud, placed, speed, total


def fmt_ts(sec):
    ms = int(round(sec * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def narrate_lesson(lesson, voice, speed0):
    scenes = scenes_for(lesson)
    outdir = MEDIA / f"videos/lesson_{lesson}/480p15"
    scene_files = []
    lesson_srt = []
    offset = 0.0
    print(f"==> lesson {lesson}: {len(scenes)} scenes")
    for scene in scenes:
        vid = outdir / f"{scene}.mp4"
        if not vid.exists():
            print(f"  !! missing {vid} — render first; skipping scene")
            continue
        vdur = probe_duration(vid)
        cues = parse_srt(outdir / f"{scene}.srt")
        res = synth_scene(cues, voice, speed0, vdur, scene) if cues else None
        outv = NARRATED / f"{scene}.mp4"
        if res:
            aud, placed, speed, total = res
            note = f" speed={speed:.2f}" if speed > speed0 + 0.01 else ""
            if total > vdur:
                note += f" freeze=+{total - vdur:.1f}s"
            print(f"  {scene}: audio {total:.1f}s / video {vdur:.1f}s{note}")
            for (s, d, text) in placed:
                lesson_srt.append((offset + s, offset + min(s + d, vdur + (total - vdur if total > vdur else 0)), text))
            # extend video with a freeze-frame if narration overruns
            if total > vdur:
                sh("ffmpeg", "-y", "-i", str(vid), "-vf",
                   f"tpad=stop_mode=clone:stop_duration={total - vdur:.3f}",
                   "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                   "-an", str(outv))
            else:
                sh("ffmpeg", "-y", "-i", str(vid), "-c", "copy", "-an", str(outv))
            sh("ffmpeg", "-y", "-i", str(outv), "-i", str(aud),
               "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
               "-c:a", "copy", str(outv.with_name(scene + "_av.mp4")))
            outv = outv.with_name(scene + "_av.mp4")
        else:
            print(f"  {scene}: no narration (silent)")
            sh("ffmpeg", "-y", "-f", "lavfi", "-i",
               f"anullsrc=r={SAMPLE_RATE}:cl=stereo", "-t", f"{vdur:.3f}",
               "-c:a", "aac", "-b:a", "96k", str(NARRATED / f"{scene}.m4a"))
            sh("ffmpeg", "-y", "-i", str(vid), "-i", str(NARRATED / f"{scene}.m4a"),
               "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
               "-c:a", "copy", "-shortest", str(outv))
        scene_files.append(outv)
        offset += probe_duration(outv)
    concat = NARRATED / f"lesson_{lesson}_concat.txt"
    concat.write_text("".join(f"file '{p.name}'\n" for p in scene_files))
    final = MEDIA / f"lesson_{lesson}-narrated.mp4"
    sh("ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat),
       "-c", "copy", str(final))
    srt_path = MEDIA / f"lesson_{lesson}-narrated.srt"
    blocks = []
    for i, (s, e, text) in enumerate(lesson_srt, 1):
        blocks.append(f"{i}\n{fmt_ts(s)} --> {fmt_ts(e)}\n{text}\n")
    srt_path.write_text("\n".join(blocks))
    print(f"==> {final.name} ({probe_duration(final):.1f}s) + {srt_path.name}")
    return final


def main():
    global SERVER
    ap = argparse.ArgumentParser()
    ap.add_argument("lesson", help="lesson number 1-5, or 'all'")
    ap.add_argument("--voice", default="af_heart")
    ap.add_argument("--speed", type=float, default=1.0)
    ap.add_argument("--server", default=None)
    args = ap.parse_args()
    if args.server:
        SERVER = args.server
    NARRATED.mkdir(parents=True, exist_ok=True)
    (NARRATED / "cues").mkdir(exist_ok=True)
    lessons = ["1", "2", "3", "4", "5"] if args.lesson == "all" else [args.lesson]
    for n in lessons:
        narrate_lesson(n, args.voice, args.speed)


if __name__ == "__main__":
    main()