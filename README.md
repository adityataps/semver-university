# SemVer University

**A joke certification for semantic versioning — fake university, real curriculum.**

A (mostly fictitious) course on [Semantic Versioning](https://semver.org): five lessons on why
version numbers exist, what `MAJOR.MINOR.PATCH` actually promises, pre-releases/metadata/ranges,
when *not* to use semver, and release hygiene — followed by a 10-question exam and a downloadable
PDF certificate with a rank, a seal, and zero verification infrastructure.

**Live:** https://adityataps.github.io/semver-university/

> The humor is ours. The semantics belong to semver.org v2.0.0.

## What's inside

| Feature | How |
|---|---|
| Course | 5 lesson pages (`lesson-1.html` … `lesson-5.html`), real semver content with joke garnish |
| Fake enrollment | Cookie-based "session" signed with djb2 (a hash from 1978 — appropriate vintage) |
| Cookie banner | The Reject button is disabled: rejecting cookies would be a *breaking change* |
| Progress tracking | localStorage — lessons mark themselves viewed on load (attendance is automatic) |
| Final exam | 12-question pool, 10 drawn per attempt, 8 to pass, explanations after every answer |
| Certificate | Client-side PDF via jsPDF (CDN) — name, score, rank, cert ID, seal, signatures |
| Ranks | Exemplary Alignment (100%) · Substantial Alignment (≥90%) · Adequate Alignment (≥80%) — formerly wizardry, now paperwork |
| 404 page | "Version Not Found" — deprecated in v1.0.0, will not be re-released |

## Why no backend?

The site is deliberately static (GitHub Pages, zero infrastructure), but it *performs* backend-ness:
cookies, a signed-session format, gated flows, and a "verification service" that is permanently at
`v0.0.1-pre-alpha`. Everything the fake auth touches is namespaced `svu_*` and shaped like a real
session payload (`{name, email, v, ts}` + signature), so swapping in a real backend later means
replacing `SVU.login` / `SVU.verifySession` in `assets/js/app.js` — the rest of the app doesn't care.

If you *do* want real fidelity: a Cloudflare Worker or tiny Flask app issuing httpOnly cookies would
drop in behind the same interface. That's a blog post waiting to happen.

## Structure

```
semver-university/
├── index.html            # landing: hero, stats, curriculum, testimonials, FAQ
├── lesson-1.html         # why version numbers exist (dependency hell, left-pad)
├── lesson-2.html         # MAJOR.MINOR.PATCH, public API, behavior changes, 0.x
├── lesson-3.html         # Advanced Concepts: pre-releases, build metadata, ^ vs ~ ranges
├── lesson-4.html         # when NOT to use semver (CD, CalVer, forbidden techniques)
├── lesson-5.html         # release hygiene: immutable tags, changelogs, deprecation
├── quiz.html             # final exam engine
├── certificate.html      # certificate preview + PDF download
├── 404.html              # version not found
├── CHANGELOG.md          # the repo's own semver, practiced live
├── assets/
│   ├── css/styles.css    # navy + gold academic theater
│   └── js/
│       ├── app.js        # fake auth (cookies+djb2), progress, cookie banner, toasts
│       ├── quiz.js       # question pool, exam flow, ranks, cert ID generation
│       └── cert.js       # certificate preview + jsPDF builder
└── videos/               # lecture-video storyboards (see videos/README.md)
```

## Run locally

Static site — any static server works:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

(Serving over http rather than `file://` keeps cookies and localStorage behaving like production.)

## Deploy

GitHub Pages, from `main` branch root — already enabled on this repo. Push to `main` and the site
redeploys. No build step, no dependencies to install, no committee approval required.

## Releases

The repo practices what its curriculum teaches: every deploy is a tagged
[semver](https://semver.org) release, documented in [CHANGELOG.md](CHANGELOG.md).
v1.0.0 shipped with a broken asset path — a real bug, fixed forward in v1.0.1. The
v1.0.0 tag was never revised; per institutional policy, published versions are
immutable, and history has consumers.

## The exam, briefly

10 of 12 pool questions, shuffled per attempt (questions *and* options). Pass mark 8/10.
Coverage: bump decisions, what 1.0.0 means, 0.x semantics, caret/tilde ranges, pre-release
precedence, build-metadata equivalence, deprecation removal, when semver is the wrong tool,
and the immutability rule. Retakes are unlimited; the Office believes in you, allegedly.

## Disclaimer

This is a joke. It is not affiliated with, endorsed by, or accredited by anyone — including the
Accrediting Bureau of Accreditors (est. 1.0.0, also nonexistent). If you use this to study semver
and it helps, great; the spec at semver.org remains the source of truth. If you put the certificate
on a résumé, please be the kind of joke people remember fondly.

## License

MIT — see [LICENSE](LICENSE). Versioned 1.0.0, per institutional policy: never revised, only deprecated.
