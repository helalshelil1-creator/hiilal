/* ========================================
   DATA - كل بيانات الموقع
   الإصدار: 2.0 — مع حاسبات وموسوعة موسّعة
======================================== */

/* ========================================
   1. التصنيفات
======================================== */
const CATEGORIES = [
    { id: "design",        name: "التصميم",            icon: "target",         desc: "أدوات وحاسبات التصميم الكهربائي" },
    { id: "site",          name: "التنفيذ",            icon: "hard-hat",       desc: "أدوات مهندس الموقع والتنفيذ" },
    { id: "technical",     name: "المكتب الفني",       icon: "clipboard-list", desc: "المستندات والشوب دروينج" },
    { id: "takeoff",       name: "الحصر",              icon: "bar-chart",      desc: "حصر الكميات وإعداد BOQ" },
    { id: "construction",   name: "الإنشاءات",          icon: "building",       desc: "كميات الخرسانة والحديد والتكلفة من تصميم المهندس" },
    { id: "mep",           name: "MEP",                icon: "wrench",         desc: "الميكانيكا والكهرباء والسباكة" },
    { id: "fire-alarm",    name: "إنذار الحريق",       icon: "alert-triangle", desc: "أنظمة إنذار الحريق" },
    { id: "fire-fighting", name: "مكافحة الحريق",      icon: "flame",          desc: "أنظمة مكافحة الحريق" },
    { id: "elv",           name: "التيار الخفيف",      icon: "radio",          desc: "CCTV, Data, Access, BMS" },
    { id: "bim",           name: "BIM / Revit",        icon: "box",            desc: "نمذجة معلومات البناء" },
    { id: "testing",       name: "الاختبار والتشغيل",  icon: "activity",       desc: "اختبار وتشغيل الأنظمة" },
    { id: "maintenance",   name: "الصيانة",            icon: "settings",       desc: "الصيانة الدورية" },
    { id: "library",       name: "المكتبة",            icon: "library",        desc: "الأكواد والمواصفات والمراجع" }
];

/* ========================================
   2. الأدوات
======================================== */
const TOOLS = [
    { id: "cable-breaker", name: "حاسبة الكابل والقاطع", nameEn: "Cable & Breaker Calculator", category: "design", icon: "plug", desc: "اختيار مقطع الكابل والقاطع المناسب تلقائيًا حسب IEC 60364.", url: "calculators/cable-breaker.html", badge: "NEW" },
    { id: "unit-converter", name: "محول الوحدات", nameEn: "Unit Converter", category: "design", icon: "refresh", desc: "محول شامل للوحدات الهندسية — الطول، القدرة، الضغط، الحرارة.", url: "tools/unit-converter.html", badge: "NEW" },
    { id: "ip-rating", name: "دليل أكواد IP", nameEn: "IP Rating Guide", category: "design", icon: "shield-check", desc: "دليل شامل لأكواد الحماية IP ضد الغبار والماء.", url: "tools/ip-rating.html", badge: "NEW" },
    { id: "site-inspection", name: "Checklist فحص الموقع", nameEn: "Site Inspection Checklist", category: "site", icon: "clipboard-list", desc: "قائمة فحص شاملة لزيارة الموقع — الكهرباء، MEP، السلامة.", url: "tools/checklists.html#site", badge: "NEW" },
    { id: "testing-checklist", name: "Checklist الاختبار", nameEn: "Testing & Commissioning", category: "testing", icon: "check", desc: "قائمة فحص الاختبار والتشغيل — Megger، Continuity، Earth Loop.", url: "tools/checklists.html#testing", badge: "NEW" },
    { id: "safety-checklist", name: "Checklist السلامة", nameEn: "Safety Checklist", category: "site", icon: "shield-check", desc: "قائمة فحص السلامة اليومية — PPE، Toolbox Talk، مخاطر الموقع.", url: "tools/checklists.html#safety", badge: "NEW" },
    { id: "cable-schedule", name: "جدول الكابلات", nameEn: "Cable Schedule Template", category: "technical", icon: "file-text", desc: "نموذج جدول كابلات جاهز للتعبئة مع حفظ تلقائي وطباعة.", url: "tools/schedules.html#cable", badge: "NEW" },
    { id: "panel-schedule", name: "جدول اللوحة", nameEn: "Panel Schedule", category: "technical", icon: "grid", desc: "نموذج جدول لوحة توزيع — الأبواب، الدوائر، الأحمال.", url: "tools/schedules.html#panel", badge: "NEW" },
    { id: "load-schedule", name: "جدول الأحمال", nameEn: "Load Schedule", category: "technical", icon: "bar-chart", desc: "نموذج جدول أحمال مع حساب تلقائي للحمل التصميمي.", url: "tools/schedules.html#load", badge: "NEW" },
    { id: "boq-template", name: "جدول الكميات BOQ", nameEn: "Bill of Quantities", category: "takeoff", icon: "calculator", desc: "نموذج BOQ جاهز — البند، الوحدة، الكمية، السعر.", url: "tools/schedules.html#boq", badge: "NEW" },
    { id: "rfi-template", name: "طلب استفسار فني RFI", nameEn: "Request for Information", category: "technical", icon: "info", desc: "نموذج RFI جاهز للإرسال للاستشاري.", url: "tools/documents.html#rfi", badge: "NEW" },
    { id: "submittal", name: "اعتماد المواد", nameEn: "Material Submittal", category: "technical", icon: "package", desc: "نموذج تقديم المواد للاعتماد من الاستشاري.", url: "tools/documents.html#submittal", badge: "NEW" },
    { id: "variation", name: "أمر التغيير", nameEn: "Variation Order", category: "technical", icon: "edit", desc: "نموذج أمر التغيير للأعمال الإضافية مع التسعير.", url: "tools/documents.html#variation", badge: "NEW" },
    {
        id: "fire-pump",
        name: "حاسبة طرمب الحريق",
        nameEn: "Fire Pump Calculator",
        category: "fire-fighting",
        icon: "flame",
        desc: "تقدير تدفق وضغط طرمب الحريق وقدرة الموتور — طريقة الكثافة والمساحة المبسطة حسب NFPA 13/20.",
        url: "tools/fire-pump.html",
        badge: "NEW"
    },
    {
        id: "fire-alarm",
        name: "حاسبة كواشف الحريق",
        nameEn: "Fire Detector Layout Calculator",
        category: "fire-alarm",
        icon: "alert-triangle",
        desc: "عدد وتوزيع كواشف الدخان والحرارة على المساحة وارتفاع السقف — حسب NFPA 72 مع رسم توضيحي للشبكة.",
        url: "tools/fire-alarm.html",
        badge: "NEW"
    },
    {
        id: "duct-sizing",
        name: "حاسبة مقاس الدكت",
        nameEn: "Duct Sizing Calculator",
        category: "mep",
        icon: "wrench",
        desc: "قطر الدكت الدائري والمقاسات المستطيلة المكافئة من التدفق — طريقة السرعة أو الاحتكاك المتساوي (ASHRAE).",
        url: "tools/duct-sizing.html",
        badge: "NEW"
    },
    {
        id: "plumbing",
        name: "حاسبة مواسير التغذية",
        nameEn: "Pipe Sizing by Fixture Units",
        category: "mep",
        icon: "wrench",
        desc: "قطر ماسورة التغذية من وحدات الأجهزة الصحية WSFU عبر منحنى هنتر — مع السرعة الفعلية في الماسورة.",
        url: "tools/plumbing.html",
        badge: "NEW"
    },
    {
        id: "bim-lod",
        name: "دليل مستويات LOD",
        nameEn: "BIM LOD Guide",
        category: "bim",
        icon: "box",
        desc: "مستويات تطوير النموذج 100–500: التعريف والاستخدام والمخرجات وأمثلة MEP لكل مستوى + قاموس مصطلحات BIM.",
        url: "tools/bim-lod.html",
        badge: "NEW"
    },
    {
        id: "cad-symbols",
        name: "مكتبة رموز الرسم الكهربائي",
        nameEn: "CAD Electrical Symbols",
        category: "technical",
        icon: "edit",
        desc: "رموز IEC الشائعة في اللوحات الكهربائية مع بحث سريع واقتراح أسماء الطبقات (E-LITE / E-POWR / E-FIRE).",
        url: "tools/cad-symbols.html",
        badge: "NEW"
    }
];

