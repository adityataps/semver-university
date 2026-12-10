# Storyboard — Lesson 2: "The Bump Ceremony"

**Runtime:** ~100s · **Tone:** stuffy graduation ceremony for a number · **Palette:** navy/gold
**Visual style:** three giant version slots (X . Y . Z) as the recurring set; a confused consumer
character (simple stick figure with a laptop) reacts to each bump.

| # | Dur | Visual | Narration | On-screen text |
|---|-----|--------|-----------|----------------|
| 1 | 10s | Title card: a podium. A version number `1.2.3` walks up to it wearing a graduation cap. | "Every release is a ceremony. The question is always the same: which number do you bump — and what are you promising?" | `The Bump Ceremony` |
| 2 | 15s | A bug squashed icon. The Z slot ticks 3→4. The consumer's laptop keeps working; they shrug. | "PATCH: you fixed something. Nothing the consumer wrote will break. The contract is unchanged — you just kept it better." | `PATCH — x.y.Z ↑ · "it was always a bug"` |
| 3 | 15s | A gift-wrapped new option appears in the API drawer. The Y slot ticks 2→3, Z resets to 0. The consumer waves at the new toy without dropping their old code. | "MINOR: you added something, backward-compatibly. Existing code keeps working; new code gets a toy. Note the reset — a new minor is a fresh start, not a continuation of the bug-fix line." | `MINOR — x.Y.0 ↑ · "it was always a feature"` |
| 4 | 20s | Dramatic lighting. A function gets renamed on stage; the consumer's laptop catches fire. The X slot ticks, everything below resets to 0.0. | "MAJOR: you changed something. Things the consumer wrote WILL break — deliberately, with notice. Same signature, different outcome? Still breaking. Semver protects semantics, not syntax." | `MAJOR — X.0.0 ↑ · "it was always broken. For you."` |
| 5 | 12s | The consumer, now calm, reads a changelog; fire out; they nod. Cut to the 0.y.z card: "everything may change, no promises." | "Before 1.0.0, none of this applies — 0.x means initial development, no guarantees. Ship 1.0.0 when the API stabilizes. From then on, the world watches every break." | `0.y.z = no promises · 1.0.0 = promises start` |
| 6 | 8s | Seal card. | "Three numbers. Three promises. That's the whole ceremony." | `SemVer University — Lesson 2` |

**Manim/slides notes:** the X.Y.Z slots are one reusable Manim component (TransformBetweenAnimation
on the digits). Scene 4 is the money shot — give it the best animation budget.
**Audio:** ceremony ambience under scenes 1–4 (low, optional); TTS per scene.
