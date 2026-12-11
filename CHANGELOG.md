# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Per institutional policy: published entries are never revised, only deprecated.

## [Unreleased]

## [1.11.1] - 2026-12-11

### Changed

- "Joke certification" is now "certi-fiction" everywhere it appeared: the
  footer on every page, the home page's browser title and social-share
  titles, the tagline on the share image, and the README. The Office has
  coined a term, and like everything else here, it is unaccredited.

## [1.11.0] - 2026-12-11

### Added

- The landing page names the course: a gold-outlined badge under the
  university name reads THE COURSE · From 0.0.0 to Hero. The certificate,
  the PDF and the search metadata already used the title; the first page a
  visitor sees now does too.

### Fixed

- Phones get the screen back. At phone widths the header no longer sticks to
  the top (it pinned about a fifth of the screen and hid the top of each exam
  question) and packs into two rows instead of three. Lesson titles shrink,
  with their parenthetical subtitles on a smaller second line. The
  certificate name scales to the screen and no longer spills past the frame
  on a 320px phone. Footer icons get 44px tap targets. Desktop is unchanged.

## [1.10.1] - 2026-12-11

### Fixed

- The credential ID no longer wraps on the certificate preview. The details
  row gave each column about 145px, and a 17-character ID needs about 160px,
  so it broke at its last hyphen. The certificate frame widens from 860px to
  960px, the details row from 660px to 780px, and the ID is now kept on one
  line, so a narrow window wraps the other columns instead. A credential ID
  is one token; the Office does not hyphenate identity.

## [1.10.0] - 2026-12-11

### Added

- The certificate now names its issuer: `semver.tapshalkar.com` sits as the
  last line inside the frame, on both the on-page preview and the PDF, where
  it is a clickable link. The fine print moved up 6pt to make room. A
  credential that verifies against nothing now at least points somewhere.

## [1.9.0] - 2026-12-11

### Added

- SEO metadata on all eight pages: search keywords, canonical URLs on the
  custom domain, Open Graph / Twitter cards with a dedicated 1200×630 card,
  plus `robots.txt` and `sitemap.xml`. The home page also carries a JSON-LD
  `Course` block. Invisible to students, legible to machines — the Office of
  Version Integrity regards search engines as yet another form of examiner.

### Changed

- The course is now titled "From 0.0.0 to Hero" — on the certificate
  preview, the downloadable PDF, and the home page's JSON-LD `Course` block.
  PDFs already downloaded keep the old title; per institutional policy, they
  are not revised, only outlived.

## [1.8.0] - 2026-12-11

### Added

- Footer icon links: the source on GitHub, the author's website
  (tapshalkar.com), and LinkedIn. A joke university must still acknowledge
  the existence of the non-joke internet.
- The footer version now reads live from the GitHub releases feed, so the
  institution can no longer claim a version it has not shipped. The
  committed seed stands as fallback when offline or rate-limited.

## [1.7.2] - 2026-12-11

### Fixed

- Captions now render. The WebVTT sidecars were written with SRT-style comma
  milliseconds (`00:00:02,867`), but the WebVTT spec requires a decimal point —
  so browsers parsed zero cues and displayed nothing while the track reported
  itself loaded. All five caption tracks are now punctuated correctly.

### Removed

- The custom `Captions: ON/OFF` button and `assets/js/player.js`. Caption
  control is now the player's native menu alone ("English captions"). The Office
  had approved two redundant controls for accessibility; on review, it was
  determined that one broken control is already too many.

## [1.7.1] - 2026-12-11

### Changed

- Lecture videos moved to the top of the lesson pages, directly beneath the
  lesson intro: watch first, read after. The Office considers this the
  correct order of operations and has stopped taking questions on the matter.

## [1.7.0] - 2026-12-11

### Added

- **Lecture videos are live.** All five narrated lessons are published under
  `videos/published/` and embedded on their lesson pages with a native
  `<video>` player (480p15, ~5 MB total, same-origin).
- **Toggleable English captions.** Each video ships a WebVTT caption track
  generated from the final narration timing, with a `Captions: ON/OFF`
  button (`assets/js/player.js`). Captions default to off; the toggle is
  keyboard- and screen-reader accessible (`aria-pressed`).
- `.gitignore` now admits the approved recordings: the Board of Examiners
  has ruled in favor of publication (ruling 1.0.0).

### Changed

- Lesson pages replace the storyboard placeholders with working players;
  the index video notice now points at the live lectures.

## [1.6.0] - 2026-12-10

### Added

- The video pipeline: five Manim scene files (30 scenes + five title cards),
  `render.sh`, and `narrate.py` (local Kokoro TTS, speed-capped pacing,
  SRT sidecars). Lesson 3's narrated draft shipped with this release.