/* ========================================
   3. الحاسبات (موسّعة — 15 حاسبة)
======================================== */
const CALCULATORS = [
    {
        id: "cable-breaker-calc",
        name: "حاسبة الكابل والقاطع",
        nameEn: "Cable & Breaker Calculator",
        category: "design",
        icon: "plug",
        desc: "اختيار مقطع الكابل والقاطع المناسب تلقائيًا",
        externalUrl: "calculators/cable-breaker.html"
    },
    {
        id: "load-current",
        name: "حساب تيار الحمل",
        nameEn: "Load Current Calculator",
        category: "design",
        icon: "zap",
        desc: "حساب تيار الحمل من القدرة والجهد ومعامل القدرة.",
        inputs: [
            { id: "power", label: "القدرة", unit: "kW", type: "number", required: true, min: 0.001 },
            { id: "voltage", label: "الجهد", unit: "V", type: "number", required: true, min: 1, default: 380 },
            { id: "phase", label: "النظام", type: "select", options: [{ value: "3", label: "3 فاز" }, { value: "1", label: "1 فاز" }] },
            { id: "pf", label: "معامل القدرة", type: "number", required: true, min: 0.1, max: 1, step: 0.01, default: 0.85 }
        ],
        calculate(v) {
            const P = Number(v.power) * 1000;
            const V = Number(v.voltage);
            const PF = Number(v.pf);
            const is3Ph = v.phase === "3";
            if (P <= 0 || V <= 0 || PF <= 0 || PF > 1) return { error: "تحقق من المدخلات" };
            const sqrt3 = Math.sqrt(3);
            const I = is3Ph ? P / (sqrt3 * V * PF) : P / (V * PF);
            return {
                results: [
                    { label: "تيار الحمل I", value: I.toFixed(2), unit: "A" },
                    { label: "القدرة الظاهرة S", value: (P / PF / 1000).toFixed(2), unit: "kVA" }
                ],
                formula: is3Ph ? "I = P / (√3 × V × PF)" : "I = P / (V × PF)",
                steps: [`P = ${P} W`, `V = ${V} V, PF = ${PF}`, `I = ${I.toFixed(2)} A`],
                notes: [],
                references: ["IEC 60364-5-52"]
            };
        }
    },
    {
        id: "voltage-drop",
        name: "هبوط الجهد",
        nameEn: "Voltage Drop Calculator",
        category: "design",
        icon: "trending-down",
        desc: "حساب الهبوط في الجهد على طول الكابل.",
        inputs: [
            { id: "current", label: "التيار", unit: "A", type: "number", required: true, min: 0.01 },
            { id: "length", label: "الطول", unit: "m", type: "number", required: true, min: 0.1 },
            { id: "mvAm", label: "mV/A/m (قيمة جدول الدائرة الكاملة)", unit: "mV/A/m", type: "number", required: true, min: 0.001 },
            { id: "voltage", label: "الجهد", unit: "V", type: "number", required: true, min: 1, default: 380 },
            { id: "phase", label: "النظام", type: "select", options: [{ value: "3", label: "3 فاز" }, { value: "1", label: "1 فاز" }] },
            { id: "maxDrop", label: "أقصى هبوط مسموح", unit: "%", type: "number", default: 5, min: 0.5, max: 20 }
        ],
        calculate(v) {
            const I = Number(v.current);
            const L = Number(v.length);
            const mvAm = Number(v.mvAm);
            const V = Number(v.voltage);
            const is3Ph = v.phase === "3";
            const maxDrop = Number(v.maxDrop) || 5;
            if (I <= 0 || L <= 0 || mvAm <= 0 || V <= 0) return { error: "تحقق من القيم" };
            const Vd = (mvAm * I * L) / 1000;
            const formula = "ΔV = (mV/A/m × I × L) / 1000";
            const percent = (Vd / V) * 100;
            const pass = percent <= maxDrop;
            return {
                results: [
                    { label: "الهبوط ΔV", value: Vd.toFixed(2), unit: "V" },
                    { label: "النسبة", value: percent.toFixed(2), unit: "%" },
                    { label: "الحالة", value: pass ? "مقبول ✓" : "مرفوض ✗", unit: "" }
                ],
                formula: formula,
                steps: [`ΔV = ${Vd.toFixed(2)} V`, `${percent.toFixed(2)}% من ${V}V`],
                notes: ["استخدم قيمة mV/A/m الخاصة بالنظام من جدول الكابل (BS 7671 Appendix 4): عمود أحادي الطور للدائرة ذات موصلين، وعمود ثلاثي الأطوار للدائرة الثلاثية. القيمة المجدولة تشمل بالفعل عامل √3 أو 2، فلا يُضرب فيهما مرة ثانية.", pass ? "الهبوط داخل الحد المسموح." : "الهبوط يتجاوز الحد — قلل الطول أو زوّد المقطع."],
                references: ["IEC 60364-5-52", "BS 7671"]
            };
        }
    },
    {
        id: "pf-correction",
        name: "تحسين معامل القدرة",
        nameEn: "Power Factor Correction",
        category: "design",
        icon: "battery",
        desc: "حساب سعة المكثفات المطلوبة.",
        inputs: [
            { id: "p", label: "القدرة الفعالة", unit: "kW", type: "number", required: true, min: 0.001 },
            { id: "pf1", label: "PF الحالي", type: "number", required: true, min: 0.1, max: 1, step: 0.01 },
            { id: "pf2", label: "PF المستهدف", type: "number", required: true, min: 0.1, max: 1, step: 0.01, default: 0.95 }
        ],
        calculate(v) {
            const P = Number(v.p) * 1000;
            const pf1 = Number(v.pf1);
            const pf2 = Number(v.pf2);
            if (P <= 0 || pf1 <= 0 || pf1 > 1 || pf2 <= 0 || pf2 > 1) return { error: "تحقق" };
            if (pf2 <= pf1) return { error: "PF المستهدف > الحالي" };
            const phi1 = Math.acos(pf1);
            const phi2 = Math.acos(pf2);
            const Qc = P * (Math.tan(phi1) - Math.tan(phi2));
            return {
                results: [
                    { label: "Qc", value: (Qc / 1000).toFixed(2), unit: "kVAR" },
                    { label: "φ1", value: (phi1 * 180 / Math.PI).toFixed(2), unit: "°" },
                    { label: "φ2", value: (phi2 * 180 / Math.PI).toFixed(2), unit: "°" }
                ],
                formula: "Qc = P × (tan φ1 − tan φ2)",
                steps: [`Qc = ${(Qc / 1000).toFixed(2)} kVAR`],
                notes: ["اختر أقرب قيمة قياسية من كتالوج المصنّع."],
                references: ["IEC 60831", "IEEE 1036"]
            };
        }
    },
    {
        id: "motor-current",
        name: "تيار الموتور",
        nameEn: "Motor Current Calculator",
        category: "design",
        icon: "settings",
        desc: "حساب تيار الحمل الكامل للموتور.",
        inputs: [
            { id: "kw", label: "القدرة", unit: "kW", type: "number", required: true, min: 0.01 },
            { id: "voltage", label: "الجهد", unit: "V", type: "number", required: true, min: 1, default: 380 },
            { id: "pf", label: "PF", type: "number", required: true, min: 0.1, max: 1, default: 0.85, step: 0.01 },
            { id: "eff", label: "الكفاءة", unit: "%", type: "number", required: true, min: 1, max: 100, default: 90 }
        ],
        calculate(v) {
            const P = Number(v.kw) * 1000;
            const V = Number(v.voltage);
            const PF = Number(v.pf);
            const eff = Number(v.eff) / 100;
            if (P <= 0 || V <= 0 || PF <= 0 || PF > 1 || eff <= 0 || eff > 1) return { error: "تحقق" };
            const I = P / (Math.sqrt(3) * V * PF * eff);
            return {
                results: [
                    { label: "FLC", value: I.toFixed(2), unit: "A" },
                    { label: "تيار البدء (تقديري)", value: (I * 6).toFixed(1), unit: "A" },
                    { label: "القاطع المقترح", value: Math.ceil(I * 1.25), unit: "A" }
                ],
                formula: "I = P / (√3 × V × PF × η)",
                steps: [`I = ${I.toFixed(2)} A`],
                notes: ["تيار البدء عادة 6-8 أضعاف FLC.", "القاطع = 1.25 × FLC"],
                references: ["IEC 60034-1"]
            };
        }
    },
    {
        id: "lighting-design",
        name: "تصميم الإضاءة",
        nameEn: "Lighting Design",
        category: "design",
        icon: "lightbulb",
        desc: "حساب عدد وحدات الإضاءة بطريقة اللومن.",
        inputs: [
            { id: "lux", label: "الإضاءة E", unit: "lux", type: "number", required: true, min: 1, default: 500 },
            { id: "area", label: "المساحة", unit: "m²", type: "number", required: true, min: 0.1 },
            { id: "lumens", label: "Φ الوحدة", unit: "lm", type: "number", required: true, min: 1, default: 3500 },
            { id: "uf", label: "UF", type: "number", default: 0.7, min: 0.1, max: 1, step: 0.01 },
            { id: "mf", label: "MF", type: "number", default: 0.8, min: 0.1, max: 1, step: 0.01 }
        ],
        calculate(v) {
            const E = Number(v.lux);
            const A = Number(v.area);
            const Phi = Number(v.lumens);
            const UF = Number(v.uf);
            const MF = Number(v.mf);
            if (E <= 0 || A <= 0 || Phi <= 0 || UF <= 0 || MF <= 0) return { error: "كل القيم موجبة" };
            const N = (E * A) / (Phi * UF * MF);
            return {
                results: [
                    { label: "عدد الوحدات", value: N.toFixed(2), unit: "وحدة" },
                    { label: "تقريب لأعلى", value: Math.ceil(N), unit: "وحدة" }
                ],
                formula: "N = (E × A) / (Φ × UF × MF)",
                steps: [`N = ${N.toFixed(2)}`, `تقريب = ${Math.ceil(N)} وحدة`],
                notes: ["التوزيع الفعلي يحتاج برنامج مثل DIALux."],
                references: ["EN 12464-1", "IES"]
            };
        }
    },
    {
        id: "earthing-resistance",
        name: "حساب التأريض",
        nameEn: "Earthing Resistance",
        category: "design",
        icon: "anchor",
        desc: "حساب مقاومة قضيب التأريض.",
        inputs: [
            { id: "rho", label: "مقاومة التربة ρ", unit: "Ω·m", type: "number", required: true, min: 0.1, default: 100 },
            { id: "length", label: "طول القضيب L", unit: "m", type: "number", required: true, min: 0.1, default: 3 },
            { id: "diameter", label: "قطر القضيب d", unit: "mm", type: "number", required: true, min: 1, default: 16 }
        ],
        calculate(v) {
            const rho = Number(v.rho);
            const L = Number(v.length);
            const d = Number(v.diameter) / 1000;
            if (rho <= 0 || L <= 0 || d <= 0) return { error: "تحقق" };
            const R = (rho / (2 * Math.PI * L)) * (Math.log(8 * L / d) - 1);
            return {
                results: [
                    { label: "مقاومة القضيب الواحد", value: R.toFixed(2), unit: "Ω" }
                ],
                formula: "R = (ρ / 2πL) × [ln(8L/d) − 1]",
                steps: [`R = ${R.toFixed(2)} Ω`],
                notes: ["لعدة أقطاب: R_total = R × (1 + K) / n"],
                references: ["IEEE 80", "BS 7430"]
            };
        }
    },
    {
        id: "battery-bank",
        name: "حساب بنك البطاريات",
        nameEn: "Battery Bank Calculator",
        category: "design",
        icon: "battery",
        desc: "حساب سعة البطاريات المطلوبة لـ UPS أو Solar.",
        inputs: [
            { id: "load", label: "الحمل", unit: "kW", type: "number", required: true, min: 0.01 },
            { id: "voltage", label: "جهد النظام", unit: "V", type: "number", required: true, min: 12, default: 48 },
            { id: "backup", label: "مدة الاحتياط", unit: "hours", type: "number", required: true, min: 0.1, default: 2 },
            { id: "efficiency", label: "كفاءة النظام", unit: "%", type: "number", default: 90, min: 50, max: 100 },
            { id: "dod", label: "عمق التفريغ DoD", unit: "%", type: "number", default: 80, min: 30, max: 100 }
        ],
        calculate(v) {
            const P = Number(v.load) * 1000;
            const V = Number(v.voltage);
            const t = Number(v.backup);
            const eff = Number(v.efficiency) / 100;
            const dod = Number(v.dod) / 100;
            if (P <= 0 || V <= 0 || t <= 0) return { error: "تحقق" };
            const Wh = P * t;
            const Ah = Wh / (V * eff * dod);
            return {
                results: [
                    { label: "الطاقة المطلوبة", value: (Wh / 1000).toFixed(2), unit: "kWh" },
                    { label: "السعة المطلوبة", value: Ah.toFixed(1), unit: "Ah" },
                    { label: "عدد بطاريات 100Ah", value: Math.ceil(Ah / 100), unit: "بطارية" }
                ],
                formula: "Ah = (P × t) / (V × η × DoD)",
                steps: [`Energy = ${(Wh/1000).toFixed(2)} kWh`, `Capacity = ${Ah.toFixed(1)} Ah`],
                references: ["IEEE 1188", "IEC 60896"]
            };
        }
    },
    {
        id: "ups-sizing",
        name: "حساب قدرة UPS",
        nameEn: "UPS Sizing",
        category: "design",
        icon: "battery",
        desc: "اختيار UPS المناسب للأحمال.",
        inputs: [
            { id: "totalLoad", label: "الحمل الإجمالي", unit: "kW", type: "number", required: true, min: 0.01 },
            { id: "pf", label: "معامل القدرة", type: "number", default: 0.9, min: 0.1, max: 1, step: 0.01 },
            { id: "future", label: "هامش مستقبلي", unit: "%", type: "number", default: 25, min: 0, max: 50 }
        ],
        calculate(v) {
            const P = Number(v.totalLoad);
            const pf = Number(v.pf);
            const future = Number(v.future) / 100;
            if (P <= 0 || pf <= 0) return { error: "تحقق" };
            const S = P / pf;
            const S_future = S * (1 + future);
            return {
                results: [
                    { label: "القدرة الظاهرة", value: S.toFixed(2), unit: "kVA" },
                    { label: "مع هامش", value: S_future.toFixed(2), unit: "kVA" },
                    { label: "UPS المقترح", value: Math.ceil(S_future / 10) * 10, unit: "kVA" }
                ],
                formula: "S = P / PF × (1 + Future)",
                steps: [`S = ${S_future.toFixed(2)} kVA`],
                notes: ["اختر UPS بقدرة أقرب قيمة قياسية أعلى."],
                references: ["IEC 62040"]
            };
        }
    },
    {
        id: "concrete-volume",
        name: "حساب حجم الخرسانة",
        nameEn: "Concrete Volume",
        category: "takeoff",
        icon: "building",
        desc: "حساب حجم الخرسانة للأساسات والكمرات.",
        inputs: [
            { id: "length", label: "الطول", unit: "m", type: "number", required: true, min: 0.01 },
            { id: "width", label: "العرض", unit: "m", type: "number", required: true, min: 0.01 },
            { id: "depth", label: "الارتفاع", unit: "m", type: "number", required: true, min: 0.01 },
            { id: "count", label: "العدد", type: "number", default: 1, min: 1 },
            { id: "cem", label: "أسمنت لكل م³ خرسانة (من تصميم الخلطة)", unit: "kg/m³", type: "number", default: 350, min: 50, help: "350 قيمة تقديرية شائعة. غيّرها لرقم تصميم الخلطة عندك." },
            { id: "sand", label: "رمل لكل م³ خرسانة", unit: "m³", type: "number", default: 0.4, min: 0, step: 0.01 },
            { id: "agg", label: "زلط لكل م³ خرسانة", unit: "m³", type: "number", default: 0.8, min: 0, step: 0.01 }
        ],
        calculate(v) {
            const L = Number(v.length);
            const W = Number(v.width);
            const D = Number(v.depth);
            const N = Number(v.count);
            const cem = Number(v.cem), sand = Number(v.sand), agg = Number(v.agg);
            if (L <= 0 || W <= 0 || D <= 0) return { error: "تحقق" };
            if (!(cem > 0) || !(sand >= 0) || !(agg >= 0)) return { error: "تحقق من كميات المواد لكل م³" };
            const V = L * W * D * N;
            return {
                results: [
                    { label: "حجم الخرسانة", value: V.toFixed(2), unit: "m³" },
                    { label: `الأسمنت (${cem} kg/m³)`, value: (V * cem).toFixed(0), unit: "kg" },
                    { label: "الرمل", value: (V * sand).toFixed(2), unit: "m³" },
                    { label: "السن", value: (V * agg).toFixed(2), unit: "m³" }
                ],
                formula: "V = L × W × D × N",
                steps: [`V = ${V.toFixed(2)} m³`, `Cement = ${V.toFixed(2)} × ${cem} = ${(V * cem).toFixed(0)} kg`],
                notes: ["القيم الافتراضية (أسمنت ورمل وزلط لكل م³) تقديرية وشائعة، وبتتغير حسب تصميم الخلطة والمواد. عدّلها من تصميم الخلطة عندك.", "مرجع تقديري لكمية الأسمنت: buildnumerics.com/calculators/cement-calculator"],
                references: ["ECP", "ACI 211"]
            };
        }
    },
    {
        id: "paint-quantity",
        name: "حساب كمية الدهان",
        nameEn: "Paint Quantity",
        category: "takeoff",
        icon: "package",
        desc: "حساب كمية الدهان المطلوبة للجدران.",
        inputs: [
            { id: "area", label: "المساحة الكلية", unit: "m²", type: "number", required: true, min: 0.1 },
            { id: "coats", label: "عدد الأوجه", type: "number", default: 2, min: 1, max: 5 },
            { id: "coverage", label: "التغطية", unit: "m²/L", type: "number", default: 10, min: 1 }
        ],
        calculate(v) {
            const A = Number(v.area);
            const coats = Number(v.coats);
            const cov = Number(v.coverage);
            if (A <= 0 || cov <= 0) return { error: "تحقق" };
            const L = (A * coats) / cov;
            const buckets = Math.ceil(L / 18);
            return {
                results: [
                    { label: "كمية الدهان", value: L.toFixed(2), unit: "لتر" },
                    { label: "عدد الجالونات (18L)", value: buckets, unit: "جالون" }
                ],
                formula: "L = (Area × Coats) / Coverage",
                steps: [`L = ${L.toFixed(2)}`],
                references: ["Jotun", "Sipes"]
            };
        }
    },
    {
        id: "brick-quantity",
        name: "حساب عدد الطوب للشقة",
        nameEn: "Brick Quantity (Flat)",
        category: "takeoff",
        icon: "building",
        desc: "كمية الطوب من عدد الغرف ومساحاتها وأطوال الحيطان وارتفاعها وسمكها وفتحات الأبواب والشبابيك. مساحة الأرضية وحدها لا تكفي. لو لم تكتب أطوال الحيطان من المخطط تصبح النتيجة تقديرية فقط ولا تُستخدم للشراء.",
        inputs: [
            { id: "roomCount", label: "عدد الغرف (كل المساحات المفصولة بحيطان)", type: "number", required: true, min: 1, max: 12, step: 1, default: 6 },
            { id: "r1", label: "مساحة الغرفة 1", unit: "m²", type: "number", min: 0 },
            { id: "r2", label: "مساحة الغرفة 2", unit: "m²", type: "number", min: 0 },
            { id: "r3", label: "مساحة الغرفة 3", unit: "m²", type: "number", min: 0 },
            { id: "r4", label: "مساحة الغرفة 4", unit: "m²", type: "number", min: 0 },
            { id: "r5", label: "مساحة الغرفة 5", unit: "m²", type: "number", min: 0 },
            { id: "r6", label: "مساحة الغرفة 6", unit: "m²", type: "number", min: 0 },
            { id: "r7", label: "مساحة الغرفة 7", unit: "m²", type: "number", min: 0 },
            { id: "r8", label: "مساحة الغرفة 8", unit: "m²", type: "number", min: 0 },
            { id: "r9", label: "مساحة الغرفة 9", unit: "m²", type: "number", min: 0 },
            { id: "r10", label: "مساحة الغرفة 10", unit: "m²", type: "number", min: 0 },
            { id: "r11", label: "مساحة الغرفة 11", unit: "m²", type: "number", min: 0 },
            { id: "r12", label: "مساحة الغرفة 12", unit: "m²", type: "number", min: 0, help: "اكتب مساحات بعدد الغرف المكتوب فوق بالضبط. الصالة والحمام والمطبخ والطرقة تحسب غرف." },
            { id: "flatArea", label: "مساحة الشقة كاملة (للمراجعة)", unit: "m²", type: "number", min: 0, help: "اختياري. تُقارن بمجموع مساحات الغرف." },
            { id: "extPerim", label: "طول الحيطان الخارجية من المخطط (محيط الشقة)", unit: "m", type: "number", min: 0, help: "مطلوب لنتيجة دقيقة. يشمل الحيطان المشتركة مع الجيران لو بالطوب." },
            { id: "intLen", label: "طول الحيطان الداخلية من المخطط", unit: "m", type: "number", min: 0, help: "مطلوب لنتيجة دقيقة. اجمع طول كل حيطة تفصل غرفتين مرة واحدة." },
            { id: "shape", label: "شكل الغرفة (فقط لو الأطوال غير مكتوبة)", type: "select", options: [
                { value: "1", label: "مربعة تقريباً" },
                { value: "1.5", label: "مستطيلة (طول = 1.5 × العرض)" },
                { value: "2", label: "مستطيلة طويلة (طول = 2 × العرض)" }
            ]},
            { id: "extLeaves", label: "سمك الحيطان الخارجية", type: "select", options: [
                { value: "2", label: "طوبة كاملة (ورقتين، نحو 25 سم)" },
                { value: "1", label: "نصف طوبة (ورقة واحدة، نحو 12 سم)" }
            ]},
            { id: "intLeaves", label: "سمك الحيطان الداخلية", type: "select", options: [
                { value: "1", label: "نصف طوبة (ورقة واحدة، نحو 12 سم)" },
                { value: "2", label: "طوبة كاملة (ورقتين، نحو 25 سم)" }
            ]},
            { id: "height", label: "ارتفاع الحيطان (صافي)", unit: "m", type: "number", default: 3, min: 1, help: "من الأرضية لتحت السقف أو الكمرة." },
            { id: "extDoors", label: "عدد الأبواب في الحيطان الخارجية", type: "number", default: 0, min: 0 },
            { id: "intDoors", label: "عدد الأبواب في الحيطان الداخلية", type: "number", default: 0, min: 0 },
            { id: "doorArea", label: "مساحة الباب الواحد", unit: "m²", type: "number", default: 1.9, min: 0 },
            { id: "extWindows", label: "عدد الشبابيك والبلكونات في الحيطان الخارجية", type: "number", default: 0, min: 0 },
            { id: "intWindows", label: "عدد الشبابيك في الحيطان الداخلية", type: "number", default: 0, min: 0 },
            { id: "windowArea", label: "مساحة الشباك الواحد", unit: "m²", type: "number", default: 1.5, min: 0 },
            { id: "unit", label: "نوع الطوب", type: "select", options: [
                { value: "red", label: "أحمر طفلي 25×12×6 سم" },
                { value: "white", label: "أبيض جيري 25×12×6 سم" },
                { value: "custom", label: "مقاس آخر (بلوك أو غيره): اكتب الأبعاد تحت" }
            ]},
            { id: "cl", label: "طول الوحدة (للمقاس الآخر)، يظهر في وجه الحائط", unit: "cm", type: "number", default: 40, min: 5 },
            { id: "cw", label: "عرض الوحدة = سمك الورقة في الحائط (للمقاس الآخر)", unit: "cm", type: "number", default: 20, min: 5 },
            { id: "ch", label: "ارتفاع الوحدة، يظهر في وجه الحائط (للمقاس الآخر)", unit: "cm", type: "number", default: 20, min: 3 },
            { id: "joint", label: "سمك المونة", unit: "cm", type: "number", default: 1, min: 0 },
            { id: "waste", label: "نسبة الهالك", unit: "%", type: "number", default: 5, min: 0, help: "المصادر تذكر 5 إلى 10 بالمئة." }
        ],
        calculate(v) {
            const n = (x, d) => { const y = parseFloat(x); return isFinite(y) ? y : d; };
            const N = Math.round(n(v.roomCount, 0));
            if (!(N >= 1 && N <= 12)) return { error: "عدد الغرف لازم يكون من 1 إلى 12." };
            const rooms = [];
            for (let i = 1; i <= 12; i++) { const a = n(v["r" + i], 0); if (a > 0) rooms.push(a); }
            if (rooms.length !== N) return { error: `كتبت عدد الغرف ${N} لكن المساحات المكتوبة ${rooms.length}. اكتب مساحة لكل غرفة بالضبط وسيب الباقي فارغ.` };
            const sumA = rooms.reduce((a, b) => a + b, 0);
            const H = n(v.height, 3);
            const extHave = n(v.extPerim, 0) > 0, intHave = n(v.intLen, 0) > 0;
            const exact = extHave && intHave;
            const geom = r => {
                const est = A => 2 * Math.sqrt(A / r) * (1 + r);
                const ext = extHave ? n(v.extPerim, 0) : est(sumA);
                const int = intHave ? n(v.intLen, 0) : Math.max(0, (rooms.reduce((a, A) => a + est(A), 0) - ext) / 2);
                return { ext, int };
            };
            let l, w, h;
            if (v.unit === "custom") { l = n(v.cl, 40); w = n(v.cw, 20); h = n(v.ch, 20); }
            else { l = 25; w = 12; h = 6; }
            const j = n(v.joint, 1);
            const perLeaf = 10000 / ((l + j) * (h + j));
            const extL = Math.round(n(v.extLeaves, 2)), intL = Math.round(n(v.intLeaves, 1));
            const eD = n(v.extDoors, 0), iD = n(v.intDoors, 0), dA = n(v.doorArea, 0);
            const eW = n(v.extWindows, 0), iW = n(v.intWindows, 0), wA = n(v.windowArea, 0);
            const openExt = eD * dA + eW * wA, openInt = iD * dA + iW * wA;
            const run = g => {
                const gE = g.ext * H, gI = g.int * H;
                const nE = gE - openExt, nI = gI - openInt;
                if (nE < 0 || nI < 0) return null;
                return { gE, gI, nE, nI, bricks: (nE * extL + nI * intL) * perLeaf };
            };
            const g0 = geom(n(v.shape, 1));
            const R = run(g0);
            if (!R) {
                const bad = [];
                if (g0.ext * H - openExt < 0) bad.push(`الحيطان الخارجية: مساحة ${(g0.ext * H).toFixed(1)} م² (طول ${g0.ext.toFixed(1)} م × ارتفاع ${H} م) وفتحات ${openExt.toFixed(1)} م² (${eD} باب و${eW} شباك)`);
                if (g0.int * H - openInt < 0) bad.push(`الحيطان الداخلية: مساحة ${(g0.int * H).toFixed(1)} م² (طول ${g0.int.toFixed(1)} م${intHave ? " مدخل" : " تقديري"} × ارتفاع ${H} م) وفتحات ${openInt.toFixed(1)} م² (${iD} باب و${iW} شباك)`);
                return { error: "فتحات أكبر من مساحة الحيطان المخصوم منها، فلم يُحسب شيء. " + bad.join(" | ") + ". راجع عدد الأبواب والشبابيك في الخانة المذكورة أو طول الحيطان" + (g0.int === 0 ? " (لا توجد حيطان داخلية، وده يحصل مع غرفة واحدة أو لو طول الداخلي صفر)" : "") + "." };
            }
            const wf = 1 + n(v.waste, 5) / 100;
            const fmt = x => Math.ceil(x - 1e-9).toLocaleString("en-US");
            const tE = extL * w + (extL - 1) * j, tI = intL * w + (intL - 1) * j;
            const warn = [];
            if (!exact) {
                const lo = run(geom(1)), hi = run(geom(2));
                const vals = [R, lo, hi].filter(Boolean).map(x => x.bricks);
                warn.push(`الأطوال المقدّرة: ${[!extHave ? "الخارجية" : "", !intHave ? "الداخلية" : ""].filter(Boolean).join(" و")}. التقدير من المساحات وشكل الغرفة فقط. عند تغيير الشكل يتراوح الرقم من ${fmt(Math.min(...vals))} إلى ${fmt(Math.max(...vals))} طوبة بدون هالك، والفرق الحقيقي قد يكون أكبر. لا تشتري من هذا الرقم.`);
            }
            const fa = n(v.flatArea, 0);
            if (fa > 0 && Math.abs(sumA - fa) / fa > 0.1) warn.push(`مجموع مساحات الغرف (${sumA.toFixed(1)} م²) يختلف عن مساحة الشقة (${fa} م²) بأكتر من 10 بالمئة. غالباً غرفة أو طرقة ناقصة.`);
            if (exact && g0.int < 0.15 * g0.ext) warn.push("طول الحيطان الداخلية صغير جداً مقارنة بالخارجية. راجع الرقم.");
            if (openExt + openInt === 0) warn.push("لم تُدخل أي أبواب أو شبابيك، فلم يُخصم شيء. الكمية أعلى من الفعلية بمساحة الفتحات.");
            const baseRows = exact ? [] : [{ label: "⚠ دقة النتيجة", value: "تقديرية فقط", unit: "غير صالحة للشراء" }]
            if (openExt + openInt === 0) baseRows.push({ label: "⚠ الفتحات", value: "لم تُخصم", unit: "الكمية أعلى من الفعلية" });
            const tag = exact ? "" : " (تقريبي)";
            return {
                results: baseRows.concat([
                    { label: "عدد الطوب بدون هالك" + tag, value: (exact ? "" : "~") + fmt(R.bricks), unit: "طوبة" },
                    { label: "عدد الطوب مع الهالك" + tag, value: (exact ? "" : "~") + fmt(R.bricks * wf), unit: "طوبة" },
                    { label: "طول الحيطان الخارجية " + (extHave ? "(مدخل من المخطط)" : "(تقديري من المساحة)"), value: g0.ext.toFixed(1), unit: "m" },
                    { label: "طول الحيطان الداخلية " + (intHave ? "(مدخل من المخطط)" : "(تقديري من المساحة)"), value: g0.int.toFixed(1), unit: "m" },
                    { label: "مساحة الحيطان الخارجية قبل الفتحات", value: R.gE.toFixed(1), unit: "m²" },
                    { label: "فتحات الحيطان الخارجية (" + eD + " باب، " + eW + " شباك)", value: openExt.toFixed(1), unit: "m²" },
                    { label: "مساحة الحيطان الداخلية قبل الفتحات", value: R.gI.toFixed(1), unit: "m²" },
                    { label: "فتحات الحيطان الداخلية (" + iD + " باب، " + iW + " شباك)", value: openInt.toFixed(1), unit: "m²" },
                    { label: "السمك الفعلي: خارجي / داخلي", value: tE.toFixed(1) + " / " + tI.toFixed(1), unit: "cm" },
                    { label: "طوبة لكل م² ورقة واحدة", value: perLeaf.toFixed(1), unit: "طوبة/م²" }
                ]),
                formula: "الطوب = (صافي مساحة الحائط × عدد الأوراق) ÷ ((طول الوحدة + المونة) × (ارتفاع الوحدة + المونة))",
                steps: [
                    `عدد الغرف = ${N}، مجموع المساحات = ${sumA.toFixed(1)} م²`,
                    `خارجي: (${g0.ext.toFixed(1)} × ${H} - ${openExt.toFixed(1)}) = ${R.nE.toFixed(1)} م² × ${extL} ورقة`,
                    `داخلي: (${g0.int.toFixed(1)} × ${H} - ${openInt.toFixed(1)}) = ${R.nI.toFixed(1)} م² × ${intL} ورقة`,
                    `طوبة/م² لورقة = 10000 / ((${l}+${j}) × (${h}+${j})) = ${perLeaf.toFixed(1)}`,
                    `الإجمالي = (${R.nE.toFixed(1)}×${extL} + ${R.nI.toFixed(1)}×${intL}) × ${perLeaf.toFixed(1)} = ${fmt(R.bricks)}`
                ].concat(v.unit === "custom" ? [`المقاس الآخر: يظهر في وجه الحائط ${l}×${h} سم، والسمك ${w} سم لكل ورقة`] : []),
                notes: warn.concat((exact ? [] : ["الأطوال المقدّرة: الداخلي = (مجموع محيط الغرف - الخارجي) ÷ 2 بافتراض أن كل حيطة داخلية تفصل غرفتين وأن الغرف تملأ الشقة، ولا تفرق بين المحور والوجه الداخلي للحيطة."
]).concat(
                    (v.unit === "custom" ? [`المقاس الآخر: السمك الفعلي للحيطان الخارجية ${tE.toFixed(1)} سم والداخلية ${tI.toFixed(1)} سم (عرض الوحدة × عدد الأوراق + المونة بين الأوراق). عناوين "نحو 25 سم" و"نحو 12 سم" في الاختيارات تخص الطوب 25×12×6 فقط.`] : []).concat(["الأبواب والشبابيك تُخصم حسب الأعداد التي كتبتها لكل نوع حيطة. لا يوجد توزيع تلقائي.",
                    "الأعمدة والكمرات وسمك الأوراق عند الزوايا غير محسوبة. لورقتين نفترض ورقتين بنفس العدد لكل م².",
                    "الطوب الأحمر والأبيض الجيري هنا بنفس المقاس 25×12×6 سم، فالفرق في السعر والوزن لا في العدد. للبلوك أو السيبوركس اختر مقاس آخر واكتب أبعاد المورد (السيبوركس بمونة رقيقة جداً).",
                    "الكمية للتقدير. اطلب حصراً نهائياً من المهندس أو المقاول قبل الشراء."
                ]))),
                references: ["مقاسات الطوب: alamarmasr.com/brick-standard-sizes-egypt-guide", "عدد الطوب للمتر المربع بيتحسب من أبعاد الوحدة وسماكة المونة، والحاسبة بتعمله من الأرقام اللي بتدخلها.", "هالك 5-10%: alamarmasr.com/brick-quantity-calculation-guide"]
            };
        }
    },
    {
        id: "concrete-quantities",
        name: "كميات الخرسانة والحديد والتكلفة",
        nameEn: "Concrete, Rebar & Cost Quantities",
        category: "construction",
        icon: "building",
        desc: "حصر كميات وميزانية فقط، من أبعاد وبيانات تصميم يعطيها المهندس الإنشائي. لا تحسب سمك البلاطة ولا عدد الأعمدة أو القواعد ولا التسليح، ولا تقترحها من مساحة الأرض. اترك أي عنصر غير موجود فارغاً.",
        inputs: [
            { id: "sArea", label: "بلاطة: المساحة", unit: "m²", type: "number", min: 0, help: "من المخطط الإنشائي. اترك الخانات الثلاث فارغة لو لا توجد بلاطة." },
            { id: "sT", label: "بلاطة: السمك (من التصميم)", unit: "cm", type: "number", min: 0 },
            { id: "sRebar", label: "بلاطة: وزن الحديد لكل م³ خرسانة (من جدول الحديد)", unit: "kg/m³", type: "number", min: 0 },
            { id: "cN", label: "أعمدة: العدد", type: "number", min: 0, step: 1, help: "العدد من المخطط الإنشائي، وليس تقديراً من المساحة." },
            { id: "cW", label: "أعمدة: العرض", unit: "cm", type: "number", min: 0 },
            { id: "cD", label: "أعمدة: العمق", unit: "cm", type: "number", min: 0 },
            { id: "cH", label: "أعمدة: الارتفاع", unit: "m", type: "number", min: 0 },
            { id: "cRebar", label: "أعمدة: وزن الحديد لكل م³ خرسانة", unit: "kg/m³", type: "number", min: 0 },
            { id: "fN", label: "قواعد: العدد", type: "number", min: 0, step: 1 },
            { id: "fL", label: "قواعد: الطول", unit: "m", type: "number", min: 0 },
            { id: "fW", label: "قواعد: العرض", unit: "m", type: "number", min: 0 },
            { id: "fT", label: "قواعد: السمك", unit: "cm", type: "number", min: 0 },
            { id: "fRebar", label: "قواعد: وزن الحديد لكل م³ خرسانة", unit: "kg/m³", type: "number", min: 0 },
            { id: "mixType", label: "مصدر الخرسانة", type: "select", options: [
                { value: "site", label: "خلط بالموقع بنسبة حجمية (أسمنت : رمل : زلط)" },
                { value: "ready", label: "خرسانة جاهزة (سعر المتر المكعب)" }
            ]},
            { id: "mC", label: "نسبة الأسمنت (للخلط بالموقع، من المهندس)", type: "number", min: 0, help: "مثال للكتابة فقط: 1. لا توجد قيمة افتراضية لأن النسبة تأتي من تصميم الخلطة." },
            { id: "mS", label: "نسبة الرمل", type: "number", min: 0 },
            { id: "mA", label: "نسبة الزلط", type: "number", min: 0 },
            { id: "dry", label: "معامل الحجم الجاف", type: "number", default: 1.54, min: 1, help: "1.54 قيمة شائعة في المصادر. غيّرها لو المهندس أو المورد حدد غيرها." },
            { id: "cDen", label: "كثافة الأسمنت", unit: "kg/m³", type: "number", default: 1440, min: 1000 },
            { id: "bag", label: "وزن شكارة الأسمنت", unit: "kg", type: "number", default: 50, min: 1 },
            { id: "wC", label: "هالك الخرسانة", unit: "%", type: "number", default: 5, min: 0 },
            { id: "wR", label: "هالك الحديد (فوق وزن جدول الحديد)", unit: "%", type: "number", default: 0, min: 0, help: "جدول حديد المهندس يشمل الوصلات غالباً. أضف نسبة فقط لو قال ذلك." },
            { id: "pCem", label: "سعر شكارة الأسمنت (من عندك)", unit: "عملتك", type: "number", min: 0 },
            { id: "pSand", label: "سعر م³ الرمل", unit: "عملتك", type: "number", min: 0 },
            { id: "pAgg", label: "سعر م³ الزلط", unit: "عملتك", type: "number", min: 0 },
            { id: "pReady", label: "سعر م³ الخرسانة الجاهزة", unit: "عملتك", type: "number", min: 0 },
            { id: "pRebar", label: "سعر طن الحديد", unit: "عملتك", type: "number", min: 0 },
            { id: "pOther", label: "تكلفة أخرى لكل م³ خرسانة (عمالة، شدة، صب...)", unit: "عملتك", type: "number", min: 0 }
        ],
        calculate(v) {
            const num = x => { const y = parseFloat(x); return isFinite(y) ? y : null; };
            const pos = x => { const y = num(x); return y !== null && y > 0 ? y : null; };
            const els = [];
            const miss = [];
            // slab
            const sIn = [v.sArea, v.sT].map(pos);
            if (sIn.some(x => x) ) {
                if (!sIn.every(x => x)) return { error: "البلاطة: اكتب المساحة والسمك معاً أو اترك الاثنين فارغين." };
                els.push({ name: "البلاطة", vol: sIn[0] * sIn[1] / 100, reb: num(v.sRebar), key: "sRebar" });
            }
            const cIn = [v.cN, v.cW, v.cD, v.cH].map(pos);
            if (cIn.some(x => x)) {
                if (!cIn.every(x => x)) return { error: "الأعمدة: اكتب العدد والعرض والعمق والارتفاع كلها أو اتركها فارغة." };
                els.push({ name: "الأعمدة", vol: cIn[0] * (cIn[1] / 100) * (cIn[2] / 100) * cIn[3], reb: num(v.cRebar), key: "cRebar" });
            }
            const fIn = [v.fN, v.fL, v.fW, v.fT].map(pos);
            if (fIn.some(x => x)) {
                if (!fIn.every(x => x)) return { error: "القواعد: اكتب العدد والطول والعرض والسمك كلها أو اتركها فارغة." };
                els.push({ name: "القواعد", vol: fIn[0] * fIn[1] * fIn[2] * fIn[3] / 100, reb: num(v.fRebar), key: "fRebar" });
            }
            if (!els.length) return { error: "اكتب بيانات عنصر واحد على الأقل من التصميم الإنشائي (بلاطة أو أعمدة أو قواعد)." };
            for (const e of els) if (e.reb === null || e.reb < 0) return { error: `${e.name}: اكتب وزن الحديد لكل م³ من جدول الحديد (اكتب 0 لو بدون حديد).` };
            const ready = v.mixType === "ready";
            let parts = null;
            if (!ready) {
                const c = pos(v.mC), s = num(v.mS), a = num(v.mA);
                if (!c || s === null || a === null || s < 0 || a < 0) return { error: "اكتب نسبة الخلط (أسمنت ورمل وزلط) من تصميم الخلطة، أو اختر خرسانة جاهزة." };
                parts = { c, s, a, sum: c + s + a };
            }
            const f = num(v.dry) || 1.54, den = num(v.cDen) || 1440, bag = num(v.bag) || 50;
            const wc = 1 + (num(v.wC) || 0) / 100, wr = 1 + (num(v.wR) || 0) / 100;
            const up = x => Math.ceil(x * 100 - 1e-9) / 100;
            const fmt = x => Math.ceil(x - 1e-9).toLocaleString("en-US");
            const price = { cem: pos(v.pCem), sand: pos(v.pSand), agg: pos(v.pAgg), ready: pos(v.pReady), reb: pos(v.pRebar), other: num(v.pOther) || 0 };
            const totNet = els.reduce((a, e) => a + e.vol, 0);
            const totOrder = totNet * wc;
            const totReb = els.reduce((a, e) => a + e.vol * e.reb, 0) * wr;
            const rows = [];
            els.forEach(e => { rows.push({ label: `${e.name}: حجم الخرسانة (صافي)`, value: e.vol.toFixed(2), unit: "m³" }); rows.push({ label: `${e.name}: الحديد`, value: (e.vol * e.reb * wr).toFixed(0), unit: "كجم" }); });
            rows.push({ label: "إجمالي الخرسانة بدون هالك", value: totNet.toFixed(2), unit: "m³" });
            rows.push({ label: "الخرسانة المطلوبة مع الهالك", value: up(totOrder).toFixed(2), unit: "m³" });
            rows.push({ label: "الحديد", value: (totReb / 1000).toFixed(3), unit: "طن" });
            let matCost = 0, partial = false;
            let cemKg = 0, sandV = 0, aggV = 0;
            if (!ready) {
                const dry = totOrder * f;
                cemKg = dry * parts.c / parts.sum * den;
                sandV = dry * parts.s / parts.sum;
                aggV = dry * parts.a / parts.sum;
                rows.push({ label: "الأسمنت", value: fmt(cemKg / bag), unit: "شكارة (" + bag + " كجم)" });
                rows.push({ label: "الرمل", value: up(sandV).toFixed(2), unit: "m³" });
                rows.push({ label: "الزلط", value: up(aggV).toFixed(2), unit: "m³" });
            }
            const costOf = (e) => {
                const share = e.vol / totNet;
                let t = 0, p = false;
                if (ready) { if (price.ready) t += totOrder * share * price.ready; else p = true; }
                else {
                    if (price.cem) t += Math.ceil(cemKg / bag) * share * price.cem; else p = true;
                    if (price.sand) t += sandV * share * price.sand; else p = true;
                    if (price.agg) t += aggV * share * price.agg; else p = true;
                }
                if (e.reb > 0) { if (price.reb) t += e.vol * e.reb * wr / 1000 * price.reb; else p = true; }
                t += totOrder * share * price.other;
                return { t, p };
            };
            let grand = 0;
            els.forEach(e => { const c = costOf(e); grand += c.t; if (c.p) partial = true; rows.push({ label: `تكلفة ${e.name}${c.p ? " (جزئية، سعر ناقص)" : ""}`, value: fmt(c.t), unit: "عملتك" }); });
            rows.push({ label: partial ? "⚠ إجمالي التكلفة (جزئي: أسعار ناقصة)" : "إجمالي التكلفة", value: fmt(grand), unit: "عملتك" });
            const notes = [
                "كل أبعاد العناصر وعدد الأعمدة والقواعد ووزن الحديد لكل م³ ونسبة الخلط تأتي من التصميم الإنشائي للمهندس. الحاسبة لا تحدد سمك البلاطة ولا عدد الأعمدة ولا التسليح من مساحة الأرض.",
                "كل الأسعار من إدخالك. لم تُستخدم أسعار سوق.",
                "الحجوم من الأبعاد الصافية ولا تخصم تداخل البلاطة مع الأعمدة أو الكمرات، ولا تشمل الكمرات والسلالم والأسقف الأخرى. اضفها كعناصر منفصلة من المهندس.",
                "الخلط بالموقع: الأسمنت = (الحجم المطلوب × معامل الحجم الجاف ÷ مجموع النسب) × نسبة الأسمنت × كثافة الأسمنت. الرمل والزلط بنفس الطريقة بدون الكثافة. المعامل 1.54 والكثافة 1440 قيم شائعة من مصادر ثانوية وتختلف مع المواد الفعلية. الخرسانة الإنشائية تُحدد بتصميم الخلطة وليس بنسبة عامة."
            ];
            if (!ready && partial) notes.unshift("بعض الأسعار غير مكتوبة، فالإجمالي جزئي وليس ميزانية كاملة.");
            return {
                results: rows,
                formula: "الحجم = الأبعاد الصافية | المطلوب = الحجم × (1 + الهالك) | الحديد = الحجم × كجم/م³ | الأسمنت = (المطلوب × معامل الجاف ÷ مجموع النسب) × نسبة الأسمنت × الكثافة",
                steps: els.map(e => `${e.name}: ${e.vol.toFixed(3)} م³ × ${e.reb} كجم/م³ = ${(e.vol * e.reb).toFixed(0)} كجم`).concat([`إجمالي الخرسانة ${totNet.toFixed(3)} × ${wc.toFixed(2)} = ${totOrder.toFixed(3)} م³`]),
                notes,
                references: ["معامل الحجم الجاف 1.54 قيمة شائعة في المصادر الثانوية؛ غيّرها لو المصمم أو المورد حدد غيرها.", "طريقة الحساب: الحجم المطلوب × معامل الحجم الجاف ÷ مجموع النسب × نسبة الأسمنت × كثافة الأسمنت.", "كثافة الأسمنت 1440 وشكارة 50 كجم: buildnumerics.com/calculators/cement-calculator"]
            };
        }
    },
    {
        id: "cable-tray",
        name: "حساب طول التراي",
        nameEn: "Cable Tray Length",
        category: "takeoff",
        icon: "layers",
        desc: "حساب طول التراي المطلوب مع الأكواع.",
        inputs: [
            { id: "straight", label: "الطول المستقيم", unit: "m", type: "number", required: true, min: 0.1 },
            { id: "bends", label: "عدد الأكواع", type: "number", default: 4, min: 0 },
            { id: "rises", label: "عدد الصواعد", type: "number", default: 2, min: 0 },
            { id: "floorHeight", label: "ارتفاع الدور", unit: "m", type: "number", default: 3.5, min: 2 }
        ],
        calculate(v) {
            const S = Number(v.straight);
            const B = Number(v.bends);
            const R = Number(v.rises);
            const h = Number(v.floorHeight);
            if (S <= 0) return { error: "تحقق" };
            const riseLength = R * h;
            const bendLength = B * 0.3;
            const total = S + riseLength + bendLength;
            const withWaste = total * 1.07;
            return {
                results: [
                    { label: "الطول الكلي", value: total.toFixed(2), unit: "m" },
                    { label: "مع هامش 7%", value: withWaste.toFixed(2), unit: "m" }
                ],
                formula: "L = Straight + Rises × h + Bends × 0.3",
                steps: [`Total = ${total.toFixed(2)} m`],
                references: ["NEMA VE 1"]
            };
        }
    },
    {
        id: "cooling-load",
        name: "حمل التكييف",
        nameEn: "Cooling Load",
        category: "mep",
        icon: "wind",
        desc: "حساب الحمل الحراري للمساحة بطريقة Load Factor.",
        inputs: [
            { id: "area", label: "المساحة", unit: "m²", type: "number", required: true, min: 1 },
            { id: "type", label: "نوع المكان", type: "select", options: [
                { value: "res", label: "سكني (40 W/m²)" },
                { value: "office", label: "مكاتب (60 W/m²)" },
                { value: "restaurant", label: "مطاعم (120 W/m²)" },
                { value: "mall", label: "مولات (100 W/m²)" },
                { value: "hospital", label: "مستشفيات (120 W/m²)" }
            ]}
        ],
        calculate(v) {
            const A = Number(v.area);
            const loadFactors = { res: 40, office: 60, restaurant: 120, mall: 100, hospital: 120 };
            const lf = loadFactors[v.type] || 60;
            if (A <= 0) return { error: "تحقق" };
            const Q_W = A * lf;
            const Q_kW = Q_W / 1000;
            const Q_TR = Q_kW / 3.517;
            return {
                results: [
                    { label: "الحمل", value: Q_kW.toFixed(2), unit: "kW" },
                    { label: "الحمل", value: Q_TR.toFixed(2), unit: "TR" },
                    { label: "الحمل", value: (Q_W * 3.412 / 1000).toFixed(1), unit: "kBTU/hr" }
                ],
                formula: "Q = Area × Load Factor",
                steps: [`Q = ${A} × ${lf} = ${Q_W} W`],
                notes: ["هذا تقدير مبدئي — للحساب الدقيق استخدم HAP."],
                references: ["ASHRAE Handbook"]
            };
        }
    },
    {
        id: "duct-sizing",
        name: "تصميم الدكتات",
        nameEn: "Duct Sizing",
        category: "mep",
        icon: "wind",
        desc: "حساب أبعاد الدكت من معدل التدفق.",
        inputs: [
            { id: "cfm", label: "معدل التدفق", unit: "CFM", type: "number", required: true, min: 1 },
            { id: "velocity", label: "السرعة المسموحة", unit: "fpm", type: "number", default: 1200, min: 400, max: 2500 },
            { id: "shape", label: "الشكل", type: "select", options: [
                { value: "round", label: "دائري" },
                { value: "square", label: "مربع" }
            ]}
        ],
        calculate(v) {
            const CFM = Number(v.cfm);
            const V = Number(v.velocity);
            if (CFM <= 0 || V <= 0) return { error: "تحقق" };
            const area_ft2 = CFM / V;
            const area_in2 = area_ft2 * 144;
            const diameter_in = Math.sqrt((4 * area_in2) / Math.PI);
            const side_in = Math.sqrt(area_in2);
            return {
                results: [
                    { label: "المساحة", value: area_in2.toFixed(2), unit: "in²" },
                    { label: "القطر (دائري)", value: diameter_in.toFixed(1), unit: "inch" },
                    { label: "الضلع (مربع)", value: side_in.toFixed(1), unit: "inch" }
                ],
                formula: "A = Q / V",
                steps: [`A = ${area_in2.toFixed(2)} in²`],
                notes: ["السرعة الموصى بها: 1000-1500 fpm للمكاتب"],
                references: ["ASHRAE", "SMACNA"]
            };
        }
    },
    {
        id: "water-demand",
        name: "حساب احتياج المياه",
        nameEn: "Water Demand",
        category: "mep",
        icon: "droplet",
        desc: "حساب الاحتياج اليومي والأقصى من المياه.",
        inputs: [
            { id: "occupants", label: "عدد الأفراد", type: "number", required: true, min: 1 },
            { id: "perCapita", label: "استهلاك الفرد", unit: "L/day", type: "number", default: 200, min: 20 },
            { id: "peakFactor", label: "معامل الذروة", type: "number", default: 2.5, min: 1, max: 4, step: 0.1 }
        ],
        calculate(v) {
            const N = Number(v.occupants);
            const L = Number(v.perCapita);
            const pf = Number(v.peakFactor);
            if (N <= 0 || L <= 0) return { error: "تحقق" };
            const daily = N * L;
            const peak = daily * pf;
            const peakFlow = peak / (24 * 3600) * 1000;
            return {
                results: [
                    { label: "الاستهلاك اليومي", value: (daily / 1000).toFixed(2), unit: "m³/day" },
                    { label: "الاستهلاك الأقصى", value: (peak / 1000).toFixed(2), unit: "m³/day" },
                    { label: "معدل التدفق الذروة", value: peakFlow.toFixed(2), unit: "L/s" }
                ],
                formula: "Q = N × Consumption × Peak Factor",
                steps: [`Q_daily = ${(daily/1000).toFixed(2)} m³/day`],
                references: ["IPC", "ASPE"]
            };
        }
    }
];

