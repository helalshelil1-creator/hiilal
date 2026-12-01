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

  /* ---------- ظهور متتابع للشبكات (يشمل الشبكات المتولدة لاحقاً في SPA) ---------- */
  function staggerGrids() {
    var SEL = ".hub-grid, .cat-grid, .tools-grid, .products-grid, .projects-grid, .uc-grid, .sw-grid, .lib-grid, .lib-links-grid, .footer-container";
    var io = null;
    if (!reduced && ("IntersectionObserver" in window)) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("mo-in"); markSeen(en.target); io.unobserve(en.target); }
        });
      }, { threshold: 0.06, rootMargin: "0px 0px -40px 0px" });
    }
    /* صفوف فردية طويلة (حلقات النظرية وغيرها): كل صف يظهر عند وصوله */
    var itemIO = null;
    if (!reduced && ("IntersectionObserver" in window)) {
      itemIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("mo-in"); itemIO.unobserve(en.target); }
        });
      }, { threshold: 0.05, rootMargin: "0px 0px -30px 0px" });
    }
    function claimItems() {
      document.querySelectorAll("details.ep:not(.mo-rise)").forEach(function (el) {
        el.classList.add("mo-rise");
        if (itemIO) itemIO.observe(el); else el.classList.add("mo-in");
      });
    }
    claimItems();

    function markSeen(g) {
      Array.prototype.forEach.call(g.children, function (c) { c.setAttribute("data-mo-seen", "1"); });
    }
    /* شبكة ظاهرة أعادت رسم عناصرها (فلاتر حية): العناصر الجديدة تدخل بحركة */
    function claimRefresh() {
      document.querySelectorAll(".mo-stagger.mo-in").forEach(function (g) {
        Array.prototype.forEach.call(g.children, function (c) {
          if (!c.hasAttribute("data-mo-seen")) {
            c.setAttribute("data-mo-seen", "1");
            if (!reduced) c.classList.add("mo-pop");
          }
        });
      });
    }
    function claimAll() {
      var fresh = document.querySelectorAll(SEL);
      fresh.forEach(function (g) {
        if (!g.classList.contains("mo-stagger")) g.classList.add("mo-stagger");
        if (g.classList.contains("mo-in")) return;
        if (reduced || !io) { g.classList.add("mo-in"); return; }
        var r = g.getBoundingClientRect();
        if (r.width && r.top < window.innerHeight && r.bottom > 0) g.classList.add("mo-in");
        else io.observe(g);
      });
    }
    claimAll();
    // صفحات SPA تولّد شبكات بعد التحميل: راقب الإضافات الجديدة (مهدّد)
    if ("MutationObserver" in window) {
      var pending = false;
      var mo = new MutationObserver(function () {
        if (pending) return;
        pending = true;
        setTimeout(function () { pending = false; claimAll(); claimItems(); claimRefresh(); }, 400);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
    // أمان: أظهر الكل بعد 3.5 ثانية مهما حدث
    setTimeout(function () {
      document.querySelectorAll(SEL).forEach(function (g) { g.classList.add("mo-stagger"); g.classList.add("mo-in"); markSeen(g); });
      document.querySelectorAll(".mo-rise").forEach(function (el) { el.classList.add("mo-in"); });
    }, 3500);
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

  /* ---------- عدّادات: [data-count] وأرقام إحصائيات الهب (.stat .v) ---------- */
  function makeCounterRunner() {
    function animate(el, target, suffix) {
      if (el.classList.contains("mo-counted")) return;
      el.classList.add("mo-counted");
      el.classList.add("mo-count");
      if (reduced) return; // القيمة النهائية ظاهرة أصلاً
      var t0 = null, DUR = 1100;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / DUR, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased)) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    var io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target, t = parseFloat(el.getAttribute("data-count") || el.getAttribute("data-mo-target"));
          if (!isNaN(t)) animate(el, t, el.getAttribute("data-mo-suffix") || "");
          io.unobserve(el);
        });
      }, { threshold: 0.4 });
    }
    return function scan() {
      // [data-count] الصريحة
      document.querySelectorAll("[data-count]:not(.mo-counted)").forEach(function (el) {
        if (!reduced) el.textContent = "0";
        if (io) io.observe(el); else animate(el, parseFloat(el.getAttribute("data-count")), "");
      });
      // أرقام إحصائيات الهب: "12" أو "+40" أو "40+"
      document.querySelectorAll(".stat .v:not(.mo-counted)").forEach(function (el) {
        if (el.id) { el.classList.add("mo-counted"); return; } // نتائج الحاسبات بتتحدث بالحساب، مش عدّاد
        var m = (el.textContent || "").trim().match(/^\+?(\d+)\+?$/);
        if (!m) { el.classList.add("mo-counted"); return; }
        var suf = el.textContent.indexOf("+") > -1 ? "+" : "";
        el.setAttribute("data-mo-target", m[1]);
        el.setAttribute("data-mo-suffix", suf);
        if (!reduced) el.textContent = "0" + suf;
        if (io) io.observe(el); else animate(el, parseFloat(m[1]), suf);
      });
    };
  }

  /* ---------- باراللاكس خفيف لخلفية البطل ---------- */
  function heroParallax() {
    var bg = document.querySelector(".welcome .electric-bg");
    if (!bg || reduced) return;
    var hero = bg.closest(".welcome") || bg.parentElement;
    var active = true, ticking = false;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { active = en[0].isIntersecting; }, { threshold: 0 }).observe(hero);
    }
    window.addEventListener("scroll", function () {
      if (!active || ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY * 0.15, 120);
        bg.style.transform = "translateY(" + y.toFixed(1) + "px)";
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- وصول: رابط تخطي للمحتوى + aria-current للروابط النشطة ---------- */
  function a11yExtras() {
    if (!document.querySelector(".mo-skip")) {
      var nav = document.querySelector("nav.navbar, .topbar");
      var anchor = document.createElement("span");
      anchor.id = "mo-main";
      anchor.setAttribute("tabindex", "-1");
      if (nav && nav.parentNode) nav.parentNode.insertBefore(anchor, nav.nextSibling);
      else document.body.insertBefore(anchor, document.body.firstChild);
      var skip = document.createElement("a");
      skip.className = "mo-skip";
      skip.href = "#mo-main";
      skip.textContent = "تخطي إلى المحتوى";
      document.body.insertBefore(skip, document.body.firstChild);
    }
    document.querySelectorAll(".nav-links a.active, .bottom-nav-item.active").forEach(function (a) {
      a.setAttribute("aria-current", "page");
    });
    // بطاقات المنصة القابلة للنقر (div بمعالج نقر مفوّض): اجعلها قابلة للتركيز وتعمل بـ Enter/Space
    document.querySelectorAll(".card.hoverable[data-nav]:not([tabindex])").forEach(function (el) {
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "link");
    });
  }

  /* Enter/Space يفعّل البطاقات القابلة للنقر (تفويض واحد، يشمل ما يولد لاحقاً في الـSPA) */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var el = e.target && e.target.closest ? e.target.closest(".card.hoverable[data-nav]") : null;
    if (!el || el !== e.target && el.contains(e.target) && e.target.closest("a,button,input,select,textarea")) return;
    if (e.key === " ") e.preventDefault();
    el.click();
  });

  function throttle(fn, ms) {
    var last = 0, queued = null;
    return function (e) {
      var now = Date.now();
      if (now - last >= ms) { last = now; fn(e); }
      else { queued = e; }
    };
  }

  var scanCounters = makeCounterRunner();
  ready(function () {
    heroIn();
    staggerGrids();
    a11yExtras();
    tilt();
    magnets();
    scanCounters();
    heroParallax();
    // صفحات SPA: أعد المسح مع تولّد المحتوى
    if ("MutationObserver" in window) {
      var pend = false;
      new MutationObserver(function () {
        if (pend) return;
        pend = true;
        setTimeout(function () { pend = false; scanCounters(); a11yExtras(); }, 600);
      }).observe(document.body, { childList: true, subtree: true });
    }
  });
})();

/* tap glow: position the highlight at the touch point */
(function(){
  var sel='.tool-card,.hub-card,.cat-card,.btn,.social-btn';
  document.addEventListener('pointerdown',function(e){
    var el=e.target.closest&&e.target.closest(sel);if(!el)return;
    var r=el.getBoundingClientRect();
    el.style.setProperty('--rx',(e.clientX-r.left)+'px');el.style.setProperty('--ry',(e.clientY-r.top)+'px');
    el.classList.add('tap-ripple');
    setTimeout(function(){el.classList.remove('tap-ripple')},350);
  },{passive:true});
})();
