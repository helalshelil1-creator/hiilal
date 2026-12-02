/* Live search suggestions for the home search box (#globalSearch).
   Reads only data already on the site (calculators, tools, encyclopedia, codes, specs, products, content, pages). */
(function () {
  'use strict';
  var input = document.getElementById('globalSearch');
  if (!input) return;
  var index = null, box = null, items = [], active = -1;

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\u0621-\u064Aa-z0-9\s.]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function g(n) { try { return (0, eval)('typeof ' + n + '!=="undefined"?' + n + ':null'); } catch (e) { return null; } }

  var PAGES = [
    ['الأدوات الهندسية', 'Engineering Tools', 'tools.html', 'صفحة'],
    ['الحاسبات', 'Calculators', 'calculators.html', 'صفحة'],
    ['الموسوعة الهندسية', 'Encyclopedia', 'encyclopedia.html', 'صفحة'],
    ['المحتوى الشامل', 'Content library', 'content.html', 'صفحة'],
    ['الأكواد والمعايير', 'Codes and standards', 'codes.html', 'صفحة'],
    ['المواصفات الفنية', 'Technical specs', 'specs.html', 'صفحة'],
    ['المنتجات والمعدات', 'Products', 'products.html', 'صفحة'],
    ['المشاريع', 'Projects', 'projects.html', 'صفحة'],
    ['المفضلة', 'Favorites', 'favorites.html', 'صفحة'],
    ['حلقات النظرية', 'Theory episodes', 'theory.html', 'صفحة'],
    ['عن المهندس', 'About', 'about.html', 'صفحة']
  ];

  function build() {
    var a = [];
    PAGES.forEach(function (p) { a.push({ t: p[0], e: p[1], d: '', u: p[2], k: p[3] }); });
    (g('CALCULATORS') || []).forEach(function (c) {
      a.push({ t: c.name, e: c.nameEn, d: c.desc, u: c.externalUrl || ('calculator.html?id=' + c.id), k: 'حاسبة' });
    });
    (g('TOOLS') || []).forEach(function (c) {
      if (c.url) a.push({ t: c.name, e: c.nameEn, d: c.desc, u: c.url, k: 'أداة' });
    });
    (g('ENCYCLOPEDIA') || []).forEach(function (cat) {
      a.push({ t: cat.name, e: cat.nameEn, d: cat.desc, u: 'topic.html?cat=' + cat.id, k: 'موسوعة' });
      (cat.topics || []).forEach(function (tp) {
        a.push({ t: tp.title, e: tp.titleEn, d: tp.summary, u: 'topic.html?cat=' + cat.id + '&topic=' + tp.id, k: 'موضوع' });
      });
    });
    (g('CODES') || []).forEach(function (c) { a.push({ t: c.code + ' ' + (c.nameAr || ''), e: c.name, d: c.description, u: 'codes.html', k: 'كود' }); });
    (g('SPECS') || []).forEach(function (c) { a.push({ t: c.name, e: c.nameEn, d: c.description, u: 'specs.html', k: 'مواصفة' }); });
    (g('PRODUCTS') || []).forEach(function (c) { a.push({ t: c.name, e: c.nameEn, d: c.description, u: 'products.html', k: 'منتج' }); });
    (g('CONTENT') || []).forEach(function (c) { a.push({ t: c.title, e: c.title_en, d: c.description, u: 'content.html', k: 'محتوى' }); });
    a.forEach(function (x) { x.n = norm(x.t + ' ' + (x.e || '')); x.nd = norm(x.d); });
    return a;
  }

  function search(q) {
    var toks = norm(q).split(' ').filter(Boolean);
    if (!toks.length) return [];
    var out = [];
    index.forEach(function (x) {
      var s = 0;
      for (var i = 0; i < toks.length; i++) {
        var tk = toks[i];
        if (x.n.indexOf(tk) === 0) s += 6;
        else if (x.n.indexOf(' ' + tk) > -1) s += 5;
        else if (x.n.indexOf(tk) > -1) s += 3;
        else if (x.nd.indexOf(tk) > -1) s += 1;
        else return;
      }
      s += ({ 'حاسبة': 3, 'أداة': 3, 'صفحة': 2, 'موضوع': 1 })[x.k] || 0;
      out.push({ x: x, s: s });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    return out.slice(0, 8).map(function (o) { return o.x; });
  }

  function ensureBox() {
    if (box) return;
    box = document.createElement('div');
    box.id = 'siteSuggest';
    box.setAttribute('role', 'listbox');
    document.body.appendChild(box);
    box.addEventListener('mousedown', function (e) { e.preventDefault(); });
  }
  function place() {
    if (!box || box.style.display === 'none') return;
    var r = input.getBoundingClientRect();
    var vh = (window.visualViewport ? window.visualViewport.height : window.innerHeight);
    box.style.left = r.left + 'px';
    box.style.width = r.width + 'px';
    var top = r.bottom + 6;
    box.style.top = top + 'px';
    box.style.maxHeight = Math.max(140, vh - top - 10) + 'px';
  }
  function hide() { if (box) box.style.display = 'none'; active = -1; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render() {
    ensureBox();
    var q = input.value;
    if (!norm(q)) { hide(); return; }
    if (!index) index = build();
    items = search(q);
    active = -1;
    if (!items.length) {
      box.innerHTML = '<div class="ss-empty">مفيش نتيجة مطابقة. اضغط Enter للبحث في كل الأدوات.</div>';
    } else {
      box.innerHTML = items.map(function (x, i) {
        return '<a class="ss-item" role="option" href="' + esc(x.u) + '" data-i="' + i + '"><span class="ss-main"><b>' + esc(x.t) + '</b>' +
          (x.e ? '<small dir="ltr">' + esc(x.e) + '</small>' : '') + '</span><span class="ss-kind">' + esc(x.k) + '</span></a>';
      }).join('');
    }
    box.style.display = 'block';
    place();
  }
  function mark(n) {
    var els = box.querySelectorAll('.ss-item');
    if (!els.length) return;
    active = (n + els.length) % els.length;
    for (var i = 0; i < els.length; i++) els[i].classList.toggle('on', i === active);
    els[active].scrollIntoView({ block: 'nearest' });
  }

  input.setAttribute('autocomplete', 'off');
  input.setAttribute('aria-autocomplete', 'list');
  input.addEventListener('input', render);
  input.addEventListener('focus', function () { if (norm(input.value)) render(); });
  input.addEventListener('blur', function () { setTimeout(hide, 150); });
  input.addEventListener('keydown', function (e) {
    if (!box || box.style.display === 'none') return;
    if (e.key === 'ArrowDown') { e.preventDefault(); mark(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); mark(active - 1); }
    else if (e.key === 'Escape') { hide(); }
    else if (e.key === 'Enter' && active > -1 && items[active]) { e.preventDefault(); location.href = items[active].u; }
  });
  window.addEventListener('resize', place);
  window.addEventListener('scroll', place, { passive: true });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', place);
})();
