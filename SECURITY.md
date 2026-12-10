# Security Policy

The Office of Version Integrity takes vulnerability reports seriously, in
the same way it takes the word "final" in a version string seriously: it
has learned to be skeptical, but it will still read your report.

## Scope

SemVer University is a static site. There is no backend, no database, no
authentication, and no user data beyond what a visitor types into their own
browser. The "account" is a cookie and a dream. There is nothing here to
steal, which the Office considers a strong security posture and also a
career limitation.

## Known design decisions (not vulnerabilities)

- **Mock session signing.** Sessions are signed with djb2 and a secret that
  is public by definition (the repository is public; the JavaScript is
  served to everyone). This is security theater, openly labeled as such in
  the source. A visitor could edit their own cookies directly; the signature
  deters nobody and protects nothing, because there is nothing server-side
  to protect. See the comment above `signSession` in `assets/js/app.js`.
- **localStorage progress.** Progress, exam results, and attempt counts live
  in the visitor's own browser. All getters validate stored records
  field-by-field (a malformed record once rendered `undefined/undefined` in
  public; it has since been deprecated, like everything else).
- **The certificate verifies against nothing.** The credential ID checksum
  is client-side and advisory. A "vulnerability report" about certificate
  validity is, by definition, a feature request.

## Hardening in place

- Content-Security-Policy via `<meta>` on every page (GitHub Pages cannot
  send response headers; see Limitations). Scripts are restricted to first
  party plus the pinned jsPDF CDN; no inline scripts or handlers exist.
- jsPDF is version-pinned (2.5.1) with a Subresource Integrity hash and
  `crossorigin="anonymous"`.
- Session cookie carries `Secure` and `SameSite=Lax`.
- HTTPS is enforced at the Pages level; HSTS is set by GitHub.
- Dependabot alerts are enabled.
- No third-party scripts, fonts, or analytics beyond the jsPDF CDN. The
  stylesheet contains zero external references.

## Limitations (platform, not faculty)

GitHub Pages cannot set custom response headers, so the following are
unavailable: `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`
(CSP), and header-delivered CSP. Mitigations: meta CSP, SRI, and the
observation that nobody frames a joke about semver.

## Reporting a vulnerability

Open a GitHub issue. The Office will respond at PATCH-release speed: no
bounty, no SLA, no CVE (the credential verifies against nothing, including
this sentence). Reports concerning the immutability of published
certificates will be closed as `wontfix` — that is the product.

## Supported versions

Only the latest release. Older releases remain published, per institutional
policy, and remain vulnerable in the same ways, retroactively.