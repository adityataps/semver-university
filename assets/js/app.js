/* ============================================================
   SemVer University — student affairs office.
   Fake auth via cookies, fake signing via djb2 ("cryptography
   as a joke"), progress via localStorage. No backend was used
   in the making of this university. Please do not ask the
   Office of Version Integrity for a SOC 2 report.
   ============================================================ */

(function () {
  const SVU = (window.SVU = {});
  const SECRET = "***"; // security through obscurity, lesson-approved

  /* ---------------- cookies ---------------- */

  SVU.setCookie = function (name, value, days) {
    days = days === undefined ? 365 : days;
    const d = new Date();
    d.setTime(d.getTime() + days * 864e5);
    document.cookie =
      name + "=" + encodeURIComponent(value) +
      ";expires=" + d.toUTCString() + ";path=/;SameSite=Lax;Secure";
    // Secure: the site is HTTPS-only (Pages enforces it), so the cookie
    // should admit it. HttpOnly is impossible by design — this is a mock
    // session read by JavaScript. See SECURITY.md.
  };

  SVU.getCookie = function (name) {
    const m = document.cookie.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
    return m ? decodeURIComponent(m[1]) : null;
  };

  SVU.delCookie = function (name) {
    SVU.setCookie(name, "", -1);
  };

  /* ---------------- fake-signed sessions ----------------
     djb2 is a hash, not an MAC. If your threat model includes
     people who can read source code, this is a lesson in
     Lesson 4: semver (and security theater) are contracts,
     not guarantees. */

  function djb2(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i++) {
      h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
    }
    return h.toString(36);
  }

  SVU.signSession = function (payload) {
    const body = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    return body + "." + djb2(body + SECRET);
  };

  SVU.verifySession = function (token) {
    if (!token) return null;
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    if (parts[1] !== djb2(parts[0] + SECRET)) return null;
    try {
      return JSON.parse(decodeURIComponent(escape(atob(parts[0]))));
    } catch (e) {
      return null;
    }
  };

  /* ---------------- auth ---------------- */

  SVU.user = function () {
    const s = SVU.verifySession(SVU.getCookie("svu_session"));
    return s && s.name ? s : null;
  };

  SVU.login = function (name, email) {
    const payload = {
      name: String(name).trim().slice(0, 60),
      email: String(email || "").trim(),
      v: 1,
      ts: Date.now(),
    };
    if (!payload.name) return;
    SVU.setCookie("svu_session", SVU.signSession(payload));
    SVU.setCookie("svu_user", payload.name);
    SVU.renderUser();
    SVU.toast("Welcome, " + payload.name + ". Your identity is now approximately secure.");
    SVU.closeModal("loginModal");
    document.dispatchEvent(new CustomEvent("svu:login", { detail: payload }));
  };

  SVU.logout = function () {
    SVU.delCookie("svu_session");
    SVU.delCookie("svu_user");
    SVU.renderUser();
    SVU.toast("Signed out. Your progress remains — we are fake, not monsters.");
    document.dispatchEvent(new CustomEvent("svu:logout"));
  };

  /* ---------------- progress (localStorage) ---------------- */

  const PKEY = "***";
  const EKEY = "***";
  const AKEY = "***";
  const LESSON_IDS = ["lesson-1", "lesson-2", "lesson-3", "lesson-4", "lesson-5"];

  SVU.LESSON_IDS = LESSON_IDS;
  SVU.PASS_MARK = 8; // 8 of 10 to pass. The Office is generous, not weak.

  SVU.progress = function () {
    let p = null;
    try {
      p = JSON.parse(localStorage.getItem(PKEY));
    } catch (e) {
      p = null;
    }
    // Your localStorage is a third-party dependency: validate its shape.
    // Corrupted or foreign values must not take the university down (Lesson 4).
    if (!p || typeof p !== "object" || Array.isArray(p)) p = {};
    if (!p.lessons || typeof p.lessons !== "object" || Array.isArray(p.lessons)) {
      p.lessons = {};
    }
    return p;
  };

  SVU.markViewed = function (id) {
    const p = SVU.progress();
    if (!p.lessons[id]) {
      p.lessons[id] = new Date().toISOString();
      localStorage.setItem(PKEY, JSON.stringify(p));
    }
    SVU.renderProgress();
  };

  SVU.lessonsDone = function () {
    const p = SVU.progress();
    return LESSON_IDS.filter(function (id) { return !!p.lessons[id]; }).length;
  };

  SVU.exam = function () {
    let e = null;
    try {
      e = JSON.parse(localStorage.getItem(EKEY));
    } catch (err) {
      return null;
    }
    // Same doctrine as progress(): storage is a third-party dependency. An
    // exam record is only a record if its fields are actually records — a
    // legacy {passed:false} stub once rendered as "undefined/undefined" in
    // public. Malformed records are rejected here, once, for everyone.
    if (!e || typeof e !== "object" || Array.isArray(e)) return null;
    const ok =
      Number.isFinite(e.score) && Number.isFinite(e.total) &&
      Number.isFinite(e.pct) && typeof e.passed === "boolean" &&
      typeof e.certId === "string" && e.certId.length > 0 &&
      typeof e.rank === "string" && typeof e.rankNote === "string" &&
      typeof e.issuedAt === "string" && typeof e.issuedVersion === "string";
    return ok ? e : null;
  };

  SVU.saveExam = function (result) {
    localStorage.setItem(EKEY, JSON.stringify(result));
    SVU.renderProgress();
  };

  SVU.attempts = function () {
    const n = parseInt(localStorage.getItem(AKEY) || "0", 10);
    // Same doctrine as progress(): storage is a third-party dependency.
    // A garbage or "NaN" value must not poison the attempt counter forever.
    return Number.isFinite(n) && n > 0 ? n : 0;
  };

  SVU.bumpAttempts = function () {
    const n = SVU.attempts() + 1;
    localStorage.setItem(AKEY, String(n));
    return n;
  };

  /* ---------------- UI: toast ---------------- */

  SVU.toast = function (msg, ms) {
    ms = ms || 4200;
    let stack = document.querySelector(".toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack";
      document.body.appendChild(stack);
    }
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    stack.appendChild(t);
    setTimeout(function () {
      t.style.opacity = "0";
      t.style.transition = "opacity 0.4s ease";
      setTimeout(function () { t.remove(); }, 450);
    }, ms);
  };

  /* ---------------- UI: modal ---------------- */

  SVU.openModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("open");
  };

  SVU.closeModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("open");
  };

  /* ---------------- UI: header user chip ---------------- */

  SVU.renderUser = function () {
    const host = document.getElementById("headerUser");
    if (!host) return;
    const u = SVU.user();
    if (u) {
      host.innerHTML =
        '<span class="user-chip" title="Approximately you">' + escapeHtml(u.name) + "</span>" +
        '<a href="#" id="svuSignOut" title="Sign out (progress is kept; we are not monsters)">Sign out</a>';
      document.getElementById("svuSignOut").addEventListener("click", function (e) {
        e.preventDefault();
        SVU.logout();
      });
    } else {
      host.innerHTML = '<button class="btn btn-small btn-gold" data-enroll>Enroll</button>';
      host.querySelector("[data-enroll]").addEventListener("click", function () {
        SVU.openModal("loginModal");
      });
    }
  };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  SVU.escapeHtml = escapeHtml;

  /* ---------------- UI: progress rendering ---------------- */

  SVU.renderProgress = function () {
    const done = SVU.lessonsDone();

    document.querySelectorAll("[data-lessons-done]").forEach(function (el) {
      el.textContent = done + "/5";
    });

    document.querySelectorAll(".progress-fill").forEach(function (el) {
      el.style.width = (done / 5) * 100 + "%";
    });

    LESSON_IDS.forEach(function (id) {
      document.querySelectorAll('[data-lesson-status="' + id + '"]').forEach(function (el) {
        const doneNow = !!SVU.progress().lessons[id];
        el.textContent = doneNow ? "✓ Completed" : "Not started";
        const card = el.closest(".lesson-card");
        if (card) card.classList.toggle("done", doneNow);
      });
    });

    const exam = SVU.exam();
    document.querySelectorAll("[data-exam-status]").forEach(function (el) {
      if (exam && exam.passed) {
        el.textContent = "✓ Passed " + exam.score + "/" + exam.total + " — view certificate";
      } else {
        el.textContent = "Not attempted";
      }
    });
  };

  /* ---------------- injected UI: login modal ---------------- */

  function injectLoginModal() {
    if (document.getElementById("loginModal")) return;
    const div = document.createElement("div");
    div.className = "modal-backdrop";
    div.id = "loginModal";
    div.innerHTML =
      '<div class="modal" role="dialog" aria-label="Enroll at SemVer University">' +
      '<button class="modal-x" aria-label="Close">×</button>' +
      "<h2>Enroll at SemVer University</h2>" +
      '<p class="muted small">100% free. 0% accredited. Your account is a cookie and a dream.</p>' +
      '<form id="svuLoginForm">' +
      "<label>Full name (goes on your certificate — immutably; see Lesson 5)</label>" +
      '<input type="text" name="name" required maxlength="60" placeholder="e.g. Ada Lovelace" autocomplete="name">' +
      "<label>Email (optional; we will absolutely not send you anything)</label>" +
      '<input type="email" name="email" placeholder="ada@example.com" autocomplete="email">' +
      '<label class="check"><input type="checkbox" required> I understand this university does not exist, and I accept my fate</label>' +
      '<button class="btn btn-gold" type="submit">Enroll &amp; Accept Fate</button>' +
      "</form>" +
      '<p class="muted" style="font-size:0.72rem;margin-top:14px">By enrolling you agree to our Terms of Service, which are also three numbers and a vibe. Your session is signed with a hash function from 1978. This is fine.</p>' +
      "</div>";
    document.body.appendChild(div);

    div.querySelector(".modal-x").addEventListener("click", function () { SVU.closeModal("loginModal"); });
    div.addEventListener("click", function (e) { if (e.target === div) SVU.closeModal("loginModal"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") SVU.closeModal("loginModal"); });

    div.querySelector("#svuLoginForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const f = e.target;
      SVU.login(f.name.value, f.email.value);
    });
  }

  /* ---------------- injected UI: cookie banner ---------------- */

  function injectCookieBanner() {
    if (SVU.getCookie("svu_cookies_ok")) return;
    const div = document.createElement("div");
    div.className = "cookie-banner show";
    div.id = "cookieBanner";
    div.innerHTML =
      '<div class="inner">' +
      "<p>🍪 <b>We use cookies.</b> Mostly to remember your progress, and to honor your achievements. " +
      'The "Reject" button is disabled because rejecting cookies would be a <i>breaking change</i> (see Lesson 4).</p>' +
      '<div class="cookie-actions">' +
      '<button class="btn btn-small btn-gold" data-cookie="all">Accept All</button>' +
      '<button class="btn btn-small" data-cookie="essential">Essential Only</button>' +
      '<button class="btn btn-small" disabled title="Rejecting cookies is a breaking change. See Lesson 4.">Reject</button>' +
      "</div></div>";
    document.body.appendChild(div);

    div.querySelectorAll("[data-cookie]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        SVU.setCookie("svu_cookies_ok", btn.getAttribute("data-cookie"));
        div.classList.remove("show");
        SVU.toast("Cookies accepted. Your choices have been recorded, versioned, and tagged.");
      });
    });
  }

  /* ---------------- footer: live site version ---------------- */

  // The footer states the site's current version. The committed seed keeps it
  // honest-ish while offline; the GitHub releases feed keeps it honest always.
  function refreshFooterVersion() {
    const el = document.querySelector(".js-site-version");
    if (!el) return;
    fetch("https://api.github.com/repos/adityataps/semver-university/releases/latest", {
      headers: { accept: "application/vnd.github+json" },
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.tag_name) return;
        const v = String(j.tag_name).replace(/^v/, "");
        if (/^\d+\.\d+\.\d+(?:[-.][0-9A-Za-z.]+)?$/.test(v)) el.textContent = v;
      })
      .catch(function () { /* offline or rate-limited: the seed stands */ });
  }

  /* ---------------- boot ---------------- */

  document.addEventListener("DOMContentLoaded", function () {
    injectLoginModal();
    injectCookieBanner();
    SVU.renderUser();
    SVU.renderProgress();
    refreshFooterVersion();

    // Lesson pages mark themselves viewed on load. Attendance is automatic,
    // as becomes an unaccredited institution.
    const m = location.pathname.match(/lesson-(\d)\.html$/);
    if (m) SVU.markViewed("lesson-" + m[1]);

    // Any [data-enroll] button opens the modal.
    document.querySelectorAll("[data-enroll]").forEach(function (b) {
      b.addEventListener("click", function () { SVU.openModal("loginModal"); });
    });
  });
})();