- *This entry was recorded after the fact. The Office of Version Integrity
  acknowledges the recordkeeping irregularity.*

## [1.5.0] - 2026-12-10

### Added

- Exam question #14: the docs-only release. A chore change reaches the gate
  and the automation demands a number. The spec has no bump category for
  "the prose improved"; the explanation covers why PATCH is the only honest
  door, and why MINOR and MAJOR would both be lying. Pool: 14 questions,
  still 10 drawn, still 8 to pass.

## [1.4.2] - 2026-12-10

### Fixed

- Letter-spaced text in the certificate PDF was rendering off-center: jsPDF
  computes `align: "center"` from glyph widths that ignore `charSpace`, then
  the renderer applies the spacing anyway, pushing tracked lines right by up
  to ~36pt. Centering now pre-compensates for tracking.
- Detail-block columns sat 4pt right of page center; now symmetric.
- "SEAL OF ISSUE" crowded the inner seal ring; reduced to fit.

### Added

- Signatures now have ink: two stylized signature squiggles (vector bezier
  curves) above the signature lines, in both the PDF and the HTML preview,
  generated from a single geometry source so they cannot drift apart. The
  fine print notes the marks are decorative, non-unique, and witness nothing.

## [1.4.1] - 2026-12-10

### Security

- Content-Security-Policy (via `<meta>`, since GitHub Pages cannot send
  headers) on every page: scripts restricted to first party plus the pinned
  jsPDF CDN; no inline scripts or handlers exist, so none are permitted.
- Subresource Integrity hash and `crossorigin="anonymous"` on the jsPDF CDN
  script. The certificate finally has a supply chain, allegedly.
- Session cookie now carries the `Secure` flag. The site was already
  HTTPS-only; the cookie now admits it.
- Dependabot alerts enabled on the repository.
- `SECURITY.md` added: the Office's disclosure policy (no bounty, no SLA,
  no CVE — the credential verifies against nothing, including this policy).

### Changed

- A security review of the repository and the webapp was conducted. Findings:
  the mock session signing is djb2 with a public secret — security theater,
  openly labeled as such, protecting a backend that does not exist. All
  user-controlled rendering goes through `escapeHtml`; stored records are
  validated field-by-field. No secrets in the tree or history beyond the
  above theater. The Office considers the matter closed, and the matter
  was never open.

## [1.4.0] - 2026-12-10

### Changed

- The question bank has been promoted to scenario caliber. Every question is
  now a hypothetical workplace situation — release managers, marketing
  departments, panicky colleagues, stakeholder meetings — of the kind found
  on professional certification exams. Keyed answers remain straight SemVer
  2.0.0; the jokes remain in the distractors, per faculty regulations.
- Explanations deepened: trap options now come with a note explaining why
  they are traps (the pre-release precedence trap, the build-metadata stamp,
  the deprecation lifecycle).
- The header comment no longer claims a 12-question pool. It was never 12.

## [1.3.1] - 2026-12-10

### Changed

- The `finality` question, corrected per faculty review: `4.0.0-final_final`
  is now a joke answer, not the correct answer. The trick answer has been
  demoted to the explanation, where tricks belong. The correct answer is
  now simply `4.0.0`, and the distractors have been upgraded to actual
  versions — including `4.0.0-FINAL-FINAL`, which is grammatically legal
  and judgmentally illegal.

## [1.3.0] - 2026-12-10

### Added

- New exam question, tag `finality`: the verdict on shipping `4.0.0-final_final`.
  The underscore is invalid per the spec's identifier grammar; the doubled
  "final" is invalid per the spec's spirit. The question bank is now 13
  (the exam still draws 10). Per the institution's own mnemonic: MINOR — it
  was always a feature.

## [1.2.2] - 2026-12-10

### Fixed

- Exam records in localStorage are now validated field-by-field before use.
  A malformed legacy record (e.g. `{passed: false}` with no score) once
  rendered as "previous attempt: undefined/undefined" in public. Malformed
  records are now rejected at the data layer and treated as no attempt —
  the university self-heals on the next visit.

### Changed

- **The Council is deprecated.** The Office of Version Integrity assumes all
  governance functions previously performed by the Council of Patch Numbers.
  Per institutional policy, the Council is never revised, only deprecated;
  all references forward to the Office automatically. The accreditation joke
  has been migrated to the Accrediting Bureau of Accreditors. Certificate
  signatures now read Registrar (Office of Version Integrity) and Chair
  (Board of Examiners).

## [1.2.1] - 2026-12-10

### Changed

- Lesson 3 is now cataloged as **Advanced Concepts** (pre-releases, metadata
  & ranges). The syllabus is unchanged; only the branding has been upgraded.
  Note the precedent: a rebrand has LOWER precedence than the substance it
  rebrands — `Advanced Concepts < the actual material`.

