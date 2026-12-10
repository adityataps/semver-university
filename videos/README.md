# 🎬 Lecture Videos — pipeline & storyboards

Plan: every lesson gets a short narrated video (~60–120s) built from a **storyboard** like the ones
in `storyboards/`. No generative video model needed — the pipeline is code, which keeps it
deterministic, cheap, and on-brand for a university that versioned its own jokes at 1.0.0.

## Pipeline (storyboard → MP4)

1. **Storyboard** (`storyboards/lesson-N.md`) — scene list: visual direction, narration line,
   on-screen text, duration. Written first; the video is a transcription of the storyboard.
2. **Narration** — each scene's narration line → TTS audio (Hermes `text_to_speech` tool, or any
   local TTS). One WAV/MP3 per scene.
3. **Visuals** — per scene, one of:
   - **Manim** scene for the mathy bits (number lines for `^`/`~` ranges, precedence ordering,
     the "bump ceremony" counter animations). Repo convention: `manim/scene_N.py`.
   - **Slides** (HTML → PNG via headless browser, or PIL) for title cards and quotes.
4. **Assembly** — `ffmpeg`: concat scene clips, mux narration, add gentle transitions.
   One command per lesson: `make lesson-N.mp4`.
5. **Embed** — drop the MP4 into the lesson page's `.video-slot` (currently a dashed placeholder
   pointing at the storyboard). Host in-repo or as a GitHub release asset if it gets big.

## Status

| Lesson | Storyboard | Audio | Visuals | Render |
|---|---|---|---|---|
| 1 — The Day the Padding Stopped (left-pad) | ✅ | ⬜ | ⬜ | ⬜ |
| 2 — The Bump Ceremony | ✅ | ⬜ | ⬜ | ⬜ |
| 3 — The Number Line (Manim ranges) | ✅ | ⬜ | ⬜ | ⬜ |
| 4 — Forbidden Bump Techniques (museum tour) | ✅ | ⬜ | ⬜ | ⬜ |
| 5 — The Yank (courtroom drama) | ✅ | ⬜ | ⬜ | ⬜ |

## Why not a generative video model?

Qwen (and any LLM) writes the storyboard and the code — it doesn't render frames. Frame rendering
is a different model class (Wan, LTX-Video, HunyuanVideo — or APIs like Veo/Sora/Runway). For
teaching version numbers, code-generated motion is both cheaper and funnier: a Manim number line
can't hallucinate, and a courtroom drama about a deprecated tag doesn't need diffusion steps.
If we ever want true AI-generated B-roll, the homelab GPU route (Wan/LTX) is a separate project.
