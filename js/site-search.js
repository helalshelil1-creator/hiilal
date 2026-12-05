/* Live search suggestions for the home search box (#globalSearch).
   Reads only data already on the site (calculators, tools, encyclopedia, codes, specs, products, content, pages). */
(function () {
  'use strict';
  var input = document.getElementById('globalSearch') || document.getElementById('toolsSearch') || document.getElementById('calcSearch');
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

  var DIST = [
    ["حاسبة البسبار والـ ATS", "calculators/busbar-ats.html", "تيار البسبار من تيار القاطع، وتيار الـ ATS من حمل لوحة الطوارئ."],
    ["حاسبة الإنارة بطريقة اللومن (Lighting)", "calculators/lighting-lumen-method.html", "عدد الكشافات من اللوكس والمساحة ومعامل الاستفادة والصيانة، جداول لوكس الكود المصري والأوروبي"],
    ["اختيار الباص دَكت (Bus Duct)", "calculators/busduct-selection.html", "قيمة الباص دَكت = قيمة القاطع (Derating = 1)، بين المحول واللوحة الرئيسية MDB وفي الأبراج"],
    ["حاسبة الكابل والقاطع", "calculators/cable-breaker.html", "دخّل بيانات الحمل، والحاسبة هتختار مقاس الكابل والقاطع المناسبين تلقائيًا، وتوريك شكلهم الفعلي."],
    ["حاسبة معاملات التصحيح", "calculators/cable-correction-factors.html", "معاملات تصحيح تحميل الكابل (حرارة، تربة، عمق، تجاور)"],
    ["حاسبة الكابل تري", "calculators/cable-tray.html", "اختار نوع ومقطع كل كابل ونوع التري. القطر الخارجي والوزن بيتجابوا من كتالوج السويدي، والحساب على الكود المصري أولاً، وNEC 392.22 في اللي الكود المصري ساكت عنه. المقاسات بالسنتي."],
    ["حاسبة الدايرة والقاطع والكابل والماسورة", "calculators/circuit-breaker-cable-conduit.html", "تيار الدايرة والقاطع القياسي والكابل ومساحة الماسورة ومقاس اللوحة"],
    ["حاسبة معاملات الطلب (الكود المصري)", "calculators/demand-factors-egypt.html", "معاملات الطلب للإنارة والمآخذ والأجهزة والمحركات والسخانات حسب نوع المبنى"],
    ["حاسبة معامل التنوع IEC 61439-2", "calculators/diversity-factor-iec61439.html", "معامل التنوع للوحات التوزيع حسب جدول 101 في IEC 61439-2"],
    ["حاسبة مقاومة قطب التأريض (BS 7430)", "calculators/earth-resistance-bs7430.html", "مقاومة القضيب أو مجموعة قضبان على خط واحد بمعادلات BS 7430"],
    ["حاسبة مقطع موصل التأريض", "calculators/earthing-conductor-size.html", "أقل مقطع لموصل التأريض بمعادلة الأديابات S ≥ I√t ÷ k"],
    ["مرجع التأريض (صدمة، نظم، جلفانية)", "calculators/earthing-reference.html", "تأثير تيار الصدمة ونظم التأريض والسلسلة الجلفانية ومعالجة التربة"],
    ["حاسبة الحمل بالكود المصري", "calculators/egypt-load-demand.html", "الحمل الكهربي للمبنى من المساحة ونوع المنطقة، مع المصاعد والطلمبات والتكييف المركزي."],
    ["حاسبة تسرب الـ ELCB", "calculators/elcb-leakage.html", "تيار التسرب وحساسية الـ ELCB لحماية الأشخاص أو المعدات"],
    ["اختيار المولد خطوة بخطوة", "calculators/generator-sizing-steps.html", "الحمل الفعال وهبوط جهد البدء والارتفاع والنمو والـPF للحجم النهائي"],
    ["حاسبة حجم المولد", "calculators/generator-sizing.html", "حجم المولد من أحمال البدء والتوسع المستقبلي ومعامل الاستخدام، وأقرب موديل Cummins"],
    ["حاسبة فيوز HRC للمحول", "calculators/hrc-fuse-transformer.html", "فيوز HRC لحماية المحول من القصر على جانب الجهد المتوسط حسب جدول شنايدر"],
    ["حاسبة كابلات الأحمال الكبيرة", "calculators/large-load-cables.html", "عدد المسارات المتوازية والمقطع والترتيب لما التيار يزيد عن كابل واحد"],
    ["حاسبة دوائر الإنارة", "calculators/lighting-circuits.html", "عدد دوائر الإنارة ومسارات اللوحة وكشافات الطوارئ حسب قواعد المحاضرة"],
    ["حاسبة حمل الإنارة", "calculators/lighting-load.html", "حمل الإنارة من المساحة ونوع المبنى (واط/م²)."],
    ["حاسبة الحماية من الصواعق (IEC 62305)", "calculators/lightning-protection-iec62305.html", "كفاءة الحماية ومستوى LPL وشبكة الالتقاط والنازلات والموصلات"],
    ["حاسبة تقييم مخاطر الصواعق", "calculators/lightning-risk-assessment.html", "احتمال الصواعق Nd مقابل المقبول Nc وقرار الحاجة لنظام حماية"],
    ["حاسبة أقصى طول دائرة", "calculators/max-circuit-length.html", "أقصى طول للدائرة بقاطع نوع C حسب مقطع الموصل النحاس وتيار القاطع"],
    ["حاسبة تيار البدء للوحة MCC", "calculators/mcc-starting-current.html", "تيار البدء من تيار الحمل لوحة MCC المركزية للتكييف."],
    ["تغذية الأحمال الميكانيكية", "calculators/mechanical-loads-feed.html", "شفاطات وتكييف ومضخات: طريقة التغذية والتيار والقاطع والكابل"],
    ["حاسبة الموتور", "calculators/motor-sizing.html", "تيار الموتور والقاطع والكابل ومجموعة الموتورات وحماية NEC"],
    ["حاسبة معاملات الطلب (NEC)", "calculators/nec-demand-load.html", "معاملات الطلب من NEC للإنارة السكنية والبريزات ومعدات المطبخ والأحمال المستمرة"],
    ["جدول اللوحة الفرعية الكامل", "calculators/panel-schedule.html", "دوائر الإنارة والبرايز والتكييف والسخانات، القاطع العمومي والكابل والاتزان"],
    ["تقدير أبعاد اللوحات وشافت الكهرباء", "calculators/panels-shaft-sizing.html", "أبعاد لوحات التوزيع التقريبية وعرض التري المبدئي في الشافت وزيادة طول الكابلات"],
    ["حاسبة تحسين معامل القدرة", "calculators/power-factor-correction.html", "القدرة الظاهرية ومعامل القدرة قبل وبعد، وتطلع سعة بنك المكثفات Qc بطريقتين مع تقسيمها خطوات."],
    ["حاسبة حمل مشروع تطوير (الكود السعودي)", "calculators/saudi-development-project-load.html", "الحمل المتزامن الكلي لمشروع تطوير أو مخطط أراضي من CDL المحطات"],
    ["حاسبة الحمل بالكود السعودي", "calculators/saudi-load-estimation.html", "الحمل المتزامن لعدة وحدات بمعاملات الطلب DF ومعامل التزامن CF(N) من دليل SEC."],
    ["حاسبة تيار القصر (IEC 60909 مبسطة)", "calculators/short-circuit-iec60909.html", "تيار القصر الابتدائي ثلاثي الأوجه عند نهاية كابل بعد محول"],
    ["حاسبة قدرة وتيار القصر (طريقة الـ pu)", "calculators/short-circuit-mva-pu.html", "قدرة القصر MVA وتيار القصر kA من MVA الأساس والمعاوقة"],
    ["حاسبة حمل البرايز والأجهزة", "calculators/sockets-appliances-load.html", "جمع أحمال المخارج والأجهزة والخدمات بالعدد."],
    ["حاسبة دوائر البرايز", "calculators/sockets-circuits.html", "عدد دوائر البرايز ومسارات اللوحة وأقل عدد برايز للغرفة"],
    ["حاسبة حمل التكييف السبليت", "calculators/split-ac-load.html", "حمل وحدة التكييف السبليت حسب مساحة الغرفة."],
    ["حاسبة ترتيب أعمدة إنارة الشوارع", "calculators/street-lighting-layout.html", "ترتيب الأعمدة والمسافة بينها حسب عرض الطريق وارتفاع العمود وفيض اللمبة"],
    ["تصميم اللوحة الفرعية وتوزيع الفازات", "calculators/sub-panel-design.html", "عدد الدوائر وحجم اللوحة وتوزيع الأحمال على الفازات الثلاثة"],
    ["حاسبة المحول وقاطعه", "calculators/transformer-sizing.html", "قدرة المحول المطلوبة من أحمال اللوحات ومعامل التنوع، وتيار الثانوي وقاطع المحول."],
    ["حاسبة تحديد قدرة الـ UPS", "calculators/ups-sizing.html", "قدرة الـ UPS من الأحمال وزمن التشغيل والجهد، واختيار نوع الـ RMU"],
    ["حاسبة هبوط الجهد", "calculators/voltage-drop.html", "هبوط الجهد في الكابل بالمقاومة (والمفاعلة اختيارياً) ومقارنته بحد 5% أو 2.5%"],
    ["حاسبة عدم اتزان الجهد", "calculators/voltage-unbalance.html", "عدم اتزان الجهد بين الأوجه ومقطع النيوترال والأرضي"]
  ];

  function build() {
    var a = [];
    PAGES.forEach(function (p) { a.push({ t: p[0], e: p[1], d: '', u: p[2], k: p[3] }); });
    (g('CALCULATORS') || []).forEach(function (c) {
      a.push({ t: c.name, e: c.nameEn, d: c.desc, u: c.externalUrl || ('calculator.html?id=' + c.id), k: 'حاسبة' });
    });
    (function () {
      var have = {};
      a.forEach(function (x) { have[x.u.split('/').pop()] = 1; });
      DIST.forEach(function (d) { if (!have[d[1].split('/').pop()]) a.push({ t: d[0], e: '', d: d[2], u: d[1], k: 'حاسبة' }); });
      a.push({ t: 'النقيب جروب', e: 'Al Naqeeb Group', d: 'شركة مقاولات هندسية، رئيس مجلس إدارتها المهندس هلال شليل', u: 'https://alnaqeeb-group.vercel.app/', k: 'موقع' });
    })();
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

  /* Common alternative spellings / names used in the field (same meaning, no new content) */
  var SYN_GROUPS = [
    ['مضخة', 'طلمبة', 'مضخات', 'طلمبات', 'pump'],
    ['قاطع', 'بريكر', 'breaker'],
    ['محول', 'ترانس', 'transformer'],
    ['مولد', 'جنراتور', 'generator'],
    ['إضاءة', 'إنارة', 'lighting'],
    ['تأريض', 'تأريضات', 'earthing', 'grounding'],
    ['كابل', 'كيبل', 'cable'],
    ['تكييف', 'مكيف', 'hvac']
  ].map(function (g) { return g.map(norm); });
  function variants(tk) {
    var out = [tk];
    SYN_GROUPS.forEach(function (g) {
      if (g.indexOf(tk) > -1) g.forEach(function (w) { if (out.indexOf(w) < 0) out.push(w); });
    });
    return out;
  }

  function search(q) {
    var toks = norm(q).split(' ').filter(Boolean);
    if (!toks.length) return [];
    var out = [];
    index.forEach(function (x) {
      var s = 0;
      for (var i = 0; i < toks.length; i++) {
        var cands = variants(toks[i]), best = 0;
        for (var c = 0; c < cands.length; c++) {
          var tk = cands[c], v = 0;
          if (x.n.indexOf(tk) === 0) v = 6;
          else if (x.n.indexOf(' ' + tk) > -1) v = 5;
          else if (x.n.indexOf(tk) > -1) v = 3;
          else if (x.nd.indexOf(tk) > -1) v = 1;
          if (c > 0 && v) v = Math.max(1, v - 1);
          if (v > best) best = v;
        }
        if (!best) return;
        s += best;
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
