#!/usr/bin/env bash
# render.sh — render one lesson's scenes (or all) and stitch a draft MP4.
#
# usage:
#   ./render.sh 3        # lesson 3, low-quality draft
#   ./render.sh all      # every lesson
#
# Drafts render at -ql (480p15) into media/videos/lesson_N/480p15/ and get
# concatenated into media/lesson_N-draft.mp4. For production renders, pass a
# quality flag as the second argument (e.g. ./render.sh 3 -qh) and stitch
# from the matching output directory (1080p60).
set -euo pipefail
cd "$(dirname "$0")"

PY=.venv/bin/python
if [ ! -x "$PY" ]; then
  echo "no .venv here — bootstrap with:"
  echo "  uv venv --python 3.13 .venv && uv pip install --python .venv/bin/python manim"
  exit 1
fi

QUALITY="${2:--ql}"
case "$QUALITY" in
  -ql) OUTDIR_HINT="480p15" ;;
  -qm) OUTDIR_HINT="720p30" ;;
  -qh) OUTDIR_HINT="1080p60" ;;
  -qk) OUTDIR_HINT="2160p60" ;;
  *) echo "unknown quality flag: $QUALITY"; exit 1 ;;
esac

if [ "$1" = "all" ]; then
  LESSONS="1 2 3 4 5"
else
  LESSONS="$1"
fi

for n in $LESSONS; do
  [ -f "lesson_$n.py" ] || { echo "no lesson_$n.py"; exit 1; }
  # Discover scene classes straight from the source — no hand-maintained list.
  SCENES=$($PY - "$n" <<'EOF'
import re, sys
n = sys.argv[1]
src = open(f"lesson_{n}.py").read()
print(" ".join(re.findall(rf"class (L{n}S\d+_\w+)", src)))
EOF
)
  echo "==> lesson $n: $SCENES"
  # shellcheck disable=SC2086
  $PY -m manim "$QUALITY" "lesson_$n.py" $SCENES

  OUT="media/videos/lesson_$n/$OUTDIR_HINT"
  : > "$OUT/concat.txt"
  for scene in $SCENES; do
    # concat entries resolve relative to the list file's directory — bare names.
    printf "file '%s.mp4'\n" "$scene" >> "$OUT/concat.txt"
  done
  (cd "$OUT" && ffmpeg -y -f concat -safe 0 -i concat.txt -c copy "../../../lesson_$n-draft.mp4" 2>/dev/null)
  echo "==> media/lesson_$n-draft.mp4"
done