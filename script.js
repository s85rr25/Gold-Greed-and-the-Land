(function () {
  "use strict";

  var nav = document.getElementById("primary-nav");
  var toggle = document.querySelector(".nav-toggle");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 900px)").matches) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  document.querySelectorAll('a.cite-link[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var id = anchor.getAttribute("href");
      if (!id || id.length < 2) return;
      var target = document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      try {
        history.pushState(null, "", id);
      } catch (err) {
        /* ignore */
      }
    });
  });

  var timelineCards = document.querySelectorAll(".timeline-card.js-observe-timeline");
  if ("IntersectionObserver" in window && timelineCards.length) {
    var timelineObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("timeline-card--visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    timelineCards.forEach(function (card) {
      timelineObserver.observe(card);
    });
  } else if (timelineCards.length) {
    timelineCards.forEach(function (card) {
      card.classList.add("timeline-card--visible");
    });
  }
})();
