# Storyboard — Lesson 3: "The Number Line"

**Runtime:** ~110s · **Tone:** nature documentary about ranges · **Palette:** navy/gold on cream
**Visual style:** almost pure Manim — a real number line of versions is the whole video. This is
the lesson where a generative-looking motion graphic pays for itself; Manim does it exactly.

| # | Dur | Visual | Narration | On-screen text |
|---|-----|--------|-----------|----------------|
| 1 | 10s | Number line renders: ticks at 1.2.3, 1.2.4, 1.3.0, 1.9.9, 2.0.0, 2.0.1. | "Consumers don't pin one version. They declare a range — a set of versions they'll accept. Let's draw one." | `version space` |
| 2 | 20s | `^1.2.3` appears as a bracket: highlight fills from 1.2.3 up to (not including) 2.0.0. Ticks inside light up gold; 2.0.0+ stays grey. | "The caret: allow anything that doesn't touch the left-most non-zero component. For 1.2.3, that's the major. Minors and patches fly; the major is sacred." | `^1.2.3  :=  >=1.2.3 <2.0.0` |
| 3 | 15s | Same line, new bracket: `~1.2.3` highlights only 1.2.3 → 1.3.0 (exclusive). 1.3.0 dims dramatically. | "The tilde: roughly this minor. Patch-level changes only. The caret is optimistic; the tilde is paranoid." | `~1.2.3  :=  >=1.2.3 <1.3.0` |
| 4 | 15s | Line shifts to 0.x: `^0.2.3` bracket shrinks to <0.3.0; `^0.0.3` shrinks to <0.0.4. | "Pre-1.0, the caret gets conservative on purpose. 0.x means nothing is stable — the range encodes that instability directly." | `^0.2.3 → <0.3.0 · ^0.0.3 → <0.0.4` |
| 5 | 20s | Pre-release ladder rises above the line: 1.0.0-alpha → alpha.1 → beta → rc.1 → 1.0.0, each step slightly higher, all below the release tick which glows. | "Pre-releases sort before their release, always. An alpha is an invitation, not an arrival. And build metadata? Ignore it — two versions differing only by build are equivalent. It's the part of semver everyone agrees to ignore, together." | `1.0.0-rc.1 < 1.0.0 · +build ignored` |
| 6 | 10s | Zoom out; the whole line fits in the SVU seal. | "Caret, tilde, pre-release, metadata — the full grammar. Your CI is the referee." | `SemVer University — Lesson 3` |

**Manim/slides notes:** one Manim scene file, six `Scene.play` chunks; the number line is a
`NumberLine` VMobject with tick labels. This is the highest Manim-value lesson — build it first
if we render only one video as a demo.
**Audio:** TTS per scene; scene 5's ladder gets ascending chime per step (synthesized).
