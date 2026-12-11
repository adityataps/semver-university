/* ============================================================
   SemVer University — Office of Certificates & Seals.
   Renders the certificate preview and builds the downloadable
   PDF with jsPDF.

   Presentation note (v1.2.0): the certificate is modeled on
   professional credential issuers — quiet paper, restrained
   type, a details block, two signatures, and a seal. The humor
   is quarantined in the fine print, where it can do no harm.
   The certificate is immutable: once issued, it is never
   revised, only deprecated. (See Lesson 5.)
   ============================================================ */

(function () {
  function el(sel) { return document.querySelector(sel); }

  var COURSE = "From 0.0.0 to Hero";
  var CREDENTIAL = "Principal SemVer Practitioner";
  var SITE_URL = "semver.tapshalkar.com";

  /* Stylized signature squiggles: absolute cubic-bezier points in a 140x30
     box (baseline y=27). One geometry source feeds both the SVG preview and
     the PDF strokes, so preview and certificate cannot drift apart. */
  var SCRAWL_A = { m: [6, 25], segs: [
    [9, 12, 14, 7, 19, 13], [23, 17, 19, 25, 23, 26], [27, 27, 31, 15, 37, 17],
    [41, 18, 40, 26, 46, 25], [52, 24, 55, 11, 61, 13], [65, 14, 63, 25, 69, 24],
    [78, 23, 88, 20, 98, 22], [112, 24, 126, 25, 134, 19] ] };
  var SCRAWL_B = { m: [8, 23], segs: [
    [13, 9, 22, 8, 25, 17], [27, 24, 21, 27, 26, 27], [32, 27, 37, 11, 45, 15],
    [51, 18, 48, 26, 56, 25], [63, 24, 66, 12, 73, 14], [79, 16, 77, 25, 85, 24],
    [97, 23, 108, 26, 118, 22], [125, 19, 130, 18, 134, 21] ] };
  function scrawlSvgPath(sc) {
    var d = "M " + sc.m[0] + " " + sc.m[1];
    sc.segs.forEach(function (s) {
      d += " C " + s[0] + " " + s[1] + " " + s[2] + " " + s[3] + " " + s[4] + " " + s[5];
    });
    return d;
  }
  function scrawlSegments(sc) {
    var segs = [];
    var prev = sc.m;
    sc.segs.forEach(function (s) {
      segs.push([s[0] - prev[0], s[1] - prev[1], s[2] - prev[0], s[3] - prev[1], s[4] - prev[0], s[5] - prev[1]]);
      prev = [s[4], s[5]];
    });
    return segs;
  }

  /* ---------------- preview ---------------- */

  function renderPreview(exam) {
    const host = el("#certArea");
    host.innerHTML =
      '<div class="cert-sheet" id="certSheet">' +
      '<div class="uni">SEMVER UNIVERSITY</div>' +
      '<div class="uni-sub">Office of Version Integrity</div>' +
      '<div class="rule"></div>' +
      '<div class="credential">' + CREDENTIAL + "</div>" +
      '<div class="credential-sub">Professional Certification</div>' +
      '<p class="certify">This is to certify that</p>' +
      '<div class="cert-name">' + SVU.escapeHtml(exam.name) + "</div>" +
      '<p class="cert-body">has satisfied the requirements for the credential of <b>' + CREDENTIAL +
      "</b>, awarded upon successful completion of <i>" + COURSE + "</i> and the associated Final Examination.</p>" +
      '<div class="cert-details">' +
      '<div class="cd"><div class="dl">Credential ID</div><div class="dv dv-id">' + SVU.escapeHtml(exam.certId) + "</div></div>" +
      '<div class="cd"><div class="dl">Final Score</div><div class="dv">' + exam.score + "/" + exam.total + " (" + exam.pct + "%)</div></div>" +
      '<div class="cd"><div class="dl">Achievement</div><div class="dv">' + SVU.escapeHtml(exam.rank) + "</div></div>" +
      '<div class="cd"><div class="dl">Issued</div><div class="dv">' + SVU.escapeHtml(exam.issuedVersion) + "</div></div>" +
      "</div>" +
      '<div class="cert-lower">' +
      '<div class="cert-seal"><span class="s1">SEAL OF ISSUE</span><span class="s2">SVU</span><span class="s3">EST. 1.0.0</span></div>' +
      '<div class="cert-sigs">' +
      '<div class="sig"><svg class="sig-ink" viewBox="0 0 140 30" aria-hidden="true"><path d="' +
        scrawlSvgPath(SCRAWL_A) + '"/></svg><span>Registrar, Office of Version Integrity</span></div>' +
      '<div class="sig"><svg class="sig-ink" viewBox="0 0 140 30" aria-hidden="true"><path d="' +
        scrawlSvgPath(SCRAWL_B) + '"/></svg><span>Chair, Board of Examiners</span></div>' +
      "</div>" +
      "</div>" +
      '<p class="cert-fineprint">SemVer University is not accredited by any accrediting body, including the Accrediting Bureau ' +
      "of Accreditors (est. 1.0.0, also nonexistent). This credential verifies against nothing, including this sentence. " +
      "Issued under the Semantic Versioning License; immutable per institutional policy — a published certificate is never " +
      "revised, only deprecated. No refunds; no payment was taken. The signature marks above are decorative, non-unique, " +
      "and witness nothing.</p>" +
      '<p class="cert-url"><a href="https://' + SITE_URL + '/">' + SITE_URL + "</a></p>" +
      "</div>" +
      '<div class="cert-actions">' +
      '<button class="btn btn-gold btn-big" id="downloadBtn">Download PDF Certificate</button>' +
      '<button class="btn" id="verifyBtn">Verify Certificate</button>' +
      '<button class="btn" id="copyBtn">Copy Cert ID</button>' +
      '<a class="btn" href="quiz.html">Retake Exam</a>' +
      "</div>";

    el("#downloadBtn").addEventListener("click", function () {
      if (!window.jspdf) {
        SVU.toast("The PDF engine (jsPDF) failed to load. Even certificates have supply-chain issues now.");
        return;
      }
      buildPdf(exam);
      SVU.toast("Certificate downloaded. Per institutional policy, this action is immutable.");
    });

    el("#verifyBtn").addEventListener("click", function () {
      SVU.toast("Verification service is currently at v0.0.1-pre-alpha. Check back never.", 6000);
    });

    el("#copyBtn").addEventListener("click", function () {
      navigator.clipboard.writeText(exam.certId).then(
        () => SVU.toast("Certificate ID copied. It verifies against nothing."),
        () => SVU.toast("Clipboard denied."));
    });
  }

  function renderLocked() {
    const host = el("#certArea");
    const user = SVU.user();
    if (!user) {
      host.innerHTML =
        '<div class="lock-panel">' +
        "<h2>No certificate yet</h2>" +
        "<p>Certificates require a name — imprinted immutably, per institutional policy. " +
        "Enroll first; the certificate will follow, at a later version.</p>" +
        '<button class="btn btn-gold" data-enroll>Enroll Now</button></div>';
      host.querySelector("[data-enroll]").addEventListener("click", () => SVU.openModal("loginModal"));
    } else {
      host.innerHTML =
        '<div class="lock-panel">' +
        "<h2>The Office of Version Integrity requires a passing exam</h2>" +
        "<p>You have not (yet) passed the Final Examination with " + SVU.PASS_MARK + "/10 or better. " +
        "The Office wishes you luck. It has no opinion about your chances.</p>" +
        '<a class="btn btn-gold" href="quiz.html">Take the Final Exam →</a></div>';
    }
  }

  /* ---------------- PDF builder ---------------- */

  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "graduate";
  }

  function buildPdf(exam) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "letter" });
    const W = 792, H = 612, CX = W / 2;
    const NAVY = [28, 37, 84];
    const GOLD = [176, 141, 44];
    const GRAY = [110, 112, 122];
    const INK = [32, 36, 47];
    const PAPER = [252, 251, 247];

    doc.setProperties({
      title: "SemVer University — " + CREDENTIAL,
      author: "SemVer University (nonexistent)",
      subject: "Credential " + exam.certId,
      keywords: "semver, semantic versioning, certificate, " + exam.certId,
      creator: "SemVer University — Office of Version Integrity",
    });

    function centered(text, y, font, size, color, charSpace) {
      doc.setFont(font[0], font[1]);
      doc.setFontSize(size);
      doc.setTextColor(color[0], color[1], color[2]);
      if (charSpace) doc.setCharSpace(charSpace);
      // jsPDF centers on glyph widths that ignore charSpace, but the renderer
      // applies the spacing between glyphs — ink lands cs*(len-1) right of the
      // anchor. Pre-shift left so the ink is actually centered.
      const shift = charSpace ? (charSpace * (text.length - 1)) / 2 : 0;
      doc.text(text, CX - shift, y, { align: "center" });
      if (charSpace) doc.setCharSpace(0);
    }

    function centeredAt(text, x, y, font, size, color, charSpace) {
      doc.setFont(font[0], font[1]);
      doc.setFontSize(size);
      doc.setTextColor(color[0], color[1], color[2]);
      if (charSpace) doc.setCharSpace(charSpace);
      const shift = charSpace ? (charSpace * (text.length - 1)) / 2 : 0;
      doc.text(text, x - shift, y, { align: "center" });
      if (charSpace) doc.setCharSpace(0);
    }

    function wrapCentered(text, maxWidth, font, size, color, yStart, lineH) {
      doc.setFont(font[0], font[1]);
      doc.setFontSize(size);
      doc.setTextColor(color[0], color[1], color[2]);
      const words = text.split(" ");
      let line = "";
      let y = yStart;
      const lines = [];
      for (const w of words) {
        const test = line ? line + " " + w : w;
        if (doc.getTextWidth(test) > maxWidth && line) {
          lines.push(line);
          line = w;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
      lines.forEach((l) => { doc.text(l, CX, y, { align: "center" }); y += lineH; });
      return y;
    }

    /* paper */
    doc.setFillColor(PAPER[0], PAPER[1], PAPER[2]);
    doc.rect(0, 0, W, H, "f");

    /* frame: quiet double border, no ornament */
    doc.setDrawColor(NAVY[0], NAVY[1], NAVY[2]);
    doc.setLineWidth(1.4);
    doc.rect(28, 28, W - 56, H - 56);
    doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.setLineWidth(0.7);
    doc.rect(36, 36, W - 72, H - 72);

    /* header */
    centered("SEMVER UNIVERSITY", 80, ["times", "bold"], 17, NAVY, 4);
    centered("Office of Version Integrity", 98, ["times", "italic"], 9.5, GRAY, 1.5);
    doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.setLineWidth(1);
    doc.line(CX - 160, 110, CX + 160, 110);

    /* credential */
    centered(CREDENTIAL, 148, ["times", "bold"], 28, NAVY, 0.5);
    centered("PROFESSIONAL CERTIFICATION", 168, ["helvetica", "bold"], 7.5, GRAY, 3);

    centered("This is to certify that", 198, ["times", "italic"], 10.5, GRAY, 0);

    /* name (auto-shrink for the long-named among us) */
    let fs = 32;
    doc.setFont("times", "bold");
    doc.setFontSize(fs);
    while (doc.getTextWidth(exam.name) > 520 && fs > 16) {
      fs -= 2;
      doc.setFontSize(fs);
    }
    doc.setTextColor(INK[0], INK[1], INK[2]);
    doc.text(exam.name, CX, 230, { align: "center" });
    const nw = Math.min(doc.getTextWidth(exam.name) + 48, 580);
    doc.setDrawColor(NAVY[0], NAVY[1], NAVY[2]);
    doc.setLineWidth(0.8);
    doc.line(CX - nw / 2, 242, CX + nw / 2, 242);

    /* body */
    wrapCentered(
      "has satisfied the requirements for the credential of " + CREDENTIAL +
      ", awarded upon successful completion of \u201C" + COURSE +
      "\u201D and the associated Final Examination.",
      560, ["times", "normal"], 11, INK, 266, 15
    );

    /* details block — professional credentials have one; jokes do not */
    doc.setDrawColor(200, 198, 190);
    doc.setLineWidth(0.5);
    doc.line(CX - 290, 302, CX + 290, 302);
    doc.line(CX - 290, 348, CX + 290, 348);
    const cols = [156, 316, 476, 636]; // symmetric about CX=396
    const labels = ["CREDENTIAL ID", "FINAL SCORE", "ACHIEVEMENT", "ISSUED"];
    const values = [exam.certId, exam.score + "/" + exam.total + " (" + exam.pct + "%)", exam.rank, exam.issuedVersion];
    cols.forEach(function (x, i) {
      centeredAt(labels[i], x, 318, ["helvetica", "bold"], 6.5, GRAY, 1.2);
      centeredAt(values[i], x, 336, ["times", "bold"], 11, INK, 0);
    });

    /* seal — restrained: double ring, monogram, no proclamations */
    (function drawSeal(cx, cy) {
      doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
      doc.setLineWidth(2);
      doc.circle(cx, cy, 44);
      doc.setDrawColor(NAVY[0], NAVY[1], NAVY[2]);
      doc.setLineWidth(0.8);
      doc.circle(cx, cy, 37);
      centeredAt("SEAL OF ISSUE", cx, cy - 14, ["helvetica", "bold"], 5.5, GRAY, 0.5);
      doc.setFont("times", "bold");
      doc.setFontSize(16);
      doc.setTextColor(NAVY[0], NAVY[1], NAVY[2]);
      doc.text("SVU", cx, cy + 6, { align: "center" });
      centeredAt("EST. 1.0.0", cx, cy + 20, ["times", "normal"], 6.5, GRAY, 0.5);
    })(165, 452);

    /* signatures — titles, not personalities. The squiggles are vector
       curves from the same geometry the preview renders, so the certificate
       finally has ink on the line. */
    doc.setLineCap("round");
    doc.setLineJoin("round");
    [[470, "Registrar, Office of Version Integrity", SCRAWL_A],
     [640, "Chair, Board of Examiners", SCRAWL_B]].forEach(function (s) {
      doc.setDrawColor(INK[0], INK[1], INK[2]);
      doc.setLineWidth(1.3);
      // box baseline (y=27) sits 2pt above the signature line at y=468
      doc.lines(scrawlSegments(s[2]), s[2].m[0] + s[0] - 70, s[2].m[1] + 439, [1, 1], "S");
      doc.setLineWidth(0.8);
      doc.line(s[0] - 70, 468, s[0] + 70, 468);
      doc.setFont("times", "italic");
      doc.setFontSize(9.5);
      doc.setTextColor(GRAY[0], GRAY[1], GRAY[2]);
      doc.text(s[1], s[0], 483, { align: "center" });
    });

    /* fine print — the humor is quarantined here */
    wrapCentered(
      "SemVer University is not accredited by any accrediting body, including the Accrediting Bureau of Accreditors " +
      "(est. 1.0.0, also nonexistent). This credential verifies against nothing, including this sentence.",
      660, ["helvetica", "normal"], 7, GRAY, 518, 10
    );
    wrapCentered(
      "Issued under the Semantic Versioning License; immutable per institutional policy — a published certificate is " +
      "never revised, only deprecated. No refunds; no payment was taken. The signature marks above are decorative, " +
      "non-unique, and witness nothing.",
      660, ["helvetica", "normal"], 7, GRAY, 542, 10
    );

    /* issuer URL — the last line inside the frame, and clickable */
    (function drawSiteUrl(y) {
      const cs = 0.8, size = 7;
      centered(SITE_URL, y, ["helvetica", "bold"], size, NAVY, cs);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(size);
      const w = doc.getTextWidth(SITE_URL) + cs * (SITE_URL.length - 1);
      doc.link(CX - w / 2, y - size, w, size + 2, { url: "https://" + SITE_URL + "/" });
    })(566);

    const filename =
      "SemVer-University_Certificate_" + slug(exam.name) + "_" + exam.certId + ".pdf";
    doc.save(filename);
    return filename;
  }

  /* data-URI variant (used for previews/tests; same builder) */
  function buildPdfDataUri(exam) {
    const { jsPDF } = window.jspdf;
    // jsPDF copies API methods onto instances at construction time, so patching
    // only jsPDF.prototype.save is invisible to the doc. Patch the API namespace
    // AND the prototype — whichever one the instance actually inherits from.
    const spy = function () { captured = this.output("datauristring"); };
    let captured = null;
    const savedApi = jsPDF.API ? jsPDF.API.save : undefined;
    const savedProto = jsPDF.prototype.save;
    if (jsPDF.API) jsPDF.API.save = spy;
    if (jsPDF.prototype) jsPDF.prototype.save = spy;
    try { buildPdf(exam); } finally {
      if (jsPDF.API && savedApi !== undefined) jsPDF.API.save = savedApi;
      if (jsPDF.prototype) jsPDF.prototype.save = savedProto;
    }
    return captured;
  }
  window.SVUCert = { buildPdfDataUri: buildPdfDataUri };

  document.addEventListener("DOMContentLoaded", function () {
    if (!document.getElementById("certArea")) return; // not the certificate page
    const exam = SVU.exam();
    if (exam && exam.passed) renderPreview(exam);
    else renderLocked();
  });
})();