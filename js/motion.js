/* ============================================
   MOTION LAYER — تحسين تدريجي بدون اعتماديات
   لا يعدّل أي منطق موجود: يضيف كلاسات فقط.
   يحترم prefers-reduced-motion واللمس.
============================================ */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  /* ---------- دخول البطل ---------- */
  function heroIn() {
    // بعد أول رسم حتى لا يومض المحتوى
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { document.body.classList.add("mo-hero-in"); });
    });
  }

  /* ---------- ظهور متتابع للشبكات ---------- */
  function staggerGrids() {
    var grids = document.querySelectorAll(".hub-grid, .cat-grid, .tools-grid, .products-grid, .projects-grid, .uc-grid, .sw-grid, .lib-grid, .lib-links-grid");
    if (!grids.length) return;
    grids.forEach(function (g) { g.classList.add("mo-stagger"); });
    if (reduced || !("IntersectionObserver" in window)) {
      grids.forEach(function (g) { g.classList.add("mo-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("mo-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -40px 0px" });
    grids.forEach(function (g) {
      var r = g.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) g.classList.add("mo-in");
      else io.observe(g);
    });
    // أمان: أظهر الكل بعد 3.5 ثانية مهما حدث
    setTimeout(function () { grids.forEach(function (g) { g.classList.add("mo-in"); }); }, 3500);
  }

  /* ---------- ميلان البطاقات مع المؤشر ---------- */
  function tilt() {
    if (reduced || !finePointer) return;
    var MAX = 4; // درجات
    document.addEventListener("pointermove", throttle(function (e) {
      var card = e.target.closest && e.target.closest(".hub-card, .cat-card, .uc-grid > .card, .welcome-tile");
      if (!card) return;
      if (!card.classList.contains("mo-tilt")) card.classList.add("mo-tilt");
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "perspective(800px) rotateY(" + (px * MAX * 2).toFixed(2) + "deg) rotateX(" + (-py * MAX * 2).toFixed(2) + "deg) translateY(-6px)";
    }, 16), { passive: true });
    document.addEventListener("pointerout", function (e) {
      var card = e.target.closest && e.target.closest(".mo-tilt");
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    }, { passive: true });
  }

  /* ---------- أزرار مغناطيسية في البطل ---------- */
  function magnets() {
    if (reduced || !finePointer) return;
    var PULL = 6; // بكسل
    document.addEventListener("pointermove", throttle(function (e) {
      var btn = e.target.closest && e.target.closest(".welcome .btn, .welcome .search-wrap");
      document.querySelectorAll(".mo-magnet").forEach(function (b) {
        if (b !== btn) { b.style.transform = ""; b.classList.remove("mo-magnet"); }
      });
      if (!btn) return;
      btn.classList.add("mo-magnet");
      var r = btn.getBoundingClientRect();
      var dx = ((e.clientX - r.left) / r.width - 0.5) * PULL * 2;
      var dy = ((e.clientY - r.top) / r.height - 0.5) * PULL * 2;
      btn.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)";
    }, 16), { passive: true });
  }

  /* ---------- عدّادات [data-count] ---------- */
  function counters() {
    var els = document.querySelectorAll("[data-count]");
    if (!els.length) return;
    function run(el) {
      var target = parseFloat(el.getAttribute("data-count"));
      if (isNaN(target)) return;
      el.classList.add("mo-count");
      if (reduced) { el.textContent = String(target); return; }
      var t0 = null, DUR = 1200;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / DUR, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  function throttle(fn, ms) {
    var last = 0, queued = null;
    return function (e) {
      var now = Date.now();
      if (now - last >= ms) { last = now; fn(e); }
      else { queued = e; }
    };
  }

  ready(function () {
    heroIn();
    staggerGrids();
    tilt();
    magnets();
    counters();
  });
})();
