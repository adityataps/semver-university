# Storyboard — Lesson 1: "The Day the Padding Stopped"

**Runtime:** ~90s · **Tone:** documentary tragedy → absurd shrug · **Palette:** navy/gold
**Visual style:** flat motion graphics; the left-pad string rendered as literal spaces you can see.

| # | Dur | Visual | Narration | On-screen text |
|---|-----|--------|-----------|----------------|
| 1 | 8s | Black screen. A single string appears: `"Hello"`, padded with visible space-blocks to a width. | "This is left-pad. Eleven lines of code. It adds spaces to a string. That's it. That's the whole package." | `left-pad@1.3.0 — 11 lines` |
| 2 | 10s | Zoom out: the string is a tile in a huge dependency pyramid; thousands of tiles stack above it. | "But it was a dependency of a dependency of a dependency of half the JavaScript ecosystem." | "~1.5 billion downloads / week" |
| 3 | 12s | A developer avatar types `/unpublish`. The pyramid loses its bottom tile; every tile above it shakes and collapses into red X marks. | "In 2016, during a naming dispute, the author deleted it. Builds around the world broke overnight. Not because the code was bad — because nobody agreed on what a package's existence was worth." | `BUILD FAILED` stamps cascade |
| 4 | 12s | Split screen: left, "versions as bookkeeping" (a number ticking up, meaningless); right, "versions as promises" (three slots: MAJOR/MINOR/PATCH lighting up with arrows to consumers). | "The lesson wasn't 'never depend on small packages.' It was that software needs a shared language for change. A version number should be a promise, not a label." | `MAJOR · MINOR · PATCH` |
| 5 | 8s | The three slots from scene 4 morph into the SVU seal. Tagline fades in. | "Semantic Versioning is that language. Welcome to SemVer University, where the promises are fake and the curriculum is not." | `SemVer University — est. 1.0.0` |

**Manim/slides notes:** scenes 1–3 are slides + shake/collapse animation (HTML→PNG + ffmpeg, or a
single Manim scene). Scene 4's split screen is the one Manim candidate: two-panel transform.
**Audio:** one TTS pass per scene; leave 0.5s breath between scenes; scene 3 gets a low "collapse"
whoosh (synthesized, no assets needed).
