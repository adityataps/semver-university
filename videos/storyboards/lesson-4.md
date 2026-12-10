# Storyboard — Lesson 4: "Forbidden Bump Techniques"

**Runtime:** ~100s · **Tone:** museum after-hours tour / nature documentary voice · **Palette:**
navy/gold; each "exhibit" is a framed plaque, like a natural-history museum of bad practices.

| # | Dur | Visual | Narration | On-screen text |
|---|-----|--------|-----------|----------------|
| 1 | 10s | Museum doors open. Title plaque on the wall. | "Welcome to the Museum of Forbidden Bump Techniques. Please don't touch the exhibits. Several of you will." | `Forbidden Bump Techniques` |
| 2 | 15s | Exhibit A: a MINOR version with a MAJOR hiding inside its jacket, sneaking past a `^` bracket gate. The gate alarm blinks. | "Exhibit A: the stealth major — a breaking change shipped inside a minor, hoping nobody diffs the behavior. The caret exists to catch this. The stealth major exists to disappoint the caret." | `Exhibit A: Stealth Major` |
| 3 | 12s | Exhibit B: a version number being bumped purely for fun, confetti for a MAJOR, a changelog reading "vibes." | "Exhibit B: fun majors. Bumping the number 'for the aesthetic.' The number means something; don't decorate with it." | `Exhibit B: Fun Majors` |
| 4 | 15s | Exhibit C: a 0.x version in a glass case, dust sheet, "est. 2019 — still 0.1.0." A consumer avatar walks past, pins exact versions, looks pained. | "Exhibit C: 0.x purgatory. Years at zero is a trust problem, not a versioning strategy. Consumers either pin exact versions — and rot — or they leave." | `Exhibit C: 0.x Purgatory` |
| 5 | 15s | Exhibit D: a continuously-deployed service with no door (nobody downloads it), wearing a semver label like a name tag on a ghost. | "Exhibit D: semver on a continuous-delivery service with no external consumers. No artifact, no contract — the ceremony has no congregation. Version your API instead." | `Exhibit D: Ceremony, No Congregation` |
| 6 | 13s | Exhibit E: two plaques side by side — `v3.2.1` and `v2026.12` — fighting in a bracket. A package manager shrugs both into the bin. | "Exhibit E: mixing CalVer and SemVer in one product line. A dialect nobody parses — including your package managers. Pick a scheme." | `Exhibit E: The Untranslatable` |
| 7 | 10s | Final door: a mirror. The viewer's reflection wears a "MAJOR" sash. | "The last exhibit is always the mirror. Semver is a contract, not a self-esteem exercise." | `SemVer University — Lesson 4` |

**Manim/slides notes:** all slides — framed plaques are a reusable template (border + caption +
spotlight gradient). Scene 2's "sneaking past the gate" is the only animation beat; a simple
translate + alarm blink suffices.
**Audio:** TTS per scene; museum ambience (very low) + one comedic alarm sting in scene 2.