/* ========================================
   4. الموسوعة (موسّعة)
======================================== */
const ENCYCLOPEDIA = [
    {
        id: "fundamentals",
        name: "أساسيات الكهرباء",
        nameEn: "Electrical Fundamentals",
        icon: "zap",
        desc: "القوانين والمفاهيم الأساسية — أوم، قدرة، AC/DC، معامل القدرة.",
        topics: [
            {
                id: "ohms-law",
                title: "قانون أوم",
                titleEn: "Ohm's Law",
                summary: "العلاقة بين الجهد والتيار والمقاومة.",
                sections: [
                    { type: "text", title: "📖 التعريف", content: "ينص قانون أوم على أن شدة التيار المار في موصل تتناسب طرديًا مع فرق الجهد بين طرفيه، وعكسيًا مع مقاومته، بشرط ثبات درجة الحرارة." },
                    { type: "formula", title: "📐 القانون", formula: "V = I × R", units: "V: Volt | I: Ampere | R: Ohm", variants: ["I = V / R", "R = V / I", "P = V × I = I²R = V²/R"] },
                    { type: "list", title: "💡 تطبيقات عملية", items: ["حساب التيار في مقاومة معروفة", "حساب المقاومة المطلوبة لحماية LED", "حساب هبوط الجهد على طول سلك", "حساب القدرة المبددة كحرارة"] },
                    { type: "table", title: "📊 أمثلة محلولة", headers: ["V", "R", "I", "P"], rows: [["12V", "6Ω", "2A", "24W"], ["220V", "44Ω", "5A", "1100W"], ["380V", "10Ω", "38A", "14.4kW"]] }
                ],
                references: [
                    { name: "IEC 60050-131 — International Electrotechnical Vocabulary", url: "https://webstore.iec.ch/publication/120", source: "IEC" }
                ],
                related: ["power-law", "pf"]
            },
            {
                id: "power-law",
                title: "القدرة الكهربائية",
                titleEn: "Electrical Power",
                summary: "حساب القدرة في الأنظمة أحادية وثلاثية الأوجه.",
                sections: [
                    { type: "formula", title: "📐 القوانين", formula: "P = V × I × cosφ", units: "Watt", variants: ["1φ: P = V × I × PF", "3φ: P = √3 × V × I × PF", "S = V × I (VA)", "Q = V × I × sinφ (VAR)", "S² = P² + Q²"] }
                ],
                references: [],
                related: ["ohms-law", "pf"]
            },
            {
                id: "pf",
                title: "معامل القدرة",
                titleEn: "Power Factor",
                summary: "قياس كفاءة استخدام الطاقة وطرق تحسينها.",
                sections: [
                    { type: "formula", title: "📐 القانون", formula: "PF = cos φ = P / S = kW / kVA", units: "0 إلى 1" },
                    { type: "table", title: "📊 قيم شائعة", headers: ["نوع الحمل", "PF التقريبي"], rows: [["محركات حثية", "0.7 - 0.85"], ["أفران قوسية", "0.6 - 0.7"], ["أفران حثية", "0.5 - 0.7"], ["أحمال إضاءة LED", "0.9 - 0.95"]] },
                    { type: "warning", title: "⚠️ تنبيه", content: "قد تطبّق شركة الكهرباء غرامات عند انخفاض معامل القدرة عن حد معين حسب التعرفة السارية (الحد يختلف). راجع تعرفة شركتك." }
                ],
                references: [],
                related: ["power-law"]
            },
            {
                id: "ac-dc",
                title: "التيار المتردد والمستمر",
                titleEn: "AC vs DC",
                summary: "الفرق بين AC و DC وقيم RMS و Peak.",
                sections: [
                    { type: "formula", title: "📐 قيم AC", formula: "V_rms = V_peak / √2 = 0.707 × V_peak", variants: ["V_peak = V_rms × 1.414", "V_avg (full wave) = 0.637 × V_peak"] },
                    { type: "table", title: "📊 مقارنة", headers: ["الخاصية", "AC", "DC"], rows: [["الاتجاه", "متغير", "ثابت"], ["التردد", "50/60 Hz", "0 Hz"], ["الاستخدام", "نقل الطاقة", "إلكترونيات"]] }
                ],
                references: [],
                related: ["power-law"]
            }
        ]
    },
    {
        id: "design",
        name: "التصميم الكهربائي",
        nameEn: "Electrical Design",
        icon: "target",
        desc: "أسس تصميم الأنظمة الكهربائية من البداية للتشغيل.",
        topics: [
            {
                id: "cable-sizing",
                title: "اختيار مقطع الكابل",
                titleEn: "Cable Sizing",
                summary: "4 شروط أساسية لاختيار الكابل المناسب.",
                sections: [
                    { type: "text", title: "📖 الشروط الأربعة", content: "(1) السعة الحرارية، (2) هبوط الجهد، (3) تيار القصر، (4) شروط التركيب." },
                    { type: "formula", title: "📐 الشرط الأساسي", formula: "Ib ≤ In ≤ Iz", variants: ["Ib = تيار التصميم", "In = القاطع المقنن", "Iz = تحمل الكابل"] },
                    { type: "formula", title: "📐 معاملات التخفيض", formula: "Iz = Iz_table × Ca × Cg × Ci" }
                ],
                references: [],
                related: ["voltage-drop"]
            },
            {
                id: "voltage-drop",
                title: "هبوط الجهد",
                titleEn: "Voltage Drop",
                summary: "حساب الهبوط والحدود المسموحة.",
                sections: [
                    { type: "formula", title: "📐 المعادلة (جداول BS 7671)", formula: "ΔV = (mV/A/m × I × L) / 1000", variants: ["mV/A/m: قيمة جدول الكابل للدائرة كاملة (عمود أحادي أو ثلاثي حسب النظام)، وهي تشمل √3 أو 2 مسبقًا", "من المقاومة والمفاعلة: 1-Phase: ΔV = 2 × I × L × (R cosφ + X sinφ) | 3-Phase: ΔV = √3 × I × L × (R cosφ + X sinφ)، حيث R وX للموصل الواحد بـ Ω/m", "مثال: 3-Phase، 16 mm² نحاس PVC بقيمة تقريبية 2.4 mV/A/m، I = 60 A، L = 50 m ⇒ ΔV = 2.4 × 60 × 50 / 1000 = 7.2 V ⇒ 1.8% من 400 V"] },
                    { type: "table", title: "📊 الحدود المسموحة", headers: ["النظام", "حد الهبوط"], rows: [["تغذية مباشرة من شبكة التوزيع العامة (جهد منخفض) — إضاءة", "3%"], ["نفس التغذية — قوى وتسخين", "5%"], ["تغذية من محول خاص — إضاءة", "6%"], ["تغذية من محول خاص — قوى وتسخين", "8%"]] },
                    { type: "warning", title: "⚠️ تنبيه", content: "الحدود من الشبكة إلى أبعد نقطة حمل حسب IEC 60364-5-52 جدول G.52.1 (كما ينقلها دليل Schneider للتركيبات الكهربائية). الحد الملزم هو ما يحدده الكود المعتمد في مشروعك (الكود المصري أو غيره). 8% قد يسبب مشاكل للمحركات عند البدء." }
                ],
                references: [],
                related: ["cable-sizing"]
            },
            {
                id: "load-estimation",
                title: "تقدير الأحمال",
                titleEn: "Load Estimation",
                summary: "حساب الحمل الكلي للمبنى بطريقة W/m².",
                sections: [
                    { type: "formula", title: "📐 القانون", formula: "Total Load = Σ (Area × Load Density × Diversity Factor)", units: "kW" },
                    { type: "table", title: "📊 كثافات الأحمال", headers: ["النوع", "W/m²"], rows: [["سكني فاخر", "40-60"], ["سكني عادي", "30-40"], ["مكاتب", "50-80"], ["مطاعم", "100-150"], ["مولات", "80-120"], ["مستشفيات", "100-150"]] },
                    { type: "warning", title: "⚠️ تنبيه", content: "كثافات أحمال تقريبية للتقدير المبدئي وغير مأخوذة من كود محدد. للتصميم استخدم قوائم الأحمال الفعلية ومعاملات الطلب وفق الكود المعتمد." }
                ],
                references: [],
                related: ["cable-sizing"]
            },
            {
                id: "short-circuit",
                title: "تيار القصر",
                titleEn: "Short Circuit Current",
                summary: "حساب تيارات القصر واختيار المعدات.",
                sections: [
                    { type: "formula", title: "📐 المبسط", formula: "Isc = (S × 100) / (√3 × V × Z%)", variants: ["S = قدرة المحول (VA)", "V = جهد الجانب الثانوي (خط-خط)", "Z% = ممانعة المحول بالنسبة المئوية", "مثال: 1000 kVA، 400 V، Z = 5% ⇒ Isc ≈ 28.9 kA (أقصى تيار قصر عند أطراف المحول، مع إهمال ممانعة المصدر)"] },
                    { type: "warning", title: "⚠️ مهم جداً", content: "اختيار القواطع بناءً على Icu أكبر من Isc عند نقطة التركيب." }
                ],
                references: [],
                related: ["cable-sizing"]
            }
        ]
    },
    {
        id: "protection",
        name: "الحماية الكهربائية",
        nameEn: "Protection",
        icon: "shield-check",
        desc: "قواطع، منحنيات، RCD، تنسيق الحمايات.",
        topics: [
            {
                id: "breaker-types",
                title: "أنواع القواطع",
                titleEn: "Breaker Types",
                summary: "MCB, MCCB, ACB, RCD, RCBO.",
                sections: [
                    { type: "table", title: "📊 مقارنة شاملة", headers: ["النوع", "التيار", "Icu", "الاستخدام"], rows: [["MCB", "≤ 125A", "6-10 kA", "دوائر نهائية"], ["MCCB", "16-1600A", "25-100 kA", "لوحات فرعية"], ["ACB", "> 800A", "50-150 kA", "لوحة رئيسية"], ["RCD", "≤ 125A", "—", "حماية تسرب"]]},
                    { type: "warning", title: "⚠️ تنبيه", content: "قيم Icu أعلاه نطاقات نموذجية تقريبية للتعريف بالفئات. قدرة القطع الفعلية تختلف باختلاف الموديل والجهد، فاعتمد داتاشيت المصنّع وتحقق أنها أكبر من تيار القصر عند نقطة التركيب." }
                ],
                references: [],
                related: ["trip-curves", "rcd"]
            },
            {
                id: "trip-curves",
                title: "منحنيات الفصل",
                titleEn: "Trip Curves",
                summary: "أنواع B, C, D, K, Z.",
                sections: [
                    { type: "table", title: "📊 الأنواع", headers: ["النوع", "المدى", "الاستخدام"], rows: [["Type B", "3-5 × In", "مقاومية - إضاءة"], ["Type C", "5-10 × In", "محركات صغيرة"], ["Type D", "10-20 × In", "محركات كبيرة"]] }
                ],
                references: [],
                related: ["breaker-types"]
            },
            {
                id: "rcd",
                title: "قواطع التسرب الأرضي RCD",
                titleEn: "RCD",
                summary: "حماية من التسرب الأرضي للتيار.",
                sections: [
                    { type: "table", title: "📊 الحساسيات", headers: ["الحساسية", "الاستخدام"], rows: [["≤ 30 mA", "حماية إضافية ضد الصدمة الكهربائية (BS 7671 م. 415.1، وتشترط م. 411.3.3 ذلك لبعض المآخذ)"], ["≤ 300 mA", "حماية من الحريق (BS 7671 م. 422.3.9): أقصى تيار تشغيل 300 mA"], ["> 30 mA", "لا يوفر حماية إضافية ضد الصدمة؛ يُستخدم للحماية من أعطال التأريض (fault protection) أو للحريق، وقيمته تتبع مقاومة مسار التأريض"]] },
                    { type: "warning", title: "⚠️ تنبيه", content: "التصنيف أعلاه من إرشادات IET حول أنواع حماية RCD (حماية الأعطال، الحماية الإضافية ≤30 mA، حماية الحريق ≤300 mA). الإلزام والتفاصيل تحددها النسخة المعتمدة من الكود (BS 7671 أو IEC 60364-4-41 أو الكود المحلي) ونظام التأريض. مراجع BS 7671 مذكورة من المصدر ولم تُقرأ من نص الكود نفسه." }
                ],
                references: [{ name: "IET Wiring Matters: Which RCD type (additional, fault and fire protection)", url: "https://electrical.theiet.org/wiring-matters/years/2019/77-september-2019/which-rcd-type", source: "IET" }],
                related: ["breaker-types"]
            },
            {
                id: "coordination",
                title: "تنسيق الحمايات",
                titleEn: "Protection Coordination",
                summary: "ضمان عمل القاطع الأقرب للعطل فقط.",
                sections: [
                    { type: "text", title: "📖 المبدأ", content: "عند حدوث عطل، يجب أن يعمل القاطع الأقرب للعطل فقط." },
                    { type: "text", title: "📐 التطبيق", content: "يُتحقق من الانتقائية بمقارنة منحنيات الفصل أو جداول الانتقائية الصادرة من المصنّع للقواطع المحددة، ولا توجد نسبة زمنية ثابتة تصلح لكل الحالات." }
                ],
                references: [],
                related: ["breaker-types"]
            }
        ]
    },
    {
        id: "cables",
        name: "الكابلات",
        nameEn: "Cables",
        icon: "plug",
        desc: "أنواع، عوازل، طرق تركيب، سعات، اختبارات.",
        topics: [
            {
                id: "cable-types",
                title: "أنواع الكابلات",
                titleEn: "Cable Types",
                summary: "تصنيف كامل للكابلات.",
                sections: [
                    { type: "list", title: "🔧 العوازل", items: ["PVC: 70°C عادي", "XLPE: 90°C (الأفضل)", "EPR: 90°C مرن", "LSZH: بدون هالوجين"] },
                    { type: "table", title: "📋 التكويد", headers: ["الرمز", "المعنى"], rows: [["Cu", "نحاس"], ["Al", "ألومنيوم"], ["PVC", "عزل PVC"], ["XLPE", "عزل XLPE"], ["SWA", "تسليح سلكي"]] }
                ],
                references: [],
                related: ["ampacity"]
            },
            {
                id: "ampacity",
                title: "سعة الحمل الحرارية",
                titleEn: "Cable Ampacity",
                summary: "جداول الحمل الحرارية ومعاملات التخفيض.",
                sections: [
                    { type: "table", title: "📊 قيم استرشادية (نحاس/PVC)، موصلان محملان", headers: ["مقطع (mm²)", "طريقة C (مثبت على سطح)", "طريقة B (في مواسير على حائط)"], rows: [["1.5", "19.5A", "16.5A"], ["2.5", "27A", "23A"], ["4", "36A", "30A"], ["6", "46A", "38A"], ["10", "63A", "52A"], ["16", "85A", "69A"], ["25", "112A", "90A"], ["35", "138A", "111A"], ["50", "168A", "133A"], ["70", "213A", "168A"], ["95", "258A", "201A"], ["120", "299A", "232A"]] },
                    { type: "warning", title: "⚠️ تنبيه", content: "قيم تعليمية. القيم مطابقة لجدول BS 7671 رقم 4D2A (كابل متعدد القلوب نحاس PVC 70°م، موصلان محمّلان، حرارة محيط 30°م): العمود 6 للطريقة C والعمود 4 للطريقة B (كما ينقله جدول Eland Cables https://www.elandcables.com/media/ek1mri4h/table-4d2a-and-4d2b.pdf). لا تنطبق على XLPE أو الألمنيوم أو الكابلات المدفونة أو 3 موصلات محمّلة. للتصميم استخدم الجداول الرسمية ومعاملات التخفيض (حرارة، تجميع، تركيب) من الكود المعتمد أو بيانات المصنع." }
                ],
                references: [],
                related: ["cable-types", "cable-sizing"]
            }
        ]
    },
    {
        id: "earthing",
        name: "التأريض",
        nameEn: "Earthing",
        icon: "anchor",
        desc: "أنظمة التأريض، الأقطاب، المقاومة، القياس.",
        topics: [
            {
                id: "earthing-purpose",
                title: "أنظمة التأريض",
                titleEn: "Earthing Systems",
                summary: "TT, TN-S, TN-C, TN-C-S, IT.",
                sections: [
                    { type: "table", title: "📊 مقارنة", headers: ["النظام", "الحماية", "الاستخدام"], rows: [["TT", "RCD إجباري", "مناطق ريفية"], ["TN-S", "قواطع", "مدن حديثة"], ["TN-C", "قواطع", "قديم"], ["TN-C-S", "قواطع", "شائع"], ["IT", "مراقب عزل", "مستشفيات"]] }
                ],
                references: [],
                related: ["earth-resistance"]
            },
            {
                id: "earth-resistance",
                title: "قياس مقاومة التأريض",
                titleEn: "Earth Resistance Measurement",
                summary: "طرق القياس والقيم المقبولة.",
                sections: [
                    { type: "list", title: "🔧 الطرق", items: ["3-pole (Fall of Potential)", "4-pole (Wenner)", "Clamp-on", "Selective"] },
                    { type: "table", title: "📊 القيم المقبولة", headers: ["النوع", "المقاومة"], rows: [["منازل", "≤ 5 Ω"], ["مصانع", "≤ 1 Ω"], ["محطات", "≤ 0.5 Ω"], ["أبراج", "≤ 10 Ω"]] },
                    { type: "warning", title: "⚠️ تنبيه", content: "أرقام عملية شائعة وليست حدودًا من كود محدد. المقاومة المطلوبة تعتمد على نظام التأريض وجهاز الحماية (مثلاً RCD) وجهد اللمس المسموح. راجع الكود المعتمد." }
                ],
                references: [],
                related: ["earthing-purpose"]
            }
        ]
    },
    {
        id: "lighting",
        name: "الإضاءة",
        nameEn: "Lighting",
        icon: "lightbulb",
        desc: "وحدات، تصميم، DIALux، حسابات.",
        topics: [
            {
                id: "photometric-units",
                title: "الوحدات الضوئية",
                titleEn: "Photometric Units",
                summary: "Lumen, Lux, Candela, CRI, CCT.",
                sections: [
                    { type: "list", title: "📊 الوحدات", items: ["Lumen (lm) — التدفق الضوئي", "Lux (lx) — الإضاءة على السطح", "Candela (cd) — شدة الإضاءة", "CRI (0-100) — دقة الألوان", "CCT (2700-6500K) — درجة حرارة اللون"] },
                    { type: "formula", title: "📐 العلاقات", formula: "E (lux) = Φ (lm) / A (m²)", variants: ["I (cd) = Φ / Ω"] }
                ],
                references: [],
                related: ["lighting-design"]
            },
            {
                id: "lighting-design",
                title: "تصميم الإضاءة",
                titleEn: "Lumen Method",
                summary: "طريقة اللومن لحساب عدد المصابيح.",
                sections: [
                    { type: "formula", title: "📐 القانون", formula: "N = (E × A) / (Φ × UF × MF)", variants: ["E: مستوى الإضاءة (lux)", "A: المساحة (m²)", "Φ: تدفق الوحدة (lm)", "UF: عامل الاستفادة، 0.5-0.8 تقريبي من جداول المصنّع للكشاف والغرفة", "MF: عامل الصيانة، 0.7-0.85 تقريبي حسب نوع الكشاف والبيئة"] },
                    { type: "table", title: "📊 مستويات الإضاءة (EN 12464)", headers: ["المكان", "E (lux)"], rows: [["ممرات", "100"], ["سلالم", "150"], ["مكاتب", "300-500"], ["قاعات", "500"], ["رسم هندسي", "750-1000"], ["مخازن", "100-200"]] },
                    { type: "warning", title: "⚠️ تنبيه", content: "قيم تقريبية للتعريف بالمستويات. المستويات الملزمة لكل نشاط في EN 12464-1 (النسخة الحالية) أو الكود المحلي، ولم تُقرأ من نص المعيار هنا." }
                ],
                references: [],
                related: ["photometric-units"]
            }
        ]
    },
    {
        id: "motors",
        name: "الموتورات والتحكم",
        nameEn: "Motors & Control",
        icon: "settings",
        desc: "أنواع، بدء، VFD، حماية، PLC.",
        topics: [
            {
                id: "motor-types",
                title: "أنواع الموتورات",
                titleEn: "Motor Types",
                summary: "Induction, Synchronous, DC, Servo.",
                sections: [
                    { type: "list", title: "🔧 الأنواع", items: ["Induction 3φ (الأشهر)", "Induction 1φ (صغير)", "Synchronous", "DC Motors", "Servo", "Stepper"] },
                    { type: "table", title: "📊 كفاءة IE", headers: ["الفئة", "الكفاءة"], rows: [["IE1", "Standard"], ["IE2", "High"], ["IE3", "Premium"], ["IE4", "Super Premium"]] }
                ],
                references: [],
                related: ["motor-starting", "vfd"]
            },
            {
                id: "motor-starting",
                title: "طرق بدء الموتور",
                titleEn: "Motor Starting Methods",
                summary: "DOL, Star-Delta, Soft, VFD.",
                sections: [
                    { type: "table", title: "📊 مقارنة", headers: ["الطريقة", "تيار البدء"], rows: [["DOL", "6-8 × FLC"], ["Star-Delta", "2-2.5 × FLC"], ["Soft Starter", "2-4 × FLC"], ["VFD", "1-1.5 × FLC"]] },
                    { type: "warning", title: "⚠️ تنبيه", content: "نطاقات نموذجية تقريبية. تيار البدء الفعلي في داتاشيت المحرك والمشغّل." }
                ],
                references: [],
                related: ["motor-types", "vfd"]
            },
            {
                id: "vfd",
                title: "VFD - مغير السرعة",
                titleEn: "Variable Frequency Drive",
                summary: "التحكم في سرعة الموتور.",
                sections: [
                    { type: "formula", title: "📐 العلاقات", formula: "Ns = (120 × f) / P", variants: ["Ns: السرعة التزامنية (rpm)، والسرعة الفعلية للمحرك الحثي أقل منها بالانزلاق", "f: التردد (Hz)", "P: عدد الأقطاب"] },
                    { type: "list", title: "💡 المزايا", items: ["توفير طاقة في أحمال المراوح والمضخات متغيرة الحمل (النسبة تتوقف على نمط التشغيل)", "تحكم دقيق", "بدء ناعم", "حماية شاملة"] }
                ],
                references: [],
                related: ["motor-starting"]
            }
        ]
    },
    {
        id: "fire",
        name: "إنذار ومكافحة الحريق",
        nameEn: "Fire Alarm & Fighting",
        icon: "alert-triangle",
        desc: "أنظمة الإنذار والمكافحة والتشغيل.",
        topics: [
            {
                id: "fa-intro",
                title: "أنظمة إنذار الحريق",
                titleEn: "Fire Alarm Systems",
                summary: "Conventional, Addressable, Analog.",
                sections: [
                    { type: "list", title: "🔧 المكونات", items: ["FACP: لوحة تحكم", "Detectors: كاشفات", "MCP: نقاط اتصال يدوية", "Sounders: أجراس", "Strobes: إشارات ضوئية"] },
                    { type: "table", title: "📊 الأنواع", headers: ["النوع", "الميزة"], rows: [["Conventional", "بسيط"], ["Addressable", "كل جهاز بعنوان"], ["Analog Addressable", "دقة عالية"]] }
                ],
                references: [],
                related: ["fa-devices"]
            },
            {
                id: "fa-devices",
                title: "أجهزة الإنذار",
                titleEn: "Fire Alarm Devices",
                summary: "أنواع الكاشفات واختيارها.",
                sections: [
                    { type: "list", title: "🔧 الكاشفات", items: ["Smoke Optical", "Smoke Ionization", "Heat Fixed", "Heat ROR", "Multi-Criteria", "Beam", "Flame"] },
                    { type: "table", title: "📊 التغطية", headers: ["النوع", "المساحة", "الارتفاع"], rows: [["كاشف دخان نقطي", "حتى 100 م² (نصف قطر 7.5 م)", "حتى 10.5 م"], ["كاشف حرارة نقطي", "حتى 50 م² (نصف قطر 5.3 م)", "حتى 9 م (A1) / 7.5 م (فئات أخرى)"], ["Beam", "حسب داتاشيت الكاشف", "حسب داتاشيت الكاشف"]] },
                    { type: "warning", title: "⚠️ تنبيه", content: "القيم تمثل ممارسة BS 5839-1 / EN 54 كما تلخصها مصادر ثانوية (مدونة SSS Fire عن تباعد الكاشفات في الإمارات، ودليل Eaton للمركّبين). يسمح حتى 12.5 م لكاشف الدخان في 10% من مساحة السقف. NFPA 72 يستخدم تباعدًا مختلفًا (حوالي 9.1 م) فاعتمد الكود المطبق في المشروع وداتاشيت الكاشف، وهذه القيم لا تكفي للتصميم." }
                ],
                references: [],
                related: ["fa-intro"]
            },
            {
                id: "fire-fighting",
                title: "أنظمة مكافحة الحريق",
                titleEn: "Fire Fighting Systems",
                summary: "Sprinkler, CO2, FM200, Foam.",
                sections: [
                    { type: "table", title: "📊 الأنواع", headers: ["النظام", "الاستخدام"], rows: [["Wet Sprinkler", "مباني عادية"], ["Dry Sprinkler", "مناطق متجمدة"], ["CO2", "كهرباء ومختبرات"], ["FM200/NOVEC", "مراكز بيانات"], ["Foam", "وقود وكيماويات"]] }
                ],
                references: [],
                related: ["fa-intro"]
            }
        ]
    }
];

