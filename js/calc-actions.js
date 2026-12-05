/* calc-actions.js: save, copy and print a calculation (browser only, no server)
   Adds a small toolbar to calculator pages. Reads what is already on the page; calculates nothing. */
(function () {
  'use strict';
  var KEY = 'hl_saved_calcs_v1', MAX = 50;
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { return []; } }
  function store(a) { try { localStorage.setItem(KEY, JSON.stringify(a.slice(0, MAX))); return true; } catch (e) { return false; } }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var page = location.pathname.replace(/^.*\//, '');
  function title() { var h = $('h1'); return h ? h.textContent.trim().replace(/\s+/g, ' ') : document.title; }
  function fields() { return $$('input, select, textarea').filter(function (e) { return e.type !== 'button' && e.type !== 'submit' && e.type !== 'hidden' && !e.closest('.hl-ca'); }); }
  function keyOf(e, i) { return e.id || e.name || ('#' + i); }
  function labelOf(e) {
    var l = e.id && $('label[for="' + e.id + '"]');
    if (!l) { var f = e.closest('.field'); l = f && $('label', f); }
    return l ? l.textContent.replace(/\s+/g, ' ').split(' — ')[0].replace(/[\s—:]+$/, '').trim() : (e.id || e.name || '');
  }
  function snapshot() {
    var inputs = {}, lines = [];
    fields().forEach(function (e, i) {
      var v = e.type === 'checkbox' || e.type === 'radio' ? (e.checked ? '1' : '0') : e.value;
      inputs[keyOf(e, i)] = v;
    });
    $$('.stat').forEach(function (s) {
      var k = $('.k', s), v = $('.v', s);
      if (k && v) lines.push(k.textContent.trim() + ': ' + v.textContent.replace(/\s+/g, ' ').trim());
    });
    $$('.status-bar').forEach(function (s) { lines.push(s.textContent.replace(/\s+/g, ' ').trim()); });
    return { inputs: inputs, lines: lines };
  }
  function inputLines() {
    var out = [];
    fields().forEach(function (e) {
      var v = e.type === 'checkbox' || e.type === 'radio' ? (e.checked ? 'نعم' : 'لا') : (e.tagName === 'SELECT' ? (e.options[e.selectedIndex] || {}).text : e.value);
      if (v === undefined || v === '') return;
      out.push(labelOf(e) + ': ' + String(v).trim());
    });
    return out;
  }
  function restore(rec) {
    fields().forEach(function (e, i) {
      var k = keyOf(e, i); if (!(k in rec.inputs)) return;
      if (e.type === 'checkbox' || e.type === 'radio') e.checked = rec.inputs[k] === '1'; else e.value = rec.inputs[k];
      e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }
  function toast(msg) {
    var t = $('.hl-ca-toast') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'hl-ca hl-ca-toast', role: 'status' }));
    t.textContent = msg; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }
  function save() {
    var s = snapshot(), a = load();
    a.unshift({ id: Date.now().toString(36), page: page, url: location.pathname, title: title(), ts: Date.now(), inputs: s.inputs, lines: s.lines, inLines: inputLines() });
    toast(store(a) ? 'تم حفظ الحساب على جهازك' : 'تعذر الحفظ، مساحة المتصفح ممتلئة');
    badge();
  }
  function text() {
    var s = snapshot(), r = [title(), ''];
    r.push('المدخلات:'); inputLines().forEach(function (l) { r.push('- ' + l); });
    if (s.lines.length) { r.push(''); r.push('النتائج:'); s.lines.forEach(function (l) { r.push('- ' + l); }); }
    r.push(''); r.push(location.href); return r.join('\n');
  }
  function copy() {
    var t = text();
    function fb() { var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('تم نسخ المدخلات والنتائج'); } catch (e) { toast('تعذر النسخ'); } ta.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { toast('تم نسخ المدخلات والنتائج'); }, fb); else fb();
  }
  var IC = {
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    print: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    img: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>'; }
  function toImage() {
    var s = snapshot(), rows = [], P = 36, LH = 38, SC = 3, MAXW = 760, MINW = 420;
    var ff = '"Noto Naskh Arabic","Amiri","Lora",serif';
    function clean(t) { return '\u200F' + t.replace(/\s*\(([^()]*)\)/g, ' \u2013 $1'); }
    inputLines().forEach(function (l) { rows.push(['i', clean(l)]); });
    s.lines.forEach(function (l) { rows.push(['r', clean(l)]); });
    var ttl = title();
    var m = document.createElement('canvas').getContext('2d'), mw = 0;
    function fnt(r) { return r === 'h' ? '800 30px ' + ff : r === 'r' ? '700 20px ' + ff : '500 20px ' + ff; }
    var wrapped = [];
    rows.forEach(function (r) {
      m.font = fnt(r[0]);
      var words = r[1].replace('\u200F', '').split(' '), cur = '';
      words.forEach(function (w) {
        var t = cur ? cur + ' ' + w : w;
        if (cur && m.measureText(t).width > MAXW - P * 2) { wrapped.push([r[0], '\u200F' + cur]); cur = w; } else cur = t;
      });
      if (cur) wrapped.push([r[0], '\u200F' + cur]);
    });
    rows = wrapped;
    m.font = fnt('h'); mw = m.measureText(ttl).width;
    rows.forEach(function (r) { m.font = fnt(r[0]); mw = Math.max(mw, m.measureText(r[1]).width); });
    var W = Math.max(MINW, Math.min(MAXW, Math.ceil(mw) + P * 2));
    var H = P + 20 + 54 + (rows.length + 2) * LH + 70;
    var c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = W * SC; c.height = H * SC; x.scale(SC, SC);
    x.fillStyle = '#0b1626'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#22d3ee'; x.fillRect(0, 0, W, 6);
    x.direction = 'rtl'; x.textAlign = 'right'; x.textBaseline = 'middle';
    var y = P + 20;
    x.fillStyle = '#ffffff'; x.font = fnt('h'); x.fillText(ttl, W - P, y, W - P * 2); y += 54;
    var sec = '';
    rows.forEach(function (r) {
      if (r[0] !== sec) { sec = r[0]; x.fillStyle = '#22d3ee'; x.font = '800 22px ' + ff; x.fillText(sec === 'i' ? 'المدخلات' : 'النتائج', W - P, y); y += LH; }
      x.fillStyle = r[0] === 'r' ? '#ffffff' : '#cbd5e1'; x.font = fnt(r[0]);
      x.fillText(r[1], W - P, y, W - P * 2); y += LH;
    });
    x.fillStyle = '#64748b'; x.font = '500 16px ' + ff; x.textAlign = 'left'; x.direction = 'ltr';
    x.fillText('hiilal.vercel.app', P, H - 30);
    c.toBlob(function (b) {
      if (!b) { toast('تعذر إنشاء الصورة'); return; }
      var a = document.createElement('a'); a.href = URL.createObjectURL(b);
      a.download = (location.pathname.split('/').pop().replace('.html', '') || 'calc') + '.png';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      toast('تم حفظ الصورة');
    }, 'image/png');
  }
  var bar, panel;
  function badge() { var b = $('.hl-ca-n'); if (b) { var n = load().length; b.textContent = n; b.style.display = n ? '' : 'none'; } }
  function openPanel() {
    var a = load();
    panel.innerHTML = '<div class="hl-ca-box" role="dialog" aria-modal="true" aria-label="الحسابات المحفوظة"><div class="hl-ca-h"><b>الحسابات المحفوظة</b><button type="button" data-x aria-label="إغلاق">×</button></div>' +
      (a.length ? a.map(function (r) {
        return '<div class="hl-ca-i"><div class="hl-ca-t">' + esc(r.title) + '</div><div class="hl-ca-d">' + new Date(r.ts).toLocaleString('ar-EG') + '</div>' +
          (r.lines && r.lines.length ? '<div class="hl-ca-s">' + esc(r.lines.slice(0, 3).join(' | ')) + '</div>' : '') +
          '<div class="hl-ca-b"><button type="button" data-open="' + r.id + '">فتح</button><button type="button" data-del="' + r.id + '">حذف</button></div></div>';
      }).join('') : '<p class="hl-ca-e">لا توجد حسابات محفوظة بعد. اضغط حفظ بعد ما تدخل القيم.</p>') + '</div>';
    panel.classList.add('on');
  }
  function closePanel() { panel.classList.remove('on'); }
  function init() {
    var st = document.createElement('style');
    st.textContent = '.hl-ca{font-family:inherit}.hl-ca-bar{position:fixed;inset-inline:0;bottom:0;z-index:900;display:flex;justify-content:center;gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:rgba(8,15,28,.92);backdrop-filter:blur(8px);border-top:1px solid rgba(103,232,249,.25)}' +
      '.hl-ca-bar button,.hl-ca-box button{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 11px;white-space:nowrap;border-radius:10px;border:1px solid rgba(103,232,249,.4);background:rgba(103,232,249,.1);color:#67e8f9;font:inherit;font-size:13px;font-weight:700;cursor:pointer;position:relative}' +
      '.hl-ca-bar button:hover,.hl-ca-box button:hover{background:rgba(103,232,249,.2)}.hl-ca-n{min-width:18px;height:18px;border-radius:9px;background:#22d3ee;color:#041626;font-size:11px;line-height:18px;text-align:center;padding:0 4px}' +
      '.hl-ca-p{position:fixed;inset:0;z-index:1000;display:none;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.55)}.hl-ca-p.on{display:flex}' +
      '.hl-ca-box{width:100%;max-width:560px;max-height:80vh;overflow:auto;background:#0b1626;color:#e2e8f0;border-radius:16px 16px 0 0;padding:14px;border:1px solid rgba(103,232,249,.25)}' +
      '.hl-ca-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:15px}.hl-ca-h button{min-height:40px;padding:0 14px;font-size:20px}' +
      '.hl-ca-i{padding:10px 0;border-top:1px solid rgba(148,163,184,.2)}.hl-ca-t{font-weight:800;font-size:14px}.hl-ca-d{font-size:11.5px;color:#94a3b8;margin:2px 0}.hl-ca-s{font-size:12.5px;color:#cbd5e1;line-height:1.7;margin:4px 0}' +
      '.hl-ca-b{display:flex;gap:8px;margin-top:6px}.hl-ca-e{color:#94a3b8;font-size:13px;line-height:1.8}' +
      '.hl-ca-toast{position:fixed;inset-inline:0;top:14px;margin:auto;width:max-content;max-width:90%;z-index:1100;background:#22d3ee;color:#041626;font-weight:800;font-size:13px;padding:10px 16px;border-radius:10px;opacity:0;pointer-events:none;transition:opacity .2s}.hl-ca-toast.on{opacity:1}' +
      '@media(max-width:480px){.hl-ca-bar{gap:5px;padding-inline:6px}.hl-ca-bar button{padding:0 8px;font-size:12px;gap:4px}.hl-ca-bar svg{width:16px;height:16px}}body{padding-bottom:84px!important}@media print{.hl-ca{display:none!important}body{padding-bottom:0!important}}';
    document.head.appendChild(st);
    bar = document.createElement('div'); bar.className = 'hl-ca hl-ca-bar'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'أدوات الحساب');
    bar.innerHTML = '<button type="button" data-a="save">' + ic('save') + 'حفظ</button><button type="button" data-a="copy">' + ic('copy') + 'نسخ</button><button type="button" data-a="print">' + ic('print') + 'PDF</button><button type="button" data-a="img">' + ic('img') + 'صورة</button><button type="button" data-a="list">' + ic('list') + 'المحفوظة <span class="hl-ca-n"></span></button>';
    document.body.appendChild(bar);
    panel = document.createElement('div'); panel.className = 'hl-ca hl-ca-p'; document.body.appendChild(panel);
    bar.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; var a = b.getAttribute('data-a'); if (a === 'save') save(); else if (a === 'copy') copy(); else if (a === 'print') window.print(); else if (a === 'img') toImage(); else openPanel(); });
    panel.addEventListener('click', function (e) {
      if (e.target === panel || e.target.closest('[data-x]')) return closePanel();
      var d = e.target.closest('[data-del]'), o = e.target.closest('[data-open]');
      if (d) { store(load().filter(function (r) { return r.id !== d.getAttribute('data-del'); })); badge(); openPanel(); }
      if (o) { var r = load().filter(function (x) { return x.id === o.getAttribute('data-open'); })[0]; if (!r) return;
        if (r.page === page) { restore(r); closePanel(); toast('تم استرجاع القيم'); } else location.href = r.url + '#restore=' + r.id; }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePanel(); });
    badge();
    var m = /#restore=([\w]+)/.exec(location.hash);
    if (m) { var rec = load().filter(function (x) { return x.id === m[1]; })[0]; if (rec && rec.page === page) setTimeout(function () { restore(rec); toast('تم استرجاع القيم'); history.replaceState(null, '', location.pathname + location.search); }, 300); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
