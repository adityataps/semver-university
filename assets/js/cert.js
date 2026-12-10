/* ============================================================
   SemVer University — Office of Certificates & Seals.
   Renders the certificate preview and builds the downloadable
   PDF with jsPDF. The certificate is immutable: once issued,
   it is never revised, only deprecated. (See Lesson 5.)
   ============================================================ */

(function () {
  function el(sel) { return document.querySelector(sel); }

  /* ---------------- preview ---------------- */

  function renderPreview(exam) {
    const host = el("#certArea");
    host.innerHTML =
      '<div class="cert-sheet" id="certSheet">' +
      '<div class="uni">SEMVER UNIVERSITY</div>' +
      '<div class="uni-sub">Office of Version Integrity · Founded in version 1.0.0</div>' +
      '<div class="cert-title">Certificate of Semantic Versioning Mastery</div>' +
      '<p class="certify">This certifies that</p>' +
      '<div class="cert-name">' + SVU.escapeHtml(exam.name) + "</div>" +
      '<p class="cert-body">has completed the full curriculum of <b>Semantic Versioning: From Zero ' +
      "to Breaking Change</b> (five lessons and one examination of questionable reliability) and passed " +
      "the Final Examination with a score of</p>" +
      '<div class="cert-score">' + exam.score + "/" + exam.total + " (" + exam.pct + "%)</div>" +
      '<div class="cert-rank">Rank Achieved: ' + SVU.escapeHtml(exam.rank) + "</div>" +
      '<div class="cert-meta">Certificate ID: ' + exam.certId +
      " · Issued: " + exam.issuedVersion +
      " · Attempt #" + exam.attempts + "</div>" +
      '<div class="cert-seal"><span class="s1">APPROVED</span><span class="s2">SVU</span><span class="s3">EST. 1.0.0</span></div>' +
      '<div class="cert-sigs">' +
      '<div class="sig">Dean of Minor Bumps</div>' +
      '<div class="sig">President of Major Breaks</div>' +
      "</div>" +
      '<p class="cert-fineprint">This certificate is issued under the Semantic Versioning License. It is immutable: ' +
      "per its own curriculum, a published certificate shall never be revised, only deprecated. Verification of this " +
      "certificate is left as an exercise to the reader. SemVer University is not accredited by the Accrediting Council " +
      "of Accreditors (est. 1.0.0, also nonexistent). No refunds.</p>" +
      "</div>" +
      '<div class="cert-actions">' +
      '<button class="btn btn-gold btn-big" id="downloadBtn">⬇ Download PDF Certificate</button>' +
      '<button class="btn" id="verifyBtn">🔍 Verify Certificate</button>' +
      '<button class="btn" id="copyBtn">Copy Cert ID</button>' +
      '<a class="btn" href="quiz.html">Retake Exam</a>' +
      "</div>";

    el("#downloadBtn").addEventListener("click", function () {
      if (!window.jspdf) {
        SVU.toast("The PDF engine (jsPDF) failed to load. Even certificates have supply-chain issues now.");
        return;
      }
      buildPdf(exam);
      SVU.toast("Certificate downloaded. Handle with immutable hands.");
    });

    el("#verifyBtn").addEventListener("click", function () {
      SVU.toast("Verification service is currently at v0.0.1-pre-alpha. Check back never.", 6000);
    });

    el("#copyBtn").addEventListener("click", function () {
      navigator.clipboard.writeText(exam.certId).then(
        () => SVU.toast("Certificate ID copied. It verifies against nothing, but it looks official."),
        () => SVU.toast("Clipboard denied."));
    });
  }

  function renderLocked() {
    const host = el("#certArea");
    const user = SVU.user();
    if (!user) {
      host.innerHTML =
        '<div class="lock-panel"><div class="lock-emoji">🔒</div>' +
        "<h2>No certificate yet</h2>" +
        "<p>Certificates require a name — imprinted immutably, per institutional policy. " +
        "Enroll first; the certificate will follow, at a later version.</p>" +
        '<button class="btn btn-gold" data-enroll>Enroll Now</button></div>';
      host.querySelector("[data-enroll]").addEventListener("click", () => SVU.openModal("loginModal"));
    } else {
      host.innerHTML =
        '<div class="lock-panel"><div class="lock-emoji">📜</div>' +
        "<h2>The Council of Patch Numbers requires a passing exam</h2>" +
        "<p>You have not (yet) passed the Final Examination with " + SVU.PASS_MARK + "/10 or better. " +
        "The Council wishes you luck. It has no opinion about your chances.</p>" +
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
    const GOLD_DARK = [140, 110, 30];
    const GRAY = [110, 112, 122];
    const INK = [32, 36, 47];

    doc.setProperties({
      title: "SemVer University — Certificate of Semantic Versioning Mastery",
      author: "SemVer University (nonexistent)",
      subject: "Certificate " + exam.certId,
      keywords: "semver, semantic versioning, certificate, joke, " + exam.certId,
      creator: "SemVer University Office of Certificates & Seals",
    });

    function centered(text, y, font, size, color, charSpace) {
      doc.setFont(font[0], font[1]);
      doc.setFontSize(size);
      doc.setTextColor(color[0], color[1], color[2]);
      if (charSpace) doc.setCharSpace(charSpace);
      doc.text(text, CX, y, { align: "center" });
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

    /* borders */
    doc.setDrawColor(NAVY[0], NAVY[1], NAVY[2]);
    doc.setLineWidth(2.5);
    doc.rect(24, 24, W - 48, H - 48);
    doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.setLineWidth(0.8);
    doc.rect(34, 34, W - 68, H - 68);

    /* corner dots */
    [[44, 44], [W - 44, 44], [44, H - 44], [W - 44, H - 44]].forEach(function (p) {
      doc.setFillColor(GOLD[0], GOLD[1], GOLD[2]);
      doc.circle(p[0], p[1], 3, "f");
    });

    /* header */
    centered("SEMVER UNIVERSITY", 92, ["times", "bold"], 30, NAVY, 3);
    centered("Office of Version Integrity · Founded in version 1.0.0 · Accreditation: none", 112, ["times", "italic"], 10.5, GRAY, 0);

    centered("CERTIFICATE OF SEMANTIC VERSIONING MASTERY", 150, ["times", "bold"], 15.5, NAVY, 1.5);
    doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.setLineWidth(1);
    doc.line(CX - 130, 162, CX + 130, 162);

    centered("This certifies that", 190, ["times", "italic"], 11, GRAY, 0);

    /* name (auto-shrink for the long-named among us) */
    let fs = 34;
    doc.setFont("times", "bold");
    doc.setFontSize(fs);
    while (doc.getTextWidth(exam.name) > 520 && fs > 16) {
      fs -= 2;
      doc.setFontSize(fs);
    }
    doc.setTextColor(INK[0], INK[1], INK[2]);
    doc.text(exam.name, CX, 226, { align: "center" });
    const nw = Math.min(doc.getTextWidth(exam.name) + 48, 580);
    doc.setDrawColor(NAVY[0], NAVY[1], NAVY[2]);
    doc.setLineWidth(0.8);
    doc.line(CX - nw / 2, 238, CX + nw / 2, 238);

    /* body */
    wrapCentered(
      'has completed the full curriculum of "Semantic Versioning: From Zero to Breaking Change" ' +
      "(five lessons and one examination of questionable reliability) and passed the Final Examination " +
      "with a score of",
      560, ["times", "normal"], 11.5, INK, 262, 15
    );

    /* score + rank */
    doc.setFont("times", "bold");
    doc.setFontSize(17);
    doc.setTextColor(GOLD_DARK[0], GOLD_DARK[1], GOLD_DARK[2]);
    doc.text(
      exam.score + "/" + exam.total + " (" + exam.pct + "%)  —  Rank Achieved: " + exam.rank,
      CX, 322, { align: "center" }
    );

    centered(
      "Certificate ID: " + exam.certId + "   ·   Issued: " + exam.issuedVersion +
      " (a CalVer hybrid; we're not monsters)   ·   Attempt #" + exam.attempts,
      344, ["times", "normal"], 9.5, GRAY, 0
    );

    /* seal */
    (function drawSeal(cx, cy) {
      doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
      doc.setLineWidth(2);
      doc.circle(cx, cy, 46);
      doc.setDrawColor(NAVY[0], NAVY[1], NAVY[2]);
      doc.setLineWidth(0.8);
      doc.circle(cx, cy, 39);
      centered("APPROVED", cy - 12, ["times", "bold"], 8, NAVY, 1);
      doc.setFont("times", "bold");
      doc.setFontSize(17);
      doc.setTextColor(NAVY[0], NAVY[1], NAVY[2]);
      doc.text("SVU", cx, cy + 6, { align: "center" });
      centered("EST. 1.0.0", cy + 20, ["times", "normal"], 7, GRAY, 0.5);
    })(668, 452);

    /* signatures */
    [[170, "Dean of Minor Bumps"], [400, "President of Major Breaks"]].forEach(function (s) {
      doc.setDrawColor(INK[0], INK[1], INK[2]);
      doc.setLineWidth(0.8);
      doc.line(s[0] - 80, 470, s[0] + 80, 470);
      doc.setFont("times", "italic");
      doc.setFontSize(10);
      doc.setTextColor(GRAY[0], GRAY[1], GRAY[2]);
      doc.text(s[1], s[0], 484, { align: "center" });
    });

    /* fine print */
    wrapCentered(
      "This certificate is issued under the Semantic Versioning License. It is immutable: per its own curriculum, " +
      "a published certificate shall never be revised, only deprecated.",
      640, ["helvetica", "normal"], 7.5, GRAY, 540, 10
    );
    wrapCentered(
      "Verification of this certificate is left as an exercise to the reader. SemVer University is not accredited by " +
      "the Accrediting Council of Accreditors (est. 1.0.0, also nonexistent). No refunds.",
      640, ["helvetica", "normal"], 7.5, GRAY, 556, 10
    );

    const filename =
      "SemVer-University-Certificate_" + slug(exam.name) + "_" + exam.certId + ".pdf";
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