/* ========================================
   5. الأكواد
======================================== */
const CODE_CATEGORIES = [
    { id: "all",      name: "الكل",         icon: "library" },
    { id: "egyptian", name: "الكود المصري", icon: "flag" },
    { id: "iec",      name: "IEC",          icon: "globe" },
    { id: "nfpa",     name: "NFPA",         icon: "alert-triangle" },
    { id: "bs",       name: "BS",           icon: "file-text" },
    { id: "ieee",     name: "IEEE",         icon: "zap" }
];

const CODES = [
    { id: "ecp-2015", code: "ECP 2015", name: "Egyptian Code for Electrical Installations", nameAr: "الكود المصري لتصميم التركيبات الكهربائية", category: "egyptian", description: "الكود المصري الرسمي لتصميم وتنفيذ التركيبات الكهربائية.", url: "" },
    { id: "iec-60364", code: "IEC 60364", name: "Low-voltage Electrical Installations", nameAr: "التركيبات الكهربائية منخفضة الجهد", category: "iec", description: "المعيار الدولي الأهم في تصميم وتنفيذ التركيبات الكهربائية.", url: "https://webstore.iec.ch/publication/1877" },
    { id: "iec-60364-5-52", code: "IEC 60364-5-52", name: "Wiring Systems & Cable Selection", nameAr: "أنظمة التمديدات واختيار الكابلات", category: "iec", description: "جداول السعة الحرارية للكابلات ومعاملات التخفيض.", url: "" },
    { id: "iec-60898", code: "IEC 60898-1", name: "Circuit Breakers for Household", nameAr: "القواطع المنزلية MCB", category: "iec", description: "مواصفات القواطع المصغرة للمنازل.", url: "" },
    { id: "iec-60947", code: "IEC 60947", name: "Low-voltage Switchgear", nameAr: "لوحات الجهد المنخفض", category: "iec", description: "مواصفات القواطع الصناعية MCCB و ACB.", url: "" },
    { id: "iec-61008", code: "IEC 61008", name: "Residual Current Devices (RCD)", nameAr: "قواطع التسرب الأرضي", category: "iec", description: "مواصفات قواطع التسرب الأرضي RCCB.", url: "" },
    { id: "nfpa-70", code: "NFPA 70", name: "National Electrical Code (NEC)", nameAr: "الكود الكهربائي الأمريكي", category: "nfpa", description: "الكود الكهربائي الأمريكي الشامل.", url: "" },
    { id: "nfpa-72", code: "NFPA 72", name: "National Fire Alarm Code", nameAr: "كود إنذار الحريق", category: "nfpa", description: "الكود الأمريكي الشامل لأنظمة إنذار الحريق.", url: "" },
    { id: "nfpa-13", code: "NFPA 13", name: "Sprinkler Systems", nameAr: "أنظمة الرشاشات", category: "nfpa", description: "معيار تصميم وتنفيذ أنظمة رشاشات الحريق.", url: "" },
    { id: "nfpa-20", code: "NFPA 20", name: "Fire Pumps", nameAr: "مضخات الحريق", category: "nfpa", description: "مواصفات وتصميم مضخات الحريق.", url: "" },
    { id: "bs-7671", code: "BS 7671", name: "IET Wiring Regulations", nameAr: "لوائح التمديدات الكهربائية البريطانية", category: "bs", description: "المعيار البريطاني للتركيبات الكهربائية.", url: "" },
    { id: "bs-5839", code: "BS 5839-1", name: "Fire Detection and Alarm Systems", nameAr: "أنظمة إنذار الحريق للمباني", category: "bs", description: "المعيار البريطاني لأنظمة إنذار الحريق.", url: "" },
    { id: "ieee-80", code: "IEEE 80", name: "Safety in AC Substation Grounding", nameAr: "سلامة التأريض في محطات AC", category: "ieee", description: "دليل تصميم أنظمة التأريض في محطات القوى.", url: "" },
    { id: "ieee-141", code: "IEEE 141", name: "Electric Power Distribution", nameAr: "توزيع القوى للمصانع", category: "ieee", description: "دليل تصميم أنظمة توزيع القوى في المصانع.", url: "" }
];

