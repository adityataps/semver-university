/* SVU lecture player — caption toggle.
   The Board of Examiners requires accessibility features to be user-controllable. */
(function () {
  "use strict";
  function init() {
    var buttons = document.querySelectorAll(".cc-toggle");
    buttons.forEach(function (btn) {
      var video = document.getElementById(btn.getAttribute("data-video"));
      if (!video) return;
      var track = video.textTracks && video.textTracks.length ? video.textTracks[0] : null;
      if (!track) {
        btn.disabled = true;
        btn.textContent = "Captions: n/a";
        return;
      }
      function sync() {
        var on = track.mode !== "disabled";
        btn.textContent = "Captions: " + (on ? "ON" : "OFF");
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      }
      track.addEventListener("change", sync);
      btn.addEventListener("click", function () {
        track.mode = track.mode === "disabled" ? "hidden" : "disabled";
        sync();
      });
      sync();
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();