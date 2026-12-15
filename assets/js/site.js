/* HARLENDON — page behaviour.
   Everything here is an enhancement: the page is complete without JavaScript. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */
  var nav = document.getElementById("mainNav");
  var toggle = document.getElementById("menuToggle");
  var closeNav = function () {
    if (nav && nav.classList.contains("open")) {
      nav.classList.remove("open");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation menu");
      }
      document.body.classList.remove("no-scroll");
    }
  };
  if (nav && toggle) {
    var setNav = function (open) {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      document.body.classList.toggle("no-scroll", open);
    };
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("open"));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        closeNav();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setNav(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && nav.classList.contains("open")) {
        setNav(false);
      }
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* ---------- Back to top ---------- */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    var ticking = false;
    var updateToTop = function () {
      toTop.classList.toggle("visible", window.scrollY > 600);
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateToTop);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateToTop();
  }

  /* ---------- Reveal sections on scroll ---------- */
  var revealed = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealed.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealed.forEach(function (el) {
      el.classList.add("in-view");
    });
  }

  /* ---------- Challenge assessment ---------- */
  var answers = {
    manual:
      "We would map recurring work, measure time spent on each task, then simplify steps and introduce proven automation where it reduces effort without compromising accuracy.",
    systems:
      "We would review the software you already use, identify duplicate entries and disconnected data, then investigate whether APIs or lightweight integrations can solve the problem.",
    people:
      "We would examine responsibilities, workloads and skills gaps, then build practical training and clearer procedures around the work employees actually perform.",
    growth:
      "We would study your customer journey, lead handling, retention and marketing performance before recommending changes, campaigns or supporting technology.",
    visibility:
      "We would identify the decisions leadership needs to make, trace where the underlying data lives and design accurate, accessible reporting with clear ownership.",
    unclear:
      "We would start with conversations, observation and a structured operational assessment to find opportunities with the best balance of impact, cost and risk."
  };
  var needsByChallenge = {
    manual: "Business efficiency & processes",
    systems: "Software & automation",
    people: "People & training",
    growth: "Growth & marketing",
    visibility: "Reporting & visibility",
    unclear: "General business transformation"
  };
  var selectedChallenge = "manual";
  var result = document.getElementById("assessmentResult");
  var choices = document.querySelectorAll("[data-challenge]");
  var challengeLabels = {};

  choices.forEach(function (btn) {
    challengeLabels[btn.getAttribute("data-challenge")] = btn.textContent;
    btn.addEventListener("click", function () {
      selectedChallenge = btn.getAttribute("data-challenge");
      choices.forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === btn));
      });
      if (result) {
        result.textContent = answers[selectedChallenge];
      }
    });
  });

  var assessmentCta = document.getElementById("assessmentCta");
  if (assessmentCta) {
    assessmentCta.addEventListener("click", function () {
      var select = document.getElementById("need");
      var message = document.getElementById("message");
      if (select && needsByChallenge[selectedChallenge]) {
        select.value = needsByChallenge[selectedChallenge];
      }
      if (message && !message.value.trim()) {
        message.value = "I would like to discuss: " + (challengeLabels[selectedChallenge] || "") + ".";
      }
    });
  }

  /* ---------- Enquiry form (preview: prepares the text, sends nothing) ---------- */
  var form = document.getElementById("enquiryForm");
  if (form) {
    var formResult = document.getElementById("formResult");
    var enquiryText = document.getElementById("enquiryText");
    var copyBtn = document.getElementById("copyEnquiry");
    var formError = document.getElementById("formError");
    var enquiry = "";

    var buildEnquiry = function (data) {
      return [
        "HARLENDON enquiry",
        "",
        "Name: " + data.name,
        "Company: " + data.company,
        "Email: " + data.email,
        "Phone: " + (data.phone || "Not provided"),
        "Interest: " + (data.need || "Not specified"),
        "",
        "Challenge:",
        data.message
      ].join("\n");
    };

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Honeypot: real visitors never see this field.
      if (form.elements.website && form.elements.website.value) {
        return;
      }

      var valid = true;
      var required = ["name", "company", "email", "message"];
      required.forEach(function (name) {
        var field = form.elements[name];
        var emailOk = name !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        var ok = field.value.trim() !== "" && emailOk;
        field.setAttribute("aria-invalid", String(!ok));
        if (!ok) {
          valid = false;
        }
      });

      if (!valid) {
        formError.classList.add("show");
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      formError.classList.remove("show");
      required.forEach(function (name) {
        form.elements[name].removeAttribute("aria-invalid");
      });
      var data = {};
      new FormData(form).forEach(function (value, key) {
        data[key] = String(value).trim();
      });
      enquiry = buildEnquiry(data);

      enquiryText.textContent = enquiry;
      enquiryText.hidden = false;
      formResult.classList.add("show");
      copyBtn.textContent = "Copy enquiry text";

      // Open the visitor's email app with the enquiry ready to send.
      var subject = "HARLENDON enquiry: " + data.company + " (" + (data.need || "General enquiry") + ")";
      var mailto = "mailto:consult@harlendon.com"
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(enquiry);
      try {
        window.location.href = mailto;
      } catch (error) {
        /* No email app available: the on-screen text is the fallback. */
      }
      formResult.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    });

    copyBtn.addEventListener("click", function () {
      if (!enquiry) {
        return;
      }
      var done = function () {
        copyBtn.textContent = "Copied";
        window.setTimeout(function () {
          copyBtn.textContent = "Copy enquiry text";
        }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(enquiry).then(done, function () {
          fallbackCopy();
        });
      } else {
        fallbackCopy();
      }
      function fallbackCopy() {
        var helper = document.createElement("textarea");
        helper.value = enquiry;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.left = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        try {
          document.execCommand("copy");
        } catch (error) {
          /* Clipboard unavailable: the text is still visible to select manually. */
        }
        document.body.removeChild(helper);
        done();
      }
    });

    // Clear the error highlight as soon as a field is corrected.
    form.addEventListener("input", function (event) {
      var field = event.target;
      if (field && field.getAttribute("aria-invalid") === "true") {
        field.removeAttribute("aria-invalid");
      }
    });
  }

  /* ---------- Keep the mobile menu closed after using an in-page link ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", closeNav);
  });
})();
