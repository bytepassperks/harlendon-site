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

  /* ---------- Hero orbit: pointer parallax with smooth damping ---------- */
  var art = document.querySelector(".hero-art");
  var stage = art ? art.querySelector(".hero-stage") : null;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (art && stage && finePointer && !reduceMotion) {
    var tx = 0;
    var ty = 0;
    var cx = 0;
    var cy = 0;
    var raf = null;

    var apply = function () {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      stage.style.transform =
        "rotateX(" + (-cy * 3.5).toFixed(2) + "deg) " +
        "rotateY(" + (cx * 4.5).toFixed(2) + "deg) " +
        "translate3d(" + (cx * 7).toFixed(2) + "px, " + (cy * 7).toFixed(2) + "px, 0)";
      art.style.setProperty("--mx", cx.toFixed(3));
      art.style.setProperty("--my", cy.toFixed(3));
      if (Math.abs(tx - cx) > 0.0005 || Math.abs(ty - cy) > 0.0005) {
        raf = window.requestAnimationFrame(apply);
      } else {
        raf = null;
      }
    };

    var kick = function () {
      if (!raf) {
        raf = window.requestAnimationFrame(apply);
      }
    };

    art.addEventListener(
      "pointermove",
      function (event) {
        var rect = art.getBoundingClientRect();
        tx = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
        ty = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));
        kick();
      },
      { passive: true }
    );

    art.addEventListener("pointerleave", function () {
      tx = 0;
      ty = 0;
      kick();
    });
  }
})();
