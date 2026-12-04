/* Fetch Graphics — progressive enhancement only */
(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* mobile nav */
  var toggle = document.getElementById("menuToggle");
  var mobile = document.getElementById("mobileNav");
  var setNav = function (open) {
    if (!toggle || !mobile) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobile.classList.toggle("is-open", open);
    mobile.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.classList.toggle("nav-open", open);
  };
  if (toggle) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
  }
  if (mobile) {
    mobile.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setNav(false); });
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNav(false);
  });

  /* reveal on scroll */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* counters */
  var counters = document.querySelectorAll("[data-count]");
  var animate = function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var dur = 1400;
    var start = null;
    var step = function (ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* work rail */
  document.querySelectorAll("[data-rail]").forEach(function (rail) {
    var prev = document.querySelector("[data-rail-prev='" + rail.id + "']");
    var next = document.querySelector("[data-rail-next='" + rail.id + "']");
    var amount = function () { return Math.min(rail.clientWidth * 0.8, 460); };
    if (prev) prev.addEventListener("click", function () { rail.scrollBy({ left: -amount(), behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () { rail.scrollBy({ left: amount(), behavior: "smooth" }); });
  });

  /* work filters */
  var filters = document.querySelectorAll("[data-filter]");
  var workItems = document.querySelectorAll("[data-cat]");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter");
      filters.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      workItems.forEach(function (item) {
        item.classList.toggle("is-hidden", cat !== "all" && item.getAttribute("data-cat") !== cat);
      });
    });
  });

  /* demo forms */
  document.querySelectorAll("[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form-status");
      if (status) status.classList.add("is-visible");
      form.reset();
    });
  });

  /* year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

/* file drop label */
document.querySelectorAll('.file-drop input[type=file]').forEach(function(input){
  input.addEventListener('change',function(){
    var label=input.closest('.file-drop');
    var b=label&&label.querySelector('.file-drop__copy b');
    if(b&&input.files&&input.files[0]) b.textContent=input.files[0].name;
  });
});