/* ========================================
   6. المواصفات
======================================== */
const SPEC_CATEGORIES = [
    { id: "all",      name: "الكل",     icon: "clipboard-list" },
    { id: "cables",   name: "كابلات",   icon: "plug" },
    { id: "breakers", name: "قواطع",    icon: "shield" },
    { id: "panels",   name: "لوحات",    icon: "grid" },
    { id: "lighting", name: "إضاءة",    icon: "lightbulb" }
];

const SPECS = [
    { id: "cable-cu-pvc", name: "كابل نحاس - PVC/PVC", nameEn: "Cu/PVC/PVC Cable", category: "cables", manufacturer: "Elsewedy / Nexans", description: "كابل نحاس مع عزل PVC للاستخدامات الداخلية.", specs: ["الموصل: نحاس مجدول", "العزل: PVC", "الجهد: 0.6/1 kV", "الحرارة: 70°C"] },
    { id: "cable-cu-xlpe", name: "كابل نحاس - XLPE/PVC", nameEn: "Cu/XLPE/PVC Cable", category: "cables", manufacturer: "Elsewedy / Nexans", description: "كابل نحاس مع عزل XLPE يتحمل حرارة أعلى.", specs: ["الموصل: نحاس", "العزل: XLPE", "الجهد: 0.6/1 kV", "الحرارة: 90°C"] },
    { id: "cable-cu-swa", name: "كابل نحاس مسلح - SWA", nameEn: "Cu/XLPE/SWA/PVC Cable", category: "cables", manufacturer: "Elsewedy / Nexans", description: "كابل نحاس مع تسليح سلكي للاستخدام المدفون.", specs: ["الموصل: نحاس", "العزل: XLPE", "التسليح: SWA", "الاستخدام: مدفون"] },
    { id: "mcb-schneider", name: "قاطع مصغر MCB - Schneider", nameEn: "MCB - Schneider iC60N", category: "breakers", manufacturer: "Schneider Electric", description: "قاطع مصغر للدوائر النهائية حتى 63A.", specs: ["التيار: 6-63A", "الأقطاب: 1P-4P", "Icu: 6 kA", "المنحنيات: B, C, D"] },
    { id: "mcb-abb", name: "قاطع مصغر MCB - ABB", nameEn: "MCB - ABB S200", category: "breakers", manufacturer: "ABB", description: "قاطع مصغر من ABB، قدرة قطع 10kA.", specs: ["التيار: 6-63A", "Icu: 10 kA", "المنحنيات: B, C, D, K, Z"] },
    { id: "mccb-schneider", name: "قاطع MCCB - Schneider", nameEn: "MCCB - Schneider NSX", category: "breakers", manufacturer: "Schneider Electric", description: "قاطع صناعي للوحات التوزيع حتى 630A.", specs: ["التيار: 16-630A", "Icu: حتى 100 kA", "الأقطاب: 3P, 4P"] },
    { id: "rcd-schneider", name: "قاطع تسرب أرضي RCD", nameEn: "RCD - Schneider", category: "breakers", manufacturer: "Schneider Electric", description: "قاطع تسرب أرضي 30mA لحماية الأرواح.", specs: ["الحساسية: 30 mA", "التيار: 25-100A", "الأقطاب: 2P, 4P"] },
    { id: "panel-schneider", name: "لوحة توزيع - Schneider Prisma", nameEn: "Distribution Panel - Prisma", category: "panels", manufacturer: "Schneider Electric", description: "لوحة توزيع معيارية IP30/IP54.", specs: ["التيار: حتى 6300A", "IP: IP30 / IP54", "البارات: نحاس مطلي"] },
    { id: "led-panel", name: "وحدة إضاءة LED Panel", nameEn: "LED Panel Light", category: "lighting", manufacturer: "Philips / Opple", description: "وحدة إضاءة LED 600×600 للمكاتب.", specs: ["القدرة: 36W", "التدفق: 3600 lm", "CCT: 3000-6500K", "CRI: >80"] },
    { id: "led-highbay", name: "وحدة إضاءة High Bay", nameEn: "LED High Bay", category: "lighting", manufacturer: "Philips / Cree", description: "وحدة إضاءة LED للارتفاعات العالية.", specs: ["القدرة: 100-200W", "التدفق: 12000-24000 lm", "IP: IP65"] }
];