## [1.2.0] - 2026-12-10

### Changed

- Certificate presentation overhauled after peer review by the (nonexistent)
  Accrediting Council of Accreditors: quiet paper, restrained typography, a
  details block, two signatures, and a seal that no longer shouts "APPROVED".
  The humor has been quarantined in the fine print, where it can do no harm.
  The attempt count no longer appears on the certificate. Dignity retained.
- Exam ranks demoted from wizardry to paperwork:
  - Certified Bump Wizard → **Exemplary Alignment**
  - Senior Patch Magus → **Substantial Alignment**
  - Competent Minor Overlord → **Adequate Alignment**
- Decorative emoji retired site-wide, effective immediately. The university is
  dry now, not decorative. The favicon remains, as a professional courtesy.
- Tone adjustment, department-wide: drier, less whimsical, more sardonic.
  The Council is now also unavailable for enthusiasm.

## [1.1.0] - 2026-12-10

### Changed
- The credential is now the **Principal SemVer Practitioner** (formerly
  "Certificate of Semantic Versioning Mastery"). The Council has spoken;
  it remains unavailable for comment.

### Fixed
- "Attempt #NaN" is now impossible: the attempts counter validates its
  storage value like everything else does.
- `buildPdfDataUri` spy now patches `jsPDF.API` as well as the prototype —
  jsPDF copies API methods onto instances at construction, so the
  prototype-only patch never fired and the data-URI capture returned null.

## [1.0.1] - 2026-12-10

### Fixed
- Lesson pages referenced assets one directory too high (`../assets/` from the site
  root), 404ing the stylesheet and `app.js` — progress tracking was silently dead.
  Found by walking the live site in a browser, which is how quality assurance works here.
- Hardened `SVU.progress()` and `SVU.exam()` against malformed storage values. Your
  localStorage is a third-party dependency: validate its shape before trusting it.

### Institutional notes
- The v1.0.0 tag is immutable and remains available for forensic study.

## [1.0.0] - 2026-12-10

### Added
- Initial release: the whole joke university at once.
  - Five lessons on semantic versioning (real curriculum, joke garnish).
  - Final exam: 12-question pool, 10 drawn per attempt, 8 to pass.
  - PDF certificate via jsPDF — name, score, rank, cert ID, seal, signatures.
  - Fake enrollment: cookie sessions "signed" with djb2 (a hash from 1978 —
    appropriate vintage).
  - Cookie banner with a disabled Reject button, because rejecting cookies would
    be a breaking change.
  - Lecture-video storyboards for all five lessons (`videos/storyboards/`).

### Known issues
- None. (This statement is itself immutable.)

[Unreleased]: https://github.com/adityataps/semver-university/compare/v1.11.1...HEAD
[1.11.1]: https://github.com/adityataps/semver-university/compare/v1.11.0...v1.11.1
[1.11.0]: https://github.com/adityataps/semver-university/compare/v1.10.1...v1.11.0
[1.10.1]: https://github.com/adityataps/semver-university/compare/v1.10.0...v1.10.1
[1.10.0]: https://github.com/adityataps/semver-university/compare/v1.9.0...v1.10.0
[1.9.0]: https://github.com/adityataps/semver-university/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/adityataps/semver-university/compare/v1.7.2...v1.8.0
[1.7.2]: https://github.com/adityataps/semver-university/compare/v1.7.1...v1.7.2
[1.7.1]: https://github.com/adityataps/semver-university/compare/v1.7.0...v1.7.1
[1.7.0]: https://github.com/adityataps/semver-university/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/adityataps/semver-university/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/adityataps/semver-university/compare/v1.4.2...v1.5.0
[1.4.2]: https://github.com/adityataps/semver-university/compare/v1.4.1...v1.4.2
[1.4.1]: https://github.com/adityataps/semver-university/compare/v1.4.0...v1.4.1
[1.4.0]: https://github.com/adityataps/semver-university/compare/v1.3.1...v1.4.0
[1.3.1]: https://github.com/adityataps/semver-university/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/adityataps/semver-university/compare/v1.2.2...v1.3.0
[1.2.2]: https://github.com/adityataps/semver-university/compare/v1.2.1...v1.2.2
[1.2.1]: https://github.com/adityataps/semver-university/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/adityataps/semver-university/releases/tag/v1.2.0
[1.1.0]: https://github.com/adityataps/semver-university/releases/tag/v1.1.0
[1.0.1]: https://github.com/adityataps/semver-university/releases/tag/v1.0.1
[1.0.0]: https://github.com/adityataps/semver-university/releases/tag/v1.0.0