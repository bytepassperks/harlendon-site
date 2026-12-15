/* HARLENDON — refresh behaviours: scroll progress and sticky header state. */
(function () {
  "use strict";

  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  var header = document.querySelector(".site-header");
  var ticking = false;

  var update = function () {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.width = (progress * 100).toFixed(2) + "%";
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 8);
    }
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", update, { passive: true });
  update();
})();