/* ========================================
   7. المنتجات
======================================== */
const PRODUCT_CATEGORIES = [
    { id: "all",      name: "الكل",     icon: "package" },
    { id: "breakers", name: "قواطع",    icon: "shield" },
    { id: "cables",   name: "كابلات",   icon: "plug" },
    { id: "lighting", name: "إضاءة",    icon: "lightbulb" }
];

const PRODUCTS = [
    { id: "schneider-ic60", name: "قاطع Schneider iC60N", nameEn: "Schneider iC60N", category: "breakers", manufacturer: "Schneider Electric", model: "iC60N", description: "قاطع مصغر حتى 63A (مواصفات عامة، راجع داتاشيت المصنّع)" },
    { id: "schneider-nsx", name: "قاطع Schneider NSX", nameEn: "Schneider NSX", category: "breakers", manufacturer: "Schneider Electric", model: "NSX100-630", description: "قاطع MCCB صناعي حتى 630A (مواصفات عامة، راجع داتاشيت المصنّع)" },
    { id: "abb-s200", name: "قاطع ABB S200", nameEn: "ABB S200", category: "breakers", manufacturer: "ABB", model: "S200", description: "قاطع مصغر حتى 63A (مواصفات عامة، راجع داتاشيت المصنّع)" },
    { id: "elsewedy-xlpe", name: "كابل Elsewedy XLPE", nameEn: "Elsewedy XLPE Cable", category: "cables", manufacturer: "Elsewedy Electric", model: "Cu/XLPE/PVC", description: "كابل نحاس معزول XLPE حتى 90°C (مواصفات عامة، راجع داتاشيت المصنّع)" },
    { id: "nexans-cu", name: "كابل Nexans Cu/PVC", nameEn: "Nexans Cu/PVC Cable", category: "cables", manufacturer: "Nexans", model: "Cu/PVC/PVC", description: "كابل نحاس معزول PVC للاستخدام الداخلي (مواصفات عامة، راجع داتاشيت المصنّع)" },
    { id: "philips-coreline", name: "وحدة إضاءة Philips CoreLine", nameEn: "Philips CoreLine LED", category: "lighting", manufacturer: "Philips", model: "CoreLine", description: "لوحة إضاءة LED 600×600 مم، القدرة والتدفق الضوئي يختلفان حسب الموديل (راجع داتاشيت المصنّع)" },
    { id: "opple-panel", name: "وحدة إضاءة Opple Panel", nameEn: "Opple LED Panel", category: "lighting", manufacturer: "Opple", model: "Slim Panel", description: "لوحة LED 600×600 مم، القدرة حسب الموديل (راجع داتاشيت المصنّع)" }
];

