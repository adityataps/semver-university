/* ============================================================
   SemVer University — Final Examination engine.
   12-question pool, 10 drawn per attempt, 8 to pass.
   The Office of Version Integrity believes in retryability.
   ============================================================ */

(function () {
  const POOL = [
    {
      tag: "bumping",
      q: "You fixed a crash. No API changes, no new features. You're at 2.3.7. What do you ship?",
      options: [
        { t: "2.3.8", ok: true },
        { t: "2.4.0" },
        { t: "3.0.0" },
        { t: "2.3.7-hotfix.final.FINAL(2)" },
      ],
      why: "PATCH is for backward-compatible bug fixes. If the fix doesn't change the contract, the contract doesn't move.",
    },
    {
      tag: "bumping",
      q: "You added a new, fully backward-compatible feature. You're at 1.4.2. What's next?",
      options: [
        { t: "1.5.0", ok: true },
        { t: "1.4.3" },
        { t: "2.0.0" },
        { t: "1.4.2-plus" },
      ],
      why: "MINOR is for adding functionality in a backward-compatible manner. Existing consumers keep working; new ones get a toy.",
    },
    {
      tag: "bumping",
      q: "You renamed a public function. Identical behavior, new name. You're at 3.1.0. What's next?",
      options: [
        { t: "3.1.1" },
        { t: "3.2.0" },
        { t: "4.0.0", ok: true },
        { t: "Nothing — names are social constructs" },
      ],
      why: "Renaming breaks every consumer who calls the old name. Behavior-identical is still breaking: semver protects code, not feelings. That's a MAJOR.",
    },
    {
      tag: "meaning",
      q: "What does shipping 1.0.0 actually mean?",
      options: [
        { t: "The code has no bugs" },
        { t: "The public API is now a contract: future breaking changes require a MAJOR", ok: true },
        { t: "The documentation is complete" },
        { t: "You're allowed to start charging money" },
      ],
      why: "1.0.0 is a promise about the future, not a report card on the past. After 1.0.0, every break you ship is deliberately announced as a MAJOR.",
    },
    {
      tag: "0.x",
      q: "What does a 0.y.z version signal?",
      options: [
        { t: "Half as good as 1.y.z" },
        { t: "Reserved for open-source projects" },
        { t: "Initial development: everything may change at any time, no compatibility guarantees", ok: true },
        { t: "A minor version that fits in a tweet" },
      ],
      why: "Per the spec, major version 0 is for initial development. Ship 1.0.0 when the API stabilizes — after that, the world is watching every break.",
    },
    {
      tag: "ranges",
      q: "In package.json, what does ^1.2.3 allow?",
      options: [
        { t: "Anything ≥1.2.3, including 2.x" },
        { t: "≥1.2.3 but <1.3.0" },
        { t: "≥1.2.3 but <2.0.0", ok: true },
        { t: "Exactly 1.2.3, forever" },
      ],
      why: "The caret allows changes that don't modify the left-most non-zero component. For 1.2.3 that's the major: patches and minors fly, majors are banned.",
    },
    {
      tag: "ranges",
      q: "What does ~1.2.3 allow?",
      options: [
        { t: "≥1.2.3 but <1.3.0", ok: true },
        { t: "≥1.2.3 but <2.0.0" },
        { t: "≥1.2.3 but <1.2.4" },
        { t: "Anything with a 1 somewhere in it" },
      ],
      why: "The tilde is 'roughly this minor': patch-level changes only. Paranoid devs love it; caret enthusiasts find it restricting.",
    },
    {
      tag: "precedence",
      q: "Which has higher precedence: 1.0.0-alpha or 1.0.0?",
      options: [
        { t: "1.0.0-alpha — alphas are spiritually greater" },
        { t: "They're equal" },
        { t: "1.0.0", ok: true },
        { t: "Whichever was published first" },
      ],
      why: "Pre-release versions have LOWER precedence than their release: 1.0.0-alpha < 1.0.0-beta < 1.0.0-rc.1 < 1.0.0. A pre-release is an invitation, not an arrival.",
    },
    {
      tag: "precedence",
      q: "1.0.0+build.1 vs 1.0.0+build.2 — which wins on precedence?",
      options: [
        { t: "1.0.0+build.1" },
        { t: "1.0.0+build.2" },
        { t: "Neither — build metadata is ignored in precedence", ok: true },
        { t: "The one with more plus signs" },
      ],
      why: "Build metadata MUST be ignored when comparing precedence. Two versions differing only by build metadata are equivalent. It's the part of semver everyone agrees to ignore, together.",
    },
    {
      tag: "breaking",
      q: "You remove a feature you deprecated two minors ago. What's the bump?",
      options: [
        { t: "MINOR — deprecations expire on a schedule" },
        { t: "PATCH — nobody uses deprecated things", ok: false },
        { t: "MAJOR", ok: true },
        { t: "No bump — removal is a feature" },
      ],
      why: "Removing anything part of the public API is breaking, deprecated or not. Deprecation is a MINOR-safe signal; removal belongs in the next MAJOR. That's the whole point of deprecating first.",
    },
    {
      tag: "philosophy",
      q: "When is semver the LEAST useful tool?",
      options: [
        { t: "A public library other teams depend on" },
        { t: "A CLI tool people script against" },
        { t: "A package on npm" },
        { t: "A continuously deployed internal service with no external consumers", ok: true },
      ],
      why: "Semver is a contract with consumers of downloadable artifacts. With continuous deployment and no external consumers, it's internal discipline, not a contract. (Public APIs still deserve versioning — the contract just lives elsewhere.)",
    },
    {
      tag: "hygiene",
      q: "A published 1.2.3 has a critical bug. Which of these is the FORBIDDEN technique?",
      options: [
        { t: "Re-publish 1.2.3 with different code under the same tag", ok: true },
        { t: "Publish 1.2.4 with the fix" },
        { t: "Deprecate 1.2.3 with a pointer to 1.2.4" },
        { t: "Note the issue loudly in the README" },
      ],
      why: "Published versions are immutable — a tag is a contract, and contracts don't get retconned. Yank, deprecate, supersede. Never rewrite history; history has consumers.",
    },
    {
      tag: "finality",
      q: "A teammate proposes shipping 4.0.0-final_final to signal that this release is, finally, final. What's the verdict?",
      options: [
        { t: "Ship it — a doubled suffix is double the assurance" },
        { t: "A strict parser rejects it: pre-release identifiers are alphanumerics and hyphens only. Underscores are not allowed.", ok: true },
        { t: "Ship 4.0.0-final_final.2 instead — the .2 makes it even more final" },
        { t: "Reject it on principle; the word \u201Cfinal\u201D should never appear in a version" },
      ],
      why: "The spec allows only [0-9A-Za-z-] in pre-release identifiers — no underscores. The deeper violation is philosophical: if you feel the need to say \u201Cfinal\u201D twice, that is a process problem, not a versioning problem. Versions describe the contract, not the feelings.",
    },
  ];

  const RANKS = [
    { min: 100, title: "Exemplary Alignment", note: "The Office has no notes. This is considered unsettling." },
    { min: 90, title: "Substantial Alignment", note: "Minor deviations noted and filed under \u201Cadequate.\u201D" },
    { min: 80, title: "Adequate Alignment", note: "Sufficient. The Office uses \u201Csufficient\u201D as a compliment." },
  ];

  function rankFor(pct) {
    for (const r of RANKS) if (pct >= r.min) return r;
    return null;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function makeCertId(name) {
    const rnd = crypto.getRandomValues(new Uint32Array(1))[0]
      .toString(16).padStart(8, "0").slice(0, 6).toUpperCase();
    const sum = Array.from(name + rnd + new Date().toDateString())
      .reduce((a, c) => a + c.charCodeAt(0), 0);
    const check = (sum % 36).toString(36).toUpperCase();
    return "SVU-" + new Date().getFullYear() + "-" + rnd + "-" + check;
  }

  function issuedVersion() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return "v" + d.getFullYear() + "." + p(d.getMonth() + 1) + "." + p(d.getDate());
  }

  /* ---------------- exam state ---------------- */

  const state = { qs: [], i: 0, correct: 0, locked: false };

  function el(sel) { return document.querySelector(sel); }

  function guardAndBoot() {
    const user = SVU.user();
    const startPanel = el("#examStart");
    const quizPanel = el("#quizPanel");

    if (!user) {
      el("#lockEnroll").style.display = "block";
      el("#lockLessons").style.display = "none";
      return;
    }

    const done = SVU.lessonsDone();
    if (done < 5) {
      el("#lockEnroll").style.display = "none";
      el("#lockLessons").style.display = "block";
      el("#lockLessons").querySelector("p").innerHTML =
        "You have completed <b>" + done + "/5</b> lessons. The Office does not recommend " +
        "skipping the curriculum, but the Office also does not have the authority to stop you. " +
        '<a href="#" id="braveryLink">Proceed anyway (against advice)</a>.';
      el("#braveryLink").onclick = function (e) {
        e.preventDefault();
        el("#lockLessons").style.display = "none";
        showStart();
      };
      return;
    }
    showStart();
  }

  function showStart() {
    const prev = SVU.exam();
    const panel = el("#examStart");
    panel.style.display = "block";
    if (prev && prev.passed) {
      el("#startBlurb").innerHTML =
        "You already passed: <b>" + prev.score + "/" + prev.total + "</b> — rank " +
        "<b>" + SVU.escapeHtml(prev.rank) + "</b>. Your certificate is immutable and remains valid " +
        "(per its own curriculum). Retake for a new certificate? Questions will be reshuffled.";
      el("#startBtn").textContent = "Retake the Exam";
    } else if (prev) {
      el("#startBlurb").innerHTML =
        "Previous attempt: <b>" + prev.score + "/" + prev.total + "</b> — below the passing mark of " +
        SVU.PASS_MARK + "/10. The Office has seen worse. It has also seen better. Begin.";
      el("#startBtn").textContent = "Attempt the Exam Again";
    }
    el("#startBtn").onclick = startExam;
    el("#attemptsNote").textContent =
      SVU.attempts() > 0 ? "Attempt #" + (SVU.attempts() + 1) + " recorded. The Office\u2019s confidence in you has been documented. It is low, but documented." : "";
  }

  function startExam() {
    state.qs = shuffle(POOL).slice(0, 10).map((q) => ({
      tag: q.tag, q: q.q, why: q.why,
      options: shuffle(q.options.map((o) => ({ t: o.t, ok: !!o.ok }))),
    }));
    state.i = 0;
    state.correct = 0;
    el("#examStart").style.display = "none";
    el("#quizPanel").style.display = "block";
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.qs[state.i];
    state.locked = false;
    el("#quizProgress").textContent = "Question " + (state.i + 1) + " of " + state.qs.length;
    el("#quizTag").textContent = q.tag;
    el("#quizQ").textContent = q.q;
    el("#quizExplain").className = "quiz-explain";
    el("#quizExplain").innerHTML = "";
    el("#quizNext").style.display = "none";

    const box = el("#quizOptions");
    box.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    q.options.forEach((o, idx) => {
      const b = document.createElement("button");
      b.className = "quiz-option";
      b.innerHTML = '<span class="letter">' + letters[idx] + "</span>" + SVU.escapeHtml(o.t);
      b.addEventListener("click", () => answer(idx, b));
      box.appendChild(b);
    });
  }

  function answer(idx, btn) {
    if (state.locked) return;
    state.locked = true;
    const q = state.qs[state.i];
    const chosen = q.options[idx];
    const buttons = Array.from(document.querySelectorAll(".quiz-option"));

    buttons.forEach((b, i) => {
      b.disabled = true;
      if (q.options[i].ok) b.classList.add("correct");
    });
    if (chosen.ok) {
      state.correct++;
    } else {
      btn.classList.add("wrong");
    }

    const ex = el("#quizExplain");
    ex.innerHTML =
      '<span class="verdict ' + (chosen.ok ? "ok" : "no") + '">' +
      (chosen.ok ? "✓ Correct. The Office notes your competence." : "✗ Incorrect. The Office notes everything.") +
      "</span><br>" + SVU.escapeHtml(q.why);
    ex.classList.add("show");

    const next = el("#quizNext");
    next.style.display = "inline-block";
    next.textContent = state.i === state.qs.length - 1 ? "See Results" : "Next Question →";
    next.onclick = () => {
      state.i++;
      if (state.i < state.qs.length) renderQuestion();
      else finish();
    };
  }

  function finish() {
    const score = state.correct;
    const total = state.qs.length;
    const pct = Math.round((score / total) * 100);
    const passed = score >= SVU.PASS_MARK;
    const attempts = SVU.bumpAttempts();
    const user = SVU.user();

    el("#quizPanel").style.display = "none";
    const panel = el("#resultPanel");
    panel.style.display = "block";

    if (passed) {
      const rank = rankFor(pct);
      const certId = makeCertId(user.name);
      SVU.saveExam({
        name: user.name,
        email: user.email || "",
        score: score,
        total: total,
        pct: pct,
        passed: true,
        rank: rank.title,
        rankNote: rank.note,
        certId: certId,
        issuedAt: new Date().toISOString(),
        issuedVersion: issuedVersion(),
        attempts: attempts,
      });
      panel.innerHTML =
        '<div class="result-screen">' +
        "<h2>PASSED — you are now approximately certified</h2>" +
        '<p class="score-line">' + score + "/" + total + " (" + pct + "%)</p>" +
        '<p class="rank-line">Rank achieved: ' + SVU.escapeHtml(rank.title) + " — " + SVU.escapeHtml(rank.note) + "</p>" +
        '<div class="certid-line" id="certIdLine">Certificate ID: ' + certId + "</div>" +
        '<p class="muted small">Issued ' + issuedVersion() + " · Attempt #" + attempts + " · Immutable per institutional policy</p>" +
        '<div class="cert-actions">' +
        '<a class="btn btn-gold btn-big" href="certificate.html">Claim Your Certificate →</a>' +
        '<button class="btn" id="copyCertId">Copy Cert ID</button>' +
        "</div></div>";
      document.getElementById("copyCertId").addEventListener("click", function () {
        navigator.clipboard.writeText(certId).then(
          () => SVU.toast("Certificate ID copied. Present it with confidence; it verifies against nothing."),
          () => SVU.toast("Clipboard denied. The Office is unimpressed by your browser."));
      });
    } else {
      panel.innerHTML =
        '<div class="result-screen">' +
        "<h2>NOT PASSED</h2>" +
        '<p class="score-line">' + score + "/" + total + " (" + pct + "%)</p>" +
        '<p>The passing mark is ' + SVU.PASS_MARK + "/10. The Office of Version Integrity has reviewed your work " +
        "and would like you to know it 'has seen worse'. Review the lessons — especially the ones about breaking changes — " +
        "and retake. Questions are reshuffled every attempt; the Office\u2019s opinion is not.</p>" +
        '<div class="cert-actions">' +
        '<button class="btn btn-gold" id="retakeBtn">Retake the Exam</button>' +
        '<a class="btn" href="index.html#curriculum">Back to Lessons</a>' +
        "</div></div>";
      document.getElementById("retakeBtn").addEventListener("click", startExam);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!document.getElementById("quizPanel")) return; // not the quiz page
    guardAndBoot();
    // If the user enrolls from the modal while on this page, re-run the gates.
    document.addEventListener("svu:login", function () { setTimeout(guardAndBoot, 60); });
  });
})();
