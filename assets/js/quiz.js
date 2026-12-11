/* ============================================================
   SemVer University — Final Examination engine.
   14-question pool, 10 drawn per attempt, 8 to pass.
   The Office of Version Integrity believes in retryability.
   ============================================================ */

(function () {
  const POOL = [
    {
      tag: "bumping",
      q: "Your team maintains a widely used CLI library at v2.3.7. A user reports a crash from an unhandled edge case in argument parsing — a one-line fix, no API changes, no new features. Your release manager wants it shipped today. What do you publish?",
      options: [
        { t: "2.3.8", ok: true },
        { t: "2.4.0 — the fix is user-visible, so it counts as a feature" },
        { t: "2.3.7-hotfix.1 — a pre-release of the same patch" },
        { t: "3.0.0 — crash fixes deserve ceremony" },
      ],
      why: "A backward-compatible bug fix is a PATCH. Note the trap in 2.3.7-hotfix.1: pre-release versions have LOWER precedence than the release they annotate, so consumers resolving ^2.3.7 will never see it. The fix ships as 2.3.8 or it does not ship.",
    },
    {
      tag: "bumping",
      q: "You have built a fully backward-compatible feature: a new optional export. Existing consumers ignore it; new ones can adopt it. You are at v1.4.2. Marketing wants to announce it with a 2.0.0 \u201Cfor visibility.\u201D What do you ship?",
      options: [
        { t: "1.5.0 — a MINOR: backward-compatible functionality", ok: true },
        { t: "1.4.3 — a PATCH: the feature is small" },
        { t: "2.0.0 — marketing is satisfied" },
        { t: "1.4.2-feature.1 — a pre-release so nobody is surprised" },
      ],
      why: "MINOR is for adding functionality in a backward-compatible manner. Existing consumers keep working; new ones get a toy. A pre-release tag would also tell resolvers \u201Cdo not auto-install me\u201D — the opposite of the announcement marketing wants.",
    },
    {
      tag: "bumping",
      q: "You maintain a public API library at v3.1.0. A refactor renames fetchUsers() to getUsers() — identical behavior, same return shape, zero functional change. Half of your consumers call the old name directly. What is the next version?",
      options: [
        { t: "3.1.1 — a rename is cosmetic" },
        { t: "3.2.0 — new names are new functionality" },
        { t: "4.0.0", ok: true },
        { t: "3.1.0+rename.1 — build metadata records the change" },
      ],
      why: "Behavior-identical is still breaking: semver protects code, not feelings. The rename breaks every consumer who calls the old name, so it is a MAJOR. Build metadata is ignored in precedence and cannot carry contract information — it is a stamp, not a signal.",
    },
    {
      tag: "meaning",
      q: "Your startup is about to ship its first public SDK. The CEO asks: \u201CDoes 1.0.0 mean the SDK is bug-free and complete?\u201D What is the best answer?",
      options: [
        { t: "Yes — 1.0.0 is a quality seal" },
        { t: "No — 1.0.0 means the public API is now a contract: future breaking changes require a MAJOR", ok: true },
        { t: "Yes — but only for paid tiers" },
        { t: "No — 1.0.0 means the documentation is finished" },
      ],
      why: "1.0.0 is a promise about the future, not a report card on the past. After 1.0.0, every break you ship is deliberately announced as a MAJOR. Quality and completeness are unrelated to the number — the number describes the contract.",
    },
    {
      tag: "0.x",
      q: "A vendor ships you a dependency at v0.9.4. Your integration tests pass today. A stakeholder asks whether the platform \u201Csupports\u201D it and whether 0.9.5 will be safe to adopt. What does 0.y.z actually guarantee?",
      options: [
        { t: "Patch-level stability: 0.9.5 will be safe" },
        { t: "Nothing beyond the current release: 0.y.z signals initial development — everything may change at any time, with no compatibility guarantees", ok: true },
        { t: "Minor-level stability: 0.10.0 will be safe" },
        { t: "It is reserved for open source, so commercial guarantees are undefined" },
      ],
      why: "Per the spec, major version 0 is for initial development. The vendor owes you no compatibility between ANY versions — 0.9.5 may break your build legitimately. If you need guarantees, require 1.0.0+; after that, the world is watching every break.",
    },
    {
      tag: "ranges",
      q: "Your package.json pins \u201Cdep\u201D: \u201C^1.2.3\u201D. The vendor publishes 1.9.0, then 2.0.0. Your CI installs fresh and is green. Which versions can the resolver select?",
      options: [
        { t: "Only 1.2.3" },
        { t: "1.2.3 through 1.9.0 — anything ≥1.2.3 and <2.0.0", ok: true },
        { t: "Everything ≥1.2.3, including 2.0.0" },
        { t: "2.0.0 — newer is better" },
      ],
      why: "The caret allows changes that do not modify the left-most non-zero component. For 1.2.3 that is the major: patches and minors fly, majors are banned. Reaching 2.0.0 requires a deliberate upgrade — which is the point.",
    },
    {
      tag: "ranges",
      q: "After a bad transitive-dependency incident, a teammate pins \u201Cdep\u201D: \u201C~1.2.3\u201D. The vendor later ships 1.2.4 with a small fix and 1.3.0 with a needed security fix. Which does your resolver accept?",
      options: [
        { t: "Both 1.2.4 and 1.3.0" },
        { t: "Only 1.2.4 — ~1.2.3 means ≥1.2.3 and <1.3.0", ok: true },
        { t: "Only 1.3.0 — security fixes override ranges" },
        { t: "Neither — tildes freeze versions" },
      ],
      why: "The tilde is \u201Croughly this minor\u201D: patch-level changes only. The 1.3.0 security fix will never arrive automatically — someone must consciously move to the minor. Paranoid devs love tildes; they also love incident reviews that explain why.",
    },
    {
      tag: "precedence",
      q: "You are about to ship a breaking 2.0.0. QA wants an early look, so you publish 2.0.0-rc.1 first. A consumer on ^1.0.0 asks whether they might \u201Caccidentally\u201D receive the rc. What is the truth?",
      options: [
        { t: "Yes — pre-releases match ranges when the major matches" },
        { t: "No — 2.0.0-rc.1 has LOWER precedence than 2.0.0, and ^1.0.0 never matches 2.x", ok: true },
        { t: "Yes — if their lockfile is stale" },
        { t: "No — rc.1 sorts after 2.0.0" },
      ],
      why: "Two independent firewalls: pre-release versions have lower precedence than their release (an invitation, not an arrival), and ^1.0.0 excludes 2.x entirely. Consumers receive 2.0.0-rc.1 only by explicit opt-in — an exact pin or a pre-release range.",
    },
    {
      tag: "precedence",
      q: "Your build pipeline stamps 2.1.0+build.4821 on every artifact for traceability. Your registry reports that 2.1.0+build.4821 and 2.1.0+build.4900 sort as equal. Is this a bug?",
      options: [
        { t: "Yes — higher build numbers should sort higher" },
        { t: "No — build metadata MUST be ignored in precedence; the two are equivalent by spec", ok: true },
        { t: "Yes — but only when an artifact has more than one plus sign" },
        { t: "No — but the registry should fall back to alphabetical sorting" },
      ],
      why: "Build metadata MUST be ignored when comparing precedence; versions differing only by build metadata are equivalent. The stamp serves your traceability, not the resolver. It is the part of semver everyone agrees to ignore, together.",
    },
    {
      tag: "breaking",
      q: "You deprecated legacyExport() in v1.5.0, with a removal warning in the docs and a deprecation notice in the console. It is now v2.14.0 and you are removing it. The release notes draft says \u201Ccleanup.\u201D What is the version?",
      options: [
        { t: "2.14.1 — a PATCH cleanup" },
        { t: "2.15.0 — deprecations expire on a schedule, so a MINOR" },
        { t: "3.0.0 — removing anything part of the public API is breaking, deprecated or not", ok: true },
        { t: "2.14.0 — you cannot remove something you already deprecated" },
      ],
      why: "Deprecation is a MINOR-safe signal; removal belongs in the next MAJOR. That is the whole point of deprecating first: consumers received warnings and a version boundary to plan against. \u201CCleanup\u201D is not a version category.",
    },
    {
      tag: "philosophy",
      q: "Your org runs three services. A is a public library other teams depend on. B is a CLI people script against. C deploys continuously with no external consumers — its \u201Cclients\u201D are internal services you can update atomically. For which service is a semver contract least meaningful?",
      options: [
        { t: "Service A" },
        { t: "Service B" },
        { t: "Service C — with continuous deployment and no external consumers, semver is internal discipline, not a contract", ok: true },
        { t: "All three equally — semver is universal" },
      ],
      why: "Semver is a contract with consumers of downloadable artifacts. Service C's consumers deploy alongside it, so the contract lives elsewhere: health checks, feature flags, canaries. Public APIs still deserve versioning — the contract just lives somewhere else.",
    },
    {
      tag: "hygiene",
      q: "You published v1.2.3 an hour ago. It corrupts data on one platform. Your registry supports yanking (hidden from default resolution, still downloadable). A colleague says: \u201CJust republish 1.2.3 with the fix — nobody will notice.\u201D What do you do?",
      options: [
        { t: "Republish 1.2.3 with different code — the tag is already out there" },
        { t: "Publish 1.2.4 with the fix, deprecate 1.2.3 with a pointer to 1.2.4, and note it loudly", ok: true },
        { t: "Republish 1.2.3 with the fix and bump the build metadata" },
        { t: "Delete the repository and start fresh at 1.0.0" },
      ],
      why: "Published versions are immutable — a tag is a contract, and contracts do not get retconned. Consumers who already installed 1.2.3 keep it forever; a silent republish is a supply-chain attack on your own users. Yank, deprecate, supersede. Never rewrite history; history has consumers.",
    },
    {
      tag: "chores",
      q: "A release is queued. The diff contains exactly one commit: a README typo fix and two reworded paragraphs in CONTRIBUTING. No code, no build changes, nothing a consumer's program can observe. The release automation demands a version number. What do you feed it?",
      options: [
        { t: "Skip the release — semver versions the software, not the commit log. If the org insists on a number, PATCH is the only honest bump", ok: true },
        { t: "1.3.0 — a MINOR: documentation counts as functionality" },
        { t: "1.2.4-rc.1 — even docs changes deserve a pre-release phase" },
        { t: "2.0.0 — the README is part of the contract, and rewording it breaks returning readers" },
      ],
      why: "Semver governs the interface between your package and its consumers; a typo fix changes none of it, and the spec has no bump category for \u201Cthe prose improved.\u201D If the machine demands a number, PATCH is the only door that promises nothing false: MINOR would advertise features you did not add, MAJOR would threaten consumers you did not break. The typos were deprecated at 0.0.1 and have been stable ever since.",
    },
    {
      tag: "finality",
      q: "A teammate proposes shipping 4.0.0-final_final to signal that this release is, finally, final. What's the correct response?",
      options: [
        { t: "4.0.0 — the contract is the contract; finality is a feeling", ok: true },
        { t: "4.0.0-final_final — ship it; a doubled suffix is double the assurance" },
        { t: "4.0.0-FINAL-FINAL — hyphens are legal, so it's basically fine" },
        { t: "4.0.0-final_final.2 — the .2 makes it even more final" },
      ],
      why: "The correct bump is 4.0.0, full stop. Pre-release identifiers may contain only [0-9A-Za-z-] — the underscore is illegal — but that is the boring objection. The real violation is philosophical: versions describe the contract, not the feelings. If you feel the need to say \u201Cfinal\u201D twice, that is a process problem.",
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
        "<p>The passing mark is " + SVU.PASS_MARK + "/10. The Office of Version Integrity has reviewed your work " +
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