# Storyboard — Lesson 5: "The Yank"

**Runtime:** ~95s · **Tone:** courtroom drama, barely contained absurdity · **Palette:** navy/gold;
wood-panel background drawn as simple flat shapes.

| # | Dur | Visual | Narration | On-screen text |
|---|-----|--------|-----------|----------------|
| 1 | 8s | Courtroom. The defendant: a version tag `1.2.3` in cuffs. The charge scrolls on the screen behind it. | "The case of the registry vs. version 1.2.3. The charge: rewriting history after publication." | `THE PEOPLE vs. v1.2.3` |
| 2 | 12s | Prosecution: a consumer avatar holds up a lockfile pointing at 1.2.3; behind it, a timeline showing the tag moving to different code. | "The prosecution notes that 1.2.3 was published, installed, trusted — and then re-published with different code under the same name. A contract, retconned." | `Evidence: tag moved` |
| 3 | 12s | Defense: a sweating developer avatar argues "but it was a typo!" The judge (the SVU seal with a wig) remains unconvinced. | "The defense argues it was 'just a typo.' The court's position: published versions are immutable. Typos are fixed by shipping 1.2.4, not by time-travel." | `Immutable per institutional policy` |
| 4 | 15s | Verdict sequence: gavel. Then a montage of the approved alternatives — 1.2.4 appears with a fix ✓; 1.2.3 gets a DEPRECATED stamp with an arrow to 1.2.4; the registry grays it out of default resolution. | "The approved remedies: ship the fix, deprecate the broken version with a pointer, yank it from default resolution. Deprecate — don't delete. History has consumers." | `Deprecate, don't delete` |
| 5 | 15s | The camera pans to the wall of the courtroom: framed changelogs. Each one maps Added/Changed/Deprecated/Removed/Fixed onto the three numbers. | "And the changelog — the human face of semver. Every bump deserves a line. A version without a story is just noise." | `Keep a Changelog` |
| 6 | 13s | Final beat: the certificate from the exam appears, stamped IMMUTABLE, signed by the Dean of Minor Bumps and the President of Major Breaks. | "Which is why our certificates are immutable too. Institutional consistency is not a feature. It's a personality disorder with a seal on it. Class dismissed." | `SemVer University — Lesson 5 · EST. 1.0.0` |

**Manim/slides notes:** courtroom is a static slide set with character swaps per scene (cheap);
scene 4's montage is the only multi-beat animation. The gavel strike can be a single frame-shake.
**Audio:** TTS per scene; gavel bang (synthesized thump) on scene 4's verdict; room tone underneath.