/* ========================================
   8. المحتوى
======================================== */
const CONTENT = [
    { id: "c1", type: "document", title: "IEC 60364 — التركيبات الكهربائية", description: "المعيار الدولي الأهم في تصميم التركيبات الكهربائية.", title_en: "IEC 60364 — Electrical installations", description_en: "The main international standard series for electrical installation design.", url: "https://webstore.iec.ch/publication/1877" },
    { id: "c2", type: "video", title: "شرح قانون أوم بالعربي", description: "شرح مبسط لقانون أوم مع أمثلة عملية.", title_en: "Ohm's law explained in Arabic", description_en: "A simple explanation of Ohm's law with worked examples.", url: "https://www.youtube.com/watch?v=HsLLq6Rm5tU" },
    { id: "c3", type: "program", title: "AutoCAD Electrical", description: "برنامج Autodesk للرسم الكهربائي.", title_en: "AutoCAD Electrical", description_en: "Autodesk software for electrical drawings.", image: "images/prog-autocad.svg", url: "https://www.autodesk.com/products/autocad-electrical" },
    { id: "c4", type: "program", title: "DIALux Evo", description: "برنامج مجاني لتصميم الإضاءة.", title_en: "DIALux Evo", description_en: "Free lighting design software.", url: "https://www.dialux.com/" },
    { id: "c5", type: "program", title: "ETAP", description: "برنامج احترافي لتحليل الأنظمة الكهربائية.", title_en: "ETAP", description_en: "Professional software for electrical power system analysis.", url: "https://etap.com/" },
    { id: "c6", type: "link", title: "Electrical Engineering Portal", description: "أكبر موقع تعليمي للمهندسين الكهربائيين.", title_en: "Electrical Engineering Portal", description_en: "A large learning site for electrical engineers.", url: "https://electrical-engineering-portal.com/" },
    { id: "c10", type: "course", title: "دورة الكلاسيك كنترول المتكاملة", description: "القائمة الكاملة للمهندس رجب نصر على قناته الرسمية: 65 درسًا عن التحكم الكلاسيكي في المحركات (كونتاكتور، ريلاي، دوائر التحكم).", title_en: "Complete Classic Control course", description_en: "Eng. Rajab Nasr's full playlist on his official channel: 65 lessons on classic motor control (contactors, relays, control circuits).", author: "المهندس رجب نصر", author_en: "Eng. Rajab Nasr", lessons: 65, image: "images/prog-automation-studio.png", imageNote: "Automation Studio", url: "https://www.youtube.com/playlist?list=PLahwWCQZbZJi14Glan7QG9nPG1wslqB0u" },
    { id: "c7", type: "course", title: "AutoCAD — دورة التوزيع 2020 (المستوى 1)", description: "قائمة تشغيل من قناة المهندس محمد إمام الرسمية: 8 دروس.", title_en: "AutoCAD — Distribution Course 2020, Level 1", description_en: "Playlist from Eng. Mohamed Emam's official channel: 8 lessons.", author: "المهندس محمد إمام", author_en: "Eng. Mohamed Emam", lessons: 8, image: "images/prog-autocad.svg", url: "https://www.youtube.com/playlist?list=PLxNbro6QtRYv2_pSfuiQB1JNNNG4eK0Ok" },
    { id: "c8", type: "course", title: "AutoCAD — دورة التوزيع 2020 (المستوى 2)", description: "قائمة تشغيل من قناة المهندس محمد إمام الرسمية: 8 دروس.", title_en: "AutoCAD — Distribution Course 2020, Level 2", description_en: "Playlist from Eng. Mohamed Emam's official channel: 8 lessons.", author: "المهندس محمد إمام", author_en: "Eng. Mohamed Emam", lessons: 8, image: "images/prog-autocad.svg", url: "https://www.youtube.com/playlist?list=PLxNbro6QtRYsDmCwmC-1kJ5ci1dMqZVfE" },
    { id: "c13", type: "course", title: "دبلومة التوزيع 2022", description: "قائمة تشغيل دبلومة التوزيع من قناة المهندس محمد إمام الرسمية: 19 فيديو.", title_en: "Distribution Diploma 2022", description_en: "The Distribution Diploma playlist from Eng. Mohamed Emam's official channel: 19 videos.", author: "المهندس محمد إمام", author_en: "Eng. Mohamed Emam", lessons: 19, image: "images/prog-autocad.svg", url: "https://www.youtube.com/playlist?list=PLxNbro6QtRYsFAcXhy9rXoE2y9mJ-iTu9" },
    { id: "c16", type: "course", title: "فيديوهات من الموقع (التوزيع)", description: "قائمة تشغيل من قناة المهندس محمد إمام الرسمية بعنوان «فيديوهات من الموقع (Distribution)»: 24 فيديو.", title_en: "Videos from site (Distribution)", description_en: "Playlist from Eng. Mohamed Emam's official channel titled \"Videos from site (Distribution)\": 24 videos.", author: "المهندس محمد إمام", author_en: "Eng. Mohamed Emam", lessons: 24, image: "images/prog-autocad.svg", url: "https://www.youtube.com/playlist?list=PLxNbro6QtRYtBcOk3Jm-IzC2cMObj4HFY" },
    { id: "c9", type: "course", title: "AutoCAD 2018 للمهندسين الكهربائيين", description: "قائمة تشغيل من قناة A&B Electrical Distribution: 15 فيديو عن أوامر الأوتوكاد المهمة لمهندسي الكهرباء.", title_en: "AutoCAD 2018 for electrical engineers", description_en: "Playlist from the A&B Electrical Distribution channel: 15 videos on AutoCAD commands useful to electrical engineers.", author: "A&B Electrical Distribution", author_en: "A&B Electrical Distribution", lessons: 15, image: "images/prog-autocad.svg", url: "https://www.youtube.com/playlist?list=PLQjw7ig_ZNi1tJMCBPqWhYsGJyycIQk_N" },
    { id: "c14", type: "course", title: "Revit — كورس الريفيت الكهربائي 2024", description: "قائمة تشغيل الريفيت الكهربائي من قناة المهندس محمد إمام الرسمية: 8 دروس.", title_en: "Electrical Revit Course 2024", description_en: "The electrical Revit playlist from Eng. Mohamed Emam's official channel: 8 lessons.", author: "المهندس محمد إمام", author_en: "Eng. Mohamed Emam", lessons: 8, image: "images/prog-revit.svg", url: "https://www.youtube.com/playlist?list=PLxNbro6QtRYv3fDvna8e6fJhOvtrnIlj8" },
    { id: "c17", type: "course", title: "Revit MEP — ميكانيكال وكهرباء (عربي)، مشروع كامل", description: "قائمة تشغيل كاملة من قناة Engineering Academy (BIM Management) للمهندس محمد جمال: 113 فيديو لمشروع BIM كامل بالعربي.", title_en: "Revit MEP Course, Mechanical & Electrical (Arabic), BIM full project", description_en: "Full playlist from the Engineering Academy (BIM Management) channel by Mohamed Gamal: 113 videos, a complete BIM project in Arabic.", author: "Mohamed Gamal · Engineering Academy", author_en: "Mohamed Gamal · Engineering Academy", lessons: 113, image: "images/prog-revit.svg", url: "https://www.youtube.com/playlist?list=PLjD2PC-RU6S8dG6xn_rE_JuG2HVzVaLAj" },
    { id: "c18", type: "course", title: "Revit MEP — ميكانيكال وكهرباء (إنجليزي)، مشروع كامل", description: "النسخة الإنجليزية من نفس الكورس على نفس القناة: 72 فيديو.", title_en: "Revit MEP Course, Mechanical & Electrical (English), BIM full project", description_en: "The English version of the same course on the same channel: 72 videos.", author: "Mohamed Gamal · Engineering Academy", author_en: "Mohamed Gamal · Engineering Academy", lessons: 72, image: "images/prog-revit.svg", url: "https://www.youtube.com/playlist?list=PLjD2PC-RU6S-GoTfv6lM53zGjBXVkXAw7" },
    { id: "c19", type: "course", title: "مكافحة الحريق: كورس Fire Fighting كامل (الجزء 1)", description: "قسم مكافحة الحريق. 14 فيديو. أول محاضرة فيها 137 ألف مشاهدة (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Fire Fighting course, Part 1", description_en: "Fire fighting. 14 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "Ibrahim Lashin (Tera Courses)", author_en: "Ibrahim Lashin (Tera Courses)", lessons: 14, image: "images/domain-firefighting.svg", url: "https://www.youtube.com/playlist?list=PLBisuo9kDWa0EGb8sV41Dn3uqwQmqsiaF" },
    { id: "c20", type: "course", title: "مكافحة الحريق: فاير فايتنج كامل (م. طه أبو النور)", description: "قسم مكافحة الحريق. 11 فيديو. أول محاضرة فيها 82 ألف مشاهدة (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Fire Fighting full course (Eng. Taha Abu El-Nour)", description_en: "Fire fighting. 11 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "مواهب وإبداع", author_en: "مواهب وإبداع", lessons: 11, image: "images/domain-firefighting.svg", url: "https://www.youtube.com/playlist?list=PLi-dGrBVufEStPvEAGMoKvOiuPcdnSy9w" },
    { id: "c21", type: "course", title: "أنظمة مكافحة الحريق (شبكات وصمامات وطلمبات)", description: "قسم مكافحة الحريق. 23 فيديو. إجمالي مشاهدات القائمة 98,888 (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Fire protection systems playlist", description_en: "Fire fighting. 23 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "MCP Engineering Academy", author_en: "MCP Engineering Academy", lessons: 23, image: "images/domain-firefighting.svg", url: "https://www.youtube.com/playlist?list=PLxIyLdQZwkEPwFTcO3wZYThzplvz7KcjA" },
    { id: "c22", type: "course", title: "Fire Alarm System Course: من الأساس للمتقدم", description: "قسم إنذار الحريق. 22 فيديو. إجمالي مشاهدات القائمة 181,137 (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Fire Alarm System Course, basic to advanced", description_en: "Fire alarm. 22 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "Ansari29", author_en: "Ansari29", lessons: 22, image: "images/domain-firealarm.svg", url: "https://www.youtube.com/playlist?list=PL1hai91eKETkR9ZuxxzoYmonJnoBYS69N" },
    { id: "c23", type: "course", title: "كورس تصميم نظام إنذار الحريق", description: "قسم إنذار الحريق. 14 فيديو. إجمالي مشاهدات القائمة 163,707 (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Fire Alarm System Design course", description_en: "Fire alarm. 14 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "Rizk Magdy", author_en: "Rizk Magdy", lessons: 14, image: "images/domain-firealarm.svg", url: "https://www.youtube.com/playlist?list=PL0PDI_fWVcw-F4-SqWP5ujsAS8Hq-yUjo" },
    { id: "c24", type: "course", title: "كورس إنذار الحريق كاملًا (الحساسات والتصميم)", description: "قسم إنذار الحريق. 7 فيديو. أول محاضرة فيها 99 ألف مشاهدة (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Fire Alarm full course (detectors and design)", description_en: "Fire alarm. 7 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "م. محمد مصطفى علي", author_en: "م. محمد مصطفى علي", lessons: 7, image: "images/domain-firealarm.svg", url: "https://www.youtube.com/playlist?list=PLn03TGOawrYjHALdqIbBhm3jDTLmKiDHp" },
    { id: "c25", type: "course", title: "تبريد وتكييف: كورس كامل", description: "قسم التكييف. 76 فيديو. إجمالي مشاهدات القائمة 1,217,971 (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Refrigeration and air conditioning, full course", description_en: "HVAC. 76 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "أحمد خفاجي (رؤية أخرى)", author_en: "أحمد خفاجي (رؤية أخرى)", lessons: 76, image: "images/domain-hvac.svg", url: "https://www.youtube.com/playlist?list=PLYNxifSwVxLaC4binojGtLfrJIUfQv5rP" },
    { id: "c26", type: "course", title: "HVAC كورس كامل", description: "قسم التكييف. 35 فيديو. إجمالي مشاهدات القائمة 365,565 (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "HVAC full course", description_en: "HVAC. 35 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "Ibrahim Lashin (Tera Courses)", author_en: "Ibrahim Lashin (Tera Courses)", lessons: 35, image: "images/domain-hvac.svg", url: "https://www.youtube.com/playlist?list=PL92kQtqBVlOMRnDov2UFQFWsMQbZbVcEZ" },
    { id: "c27", type: "course", title: "HVAC: التكييف المركزي", description: "قسم التكييف. 8 فيديو. أول محاضرة فيها 155 ألف مشاهدة (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Central air conditioning (HVAC) course", description_en: "HVAC. 8 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "Engineering Pioneers", author_en: "Engineering Pioneers", lessons: 8, image: "images/domain-hvac.svg", url: "https://www.youtube.com/playlist?list=PLph3akWRZO9QjdlZzocOxKC_njMM-1rNK" },
    { id: "c28", type: "course", title: "Plumbing: كورس كامل", description: "قسم السباكة. 20 فيديو. إجمالي مشاهدات القائمة 126,582 (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Plumbing full course", description_en: "Plumbing. 20 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "Ibrahim Lashin (Tera Courses)", author_en: "Ibrahim Lashin (Tera Courses)", lessons: 20, image: "images/domain-plumbing.svg", url: "https://www.youtube.com/playlist?list=PL92kQtqBVlOOpJ14xYXTFEnRKbEHe009S" },
    { id: "c29", type: "course", title: "كورس الأعمال الصحية (مياه وصرف)", description: "قسم السباكة. 12 فيديو. أول محاضرة فيها 45 ألف مشاهدة (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Plumbing course (water supply and drainage)", description_en: "Plumbing. 12 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "Eslam Gamil", author_en: "Eslam Gamil", lessons: 12, image: "images/domain-plumbing.svg", url: "https://www.youtube.com/playlist?list=PLpOknmJ06s1svWasNtYZv1vm1EckyufTE" },
    { id: "c30", type: "course", title: "تعليم الكهرباء المنزلية من الصفر", description: "قسم الكهرباء. 40 فيديو. إجمالي مشاهدات القائمة 814,741 (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "House wiring from zero", description_en: "Electrical. 40 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "كهربني شكرا", author_en: "كهربني شكرا", lessons: 40, image: "images/domain-electrical.svg", url: "https://www.youtube.com/playlist?list=PLw_9tHwFQNXLF6ZKvslCwtMvkCQZxhaW1" },
    { id: "c31", type: "course", title: "دورة التمديدات الكهربية", description: "قسم الكهرباء. 20 فيديو. أول محاضرة فيها 199 ألف مشاهدة (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Electrical wiring course", description_en: "Electrical. 20 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "ELEtorial", author_en: "ELEtorial", lessons: 20, image: "images/domain-electrical.svg", url: "https://www.youtube.com/playlist?list=PLAxDCCpR4lyGtgBZ5sA71JnBTtUklpawP" },
    { id: "c32", type: "course", title: "تمديد كهرباء المنازل", description: "قسم الكهرباء. 46 فيديو. إجمالي مشاهدات القائمة 83,520 (كما ظهر على يوتيوب بتاريخ 25-11-2026). مختارة بحسب المشاهدات وكونها كورس كامل، وجودة الشرح لم تُقيَّم بشكل مستقل.", title_en: "Home electrical installation course", description_en: "Electrical. 46 videos. Views as shown on YouTube on 25 Nov 2026. Picked for popularity and full-course structure; teaching quality not independently rated.", author: "Haytham Saeid Electricity", author_en: "Haytham Saeid Electricity", lessons: 46, image: "images/domain-electrical.svg", url: "https://www.youtube.com/playlist?list=PLcQwtvZ2zWn0DklriHjH6Tz2X9QeD9JJB" },
    { id: "c11", type: "course", title: "Revit — التصميم الكهربائي (كيان أكاديمي)", description: "قائمة تشغيل من قناة كيان أكاديمي: 3 فيديوهات عن التصميم الكهربائي بالريفيت.", title_en: "Revit — Electrical Design (Kayan Academy)", description_en: "Playlist from the Kayan Academy channel: 3 videos on electrical design in Revit.", author: "كيان أكاديمي", author_en: "Kayan Academy", lessons: 3, image: "images/prog-revit.svg", url: "https://www.youtube.com/playlist?list=PLq1jPXm0uZf0oy2NtOtnC_iK0rVddPp5N" },
    { id: "c12", type: "course", title: "Revit — النمذجة الكهربائية (كيان أكاديمي)", description: "قائمة تشغيل من قناة كيان أكاديمي: 4 فيديوهات عن النمذجة الكهربائية. الكورس الكامل مدفوع على موقع كيان.", title_en: "Revit — Electrical Modeling (Kayan Academy)", description_en: "Playlist from the Kayan Academy channel: 4 videos on electrical modeling. The full course is paid, on the Kayan site.", author: "كيان أكاديمي", author_en: "Kayan Academy", lessons: 4, image: "images/prog-revit.svg", url: "https://www.youtube.com/playlist?list=PLq1jPXm0uZf18mFdurg68lNWaf0tGBhm0" },
    { id: "c15", type: "course", title: "Revit Electrical — Modeling (الكورس الكامل)", description: "صفحة الكورس الكامل على موقع كيان أكاديمي (مدفوع، السعر يحدده الموقع).", title_en: "Revit Electrical — Modeling (full course)", description_en: "The full course page on the Kayan Academy site (paid; price set by the site).", author: "كيان أكاديمي", author_en: "Kayan Academy", image: "images/prog-revit.svg", url: "https://www.kayan-co.org/courses/revit-electrical-modeling/" },
];

/* ========================================
   Expose to window
======================================== */
window.CATEGORIES = CATEGORIES;
/* أغلفة الأدوات: كل أداة لها صورة واقعية في assets/covers/<id>.webp (نفس صور بطاقات الأرشيف) */
TOOLS.forEach(function(t){ t.img = "assets/covers/v2/" + t.id + ".webp"; });

window.TOOLS = TOOLS;
window.CALCULATORS = CALCULATORS;
window.ENCYCLOPEDIA = ENCYCLOPEDIA;
window.CODE_CATEGORIES = CODE_CATEGORIES;
window.CODES = CODES;
window.SPEC_CATEGORIES = SPEC_CATEGORIES;
window.SPECS = SPECS;
window.PRODUCT_CATEGORIES = PRODUCT_CATEGORIES;
window.PRODUCTS = PRODUCTS;
window.CONTENT = CONTENT;