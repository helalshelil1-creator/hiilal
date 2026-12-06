/* ========================================
   DATA - الحاسبات الهندسية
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
            const I = is3Ph ? P / (Math.sqrt(3) * V * PF) : P / (V * PF);
            return {
                results: [
                    { label: "تيار الحمل I", value: I.toFixed(2), unit: "A" },
                    { label: "القدرة الظاهرة S", value: (P / PF / 1000).toFixed(2), unit: "kVA" }
                ],
                formula: is3Ph ? "I = P / (√3 × V × PF)" : "I = P / (V × PF)",
                steps: [`P = ${P} W`, `V = ${V} V, PF = ${PF}`, `I = ${I.toFixed(2)} A`],
                notes: [],
                references: ["IEC ⁦60364-5⁩-52"]
            };
        }
    },
    {
        id: "voltage-drop-long",
        name: "هبوط الجهد لمسافات طويلة",
        nameEn: "Long-Distance Voltage Drop",
        category: "design",
        icon: "trending-down",
        desc: "هبوط الجهد بمقاومة ومفاعلة الكابل اللي بتدخلها، تقريبي واتجاهي، وأقصى طول مسموح.",
        externalUrl: "calculators/voltage-drop-long.html"
    },
    {
        id: "manning-storm-drain",
        name: "تصريف مياه الأمطار بمعادلة ماننج",
        nameEn: "Storm Drainage (Manning)",
        category: "design",
        icon: "droplet",
        desc: "سعة ماسورة أو قناة بمعامل خشونة وميل تدخلهم، ومقارنتها بالتصريف من الطريقة المنطقية.",
        externalUrl: "calculators/manning-storm-drain.html"
    },
    {
        id: "duct-sizing-detailed",
        name: "تحجيم مجاري الهواء (دكت) — كامل",
        nameEn: "Duct Sizing (Metric, with Friction Loss)",
        category: "mep",
        icon: "wind",
        desc: "مساحة المجرى من التصريف والسرعة اللي بتدخلها، القطر الدائري، أبعاد المستطيل، وفقد الاحتكاك.",
        externalUrl: "calculators/duct-sizing.html"
    },
    {
        id: "water-pipe-friction",
        name: "فقد الضغط في مواسير المياه",
        nameEn: "Water Pipe Friction Loss (Hazen-Williams)",
        category: "mep",
        icon: "droplet",
        desc: "السرعة وفقد الضغط بمعادلة هيزن-وليامز من التصريف والقطر ومعامل C اللي بتدخلهم.",
        externalUrl: "calculators/water-pipe-friction.html"
    },
    {
        id: "pump-sizing",
        name: "قدرة المضخة وعمود الضخ",
        nameEn: "Pump Total Head and Power",
        category: "mep",
        icon: "droplet",
        desc: "عمود الضخ الكلي من الارتفاع الساكن والفقد في الماسورة، وقدرة المضخة والموتور اللي محتاجها.",
        externalUrl: "calculators/pump-sizing.html"
    },
    {
        id: "water-tank-sizing",
        name: "حجم خزان المياه وأبعاده",
        nameEn: "Water Tank Volume and Dimensions",
        category: "mep",
        icon: "droplet",
        desc: "الحجم المطلوب من الاستهلاك اليومي وأيام التخزين واحتياطي الحريق، والعمق من مساحة القاعدة.",
        externalUrl: "calculators/water-tank-sizing.html"
    },
    {
        id: "fire-pump-nfpa20",
        name: "مضخة الحريق — نقطة التشغيل والفحص",
        nameEn: "Fire Pump Operating Point (NFPA 20)",
        category: "mep",
        icon: "flame",
        desc: "نقاط الفحص الثلاثة على منحنى مضخة الحريق من التصريف والعمود المقننين، وقدرة الموتور المطلوبة.",
        externalUrl: "calculators/fire-pump-nfpa20.html"
    },
    {
        id: "pump-pipe-sizing",
        name: "تحجيم ماسورة السحب والطرد",
        nameEn: "Pump Suction and Discharge Pipe Sizing",
        category: "mep",
        icon: "droplet",
        desc: "قطر ماسورة السحب والطرد من التصريف والسرعة القصوى، وأقرب مقاس قياسي والسرعة الفعلية عنده.",
        externalUrl: "calculators/pump-pipe-sizing.html"
    },
    {
        id: "npsh-available",
        name: "NPSH المتاح للمضخة",
        nameEn: "Pump NPSH Available",
        category: "mep",
        icon: "droplet",
        desc: "الضغط المتاح عند فوهة السحب ومقارنته بـNPSH المطلوب من المصنع مع هامش الأمان.",
        externalUrl: "calculators/npsh-available.html"
    },
    {
        id: "expansion-tank",
        name: "حجم خزان التمدد",
        nameEn: "Expansion Tank Volume",
        category: "mep",
        icon: "droplet",
        desc: "حجم خزان التمدد في نظام مغلق من حجم النظام ومعامل التمدد وضغط التعبئة وأقصى ضغط تشغيل.",
        externalUrl: "calculators/expansion-tank.html"
    },
    {
        id: "garage-ventilation",
        name: "تهوية الجراج — التصريف المطلوب",
        nameEn: "Garage Ventilation Airflow",
        category: "mep",
        icon: "wind",
        desc: "تصريف الهواء المطلوب لتهوية الجراج من حجمه وعدد مرات تغيير الهواء، بوحدات مختلفة وعلى المراوح.",
        externalUrl: "calculators/garage-ventilation.html"
    },
    {
        id: "sprinkler-demand",
        name: "تصريف شبكة الرشاشات",
        nameEn: "Sprinkler System Demand",
        category: "mep",
        icon: "flame",
        desc: "تصريف الشبكة من كثافة التصميم ومساحة التشغيل، وعدد الرشاشات وتصريف كل رشاش مع خراطيم الحريق.",
        externalUrl: "calculators/sprinkler-demand.html"
    },
    {
        id: "rainwater-drainage",
        name: "تصريف مياه الأمطار",
        nameEn: "Roof Rainwater Drainage",
        category: "mep",
        icon: "droplet",
        desc: "تصريف السطح بالطريقة العقلانية من المساحة ومعامل الجريان وشدة المطر، وعدد المواسير الرأسية.",
        externalUrl: "calculators/rainwater-drainage.html"
    },
    {
        id: "sump-pump-storage",
        name: "بيارة الصرف — حجم التخزين",
        nameEn: "Sump Pump Storage Volume",
        category: "mep",
        icon: "droplet",
        desc: "الحجم بين تشغيل وإيقاف مضخة البيارة من التصريف الداخل وتصريف المضخة وعدد مرات التشغيل.",
        externalUrl: "calculators/sump-pump-storage.html"
    },
    {
        id: "booster-pump-head",
        name: "عمود الطرد لمضخة رفع المياه",
        nameEn: "Booster Pump Total Head",
        category: "mep",
        icon: "droplet",
        desc: "العمود المطلوب من الارتفاع الساكن وفقد الشبكة والضغط المتبقي، مع فحص الضغط عند أدنى نقطة.",
        externalUrl: "calculators/booster-pump-head.html"
    },
    {
        id: "fuel-tank-sizing",
        name: "سعة خزان الديزل للمولد",
        nameEn: "Generator Fuel Tank Capacity",
        category: "mep",
        icon: "plug",
        desc: "حجم خزان الديزل من استهلاك المولد وساعات التشغيل وأيام الاستقلالية، مع الأمان ومعامل التعبئة.",
        externalUrl: "calculators/fuel-tank-sizing.html"
    },
    {
        id: "mccb-acb-selection",
        name: "اختيار قاطع MCCB / ACB",
        nameEn: "MCCB / ACB Selection",
        category: "power",
        icon: "activity",
        desc: "المقاس القياسي من تيار الحمل، وضبط Ir، وفحص حماية الكابل وقدرة القطع مقابل تيار القصر.",
        externalUrl: "calculators/mccb-acb-selection.html"
    },
    {
        id: "condensate-drain",
        name: "تصريف التكثف (Condensate)",
        nameEn: "Condensate Drain Rate",
        category: "mep",
        icon: "wind",
        desc: "كمية المياه المتكثفة من ملف التبريد من تصريف الهواء وفرق الرطوبة، باللتر في الساعة واليوم.",
        externalUrl: "calculators/condensate-drain.html"
    },
    {
        id: "gas-pipe-sizing",
        name: "تحجيم مواسير الغاز الطبيعي",
        nameEn: "Natural Gas Pipe Sizing",
        category: "mep",
        icon: "flame",
        desc: "السرعة وهبوط الضغط في ماسورة الغاز، وأصغر مقاس قياسي يحقق الهبوط المسموح.",
        externalUrl: "calculators/gas-pipe-sizing.html"
    },
    {
        id: "water-heater-capacity",
        name: "قدرة سخان المياه",
        nameEn: "Water Heater Capacity",
        category: "mep",
        icon: "flame",
        desc: "القدرة المطلوبة لتسخين الكمية المطلوبة في وقت الذروة من فرق الحرارة ووقت التسخين والكفاءة.",
        externalUrl: "calculators/water-heater-capacity.html"
    },
    {
        id: "trench-excavation-quantities",
        name: "كميات الحفر والردم للخنادق",
        nameEn: "Trench Excavation Quantities",
        category: "mep",
        icon: "package",
        desc: "حجم حفر الخندق وحجم الرمل والردم وحجم التراب المفكوك وعدد القلابات من أبعاد الخندق.",
        externalUrl: "calculators/trench-excavation-quantities.html"
    },
    {
        id: "breaker-selectivity",
        name: "التنسيق الانتقائي بين القواطع",
        nameEn: "Breaker Selectivity Check",
        category: "mep",
        icon: "plug",
        desc: "فحص انتقائية القاطع الرئيسي والفرعي من نسبة التيارات وضبط الفصل اللحظي وتيار القصر عند القاطع الفرعي.",
        externalUrl: "calculators/breaker-selectivity.html"
    },
    {
        id: "fire-alarm-detector-spacing",
        name: "تغطية كواشف إنذار الحريق",
        nameEn: "Fire Alarm Detector Spacing",
        category: "mep",
        icon: "flame",
        desc: "عدد الكواشف وتوزيعها على المنطقة من المسافة بين الكواشف وأقصى مساحة تغطية وأقصى بعد عن الحيط.",
        externalUrl: "calculators/fire-alarm-detector-spacing.html"
    },
    {
        id: "septic-tank-sizing",
        name: "حجم خزان التحليل",
        nameEn: "Septic Tank Sizing",
        category: "mep",
        icon: "droplet",
        desc: "حجم الخزان من عدد السكان ومعدل الاستهلاك وزمن الاحتجاز، مع حجم الطمي بين مرات التفريغ.",
        externalUrl: "calculators/septic-tank-sizing.html"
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
            const percent = (Vd / V) * 100;
            const pass = percent <= maxDrop;
            return {
                results: [
                    { label: "الهبوط ΔV", value: Vd.toFixed(2), unit: "V" },
                    { label: "النسبة", value: percent.toFixed(2), unit: "%" },
                    { label: "الحالة", value: pass ? "مقبول ✓" : "مرفوض ✗", unit: "" }
                ],
                formula: "ΔV = (mV/A/m × I × L) / 1000",
                steps: [`ΔV = ${Vd.toFixed(2)} V`, `ΔV% = ${percent.toFixed(2)} %`],
                notes: ["استخدم قيمة mV/A/m الخاصة بالنظام من جدول الكابل (BS 7671 Appendix 4): عمود أحادي الطور للدائرة ذات موصلين، وعمود ثلاثي الأطوار للدائرة الثلاثية. القيمة المجدولة تشمل بالفعل عامل √3 أو 2، فلا يُضرب فيهما مرة ثانية.", pass ? "الهبوط داخل الحد المسموح." : "الهبوط يتجاوز الحد — قلل الطول أو زوّد المقطع."],
                references: ["IEC ⁦60364-5⁩-52", "BS 7671"]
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
            { id: "eff", label: "الكفاءة", unit: "%", type: "number", required: true, min: 1, max: 100, default: 90 },
            { id: "start", label: "طريقة البدء", type: "select", options: [{ value: "dol", label: "مباشر DOL، 6 أضعاف" }, { value: "yd", label: "نجمة/دلتا، 2.5 أضعاف" }, { value: "ss", label: "سوفت ستارت، 3 أضعاف" }] }
        ],
        calculate(v) {
            const P = Number(v.kw) * 1000;
            const V = Number(v.voltage);
            const PF = Number(v.pf);
            const eff = Number(v.eff) / 100;
            if (P <= 0 || V <= 0 || PF <= 0 || PF > 1 || eff <= 0 || eff > 1) return { error: "تحقق" };
            const I = P / (Math.sqrt(3) * V * PF * eff);
            const mult = v.start === "yd" ? 2.5 : v.start === "ss" ? 3 : 6;
            const startName = v.start === "yd" ? "نجمة/دلتا" : v.start === "ss" ? "سوفت ستارت" : "مباشر DOL";
            const ist = I * mult;
            const ir = I * 1.25;
            return {
                results: [
                    { label: "FLC", value: I.toFixed(2), unit: "A" },
                    { label: "تيار البدء (" + startName + "، " + mult + " أضعاف)", value: ist.toFixed(1), unit: "A" },
                    { label: "الحمل الحراري Ir (1.25 × FLC)", value: ir.toFixed(1), unit: "A" },
                    { label: "أقل ضبط مغناطيسي (≥ تيار البدء)", value: String(Math.ceil(ist)), unit: "A" }
                ],
                formula: "I = P / (√3 × V × PF × η) — Istart = mult × I — Ir = 1.25 × I",
                steps: [`I = ${I.toFixed(2)} A`, `Istart = ${mult} × ${I.toFixed(2)} = ${ist.toFixed(1)} A`, `Ir = 1.25 × ${I.toFixed(2)} = ${ir.toFixed(1)} A`],
                notes: ["طريقة البدء بتحدد معامل تيار البدء: مباشر DOL = 6×، نجمة/دلتا = 2.5×، سوفت ستارت = 3×.", "الحمل الحراري Ir = 1.25 × FLC هو أساس اختيار الكابل وضبط الحماية الحرارية، والضبط المغناطيسي لازم يكون أعلى من تيار البدء وإلا هيقطع لحظة التشغيل."],
                references: ["IEC ⁦60034-1⁩"]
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
                steps: [`N = ${N.toFixed(2)}`, `N = ${Math.ceil(N)} (rounded up)`],
                notes: ["التوزيع الفعلي يحتاج برنامج مثل DIALux."],
                references: ["EN ⁦12464-1⁩", "IES"]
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
                results: [{ label: "مقاومة القضيب الواحد", value: R.toFixed(2), unit: "Ω" }],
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
                    `Rooms = ${N}, total area = ${sumA.toFixed(1)} m²`,
                    `Ext: (${g0.ext.toFixed(1)} × ${H} − ${openExt.toFixed(1)}) = ${R.nE.toFixed(1)} m² × ${extL} leaves`,
                    `Int: (${g0.int.toFixed(1)} × ${H} − ${openInt.toFixed(1)}) = ${R.nI.toFixed(1)} m² × ${intL} leaves`,
                    `bricks/m² per leaf = 10000 / ((${l}+${j}) × (${h}+${j})) = ${perLeaf.toFixed(1)}`,
                    `Total = (${R.nE.toFixed(1)}×${extL} + ${R.nI.toFixed(1)}×${intL}) × ${perLeaf.toFixed(1)} = ${fmt(R.bricks)}`
                ].concat(v.unit === "custom" ? [`المقاس الآخر: يظهر في وجه الحائط ${l}×${h} سم، والسمك ${w} سم لكل ورقة`] : []),
                notes: warn.concat((exact ? [] : ["الأطوال المقدّرة: الداخلي = (مجموع محيط الغرف - الخارجي) ÷ 2 بافتراض أن كل حيطة داخلية تفصل غرفتين وأن الغرف تملأ الشقة، ولا تفرق بين المحور والوجه الداخلي للحيطة."
]).concat(
                    (v.unit === "custom" ? [`المقاس الآخر: السمك الفعلي للحيطان الخارجية ${tE.toFixed(1)} سم والداخلية ${tI.toFixed(1)} سم (عرض الوحدة × عدد الأوراق + المونة بين الأوراق). عناوين "نحو 25 سم" و"نحو 12 سم" في الاختيارات تخص الطوب 25×12×6 فقط.`] : []).concat(["الأبواب والشبابيك تُخصم حسب الأعداد التي كتبتها لكل نوع حيطة. لا يوجد توزيع تلقائي.",
                    "الأعمدة والكمرات وسمك الأوراق عند الزوايا غير محسوبة. لورقتين نفترض ورقتين بنفس العدد لكل م².",
                    "الطوب الأحمر والأبيض الجيري هنا بنفس المقاس 25×12×6 سم، فالفرق في السعر والوزن لا في العدد. للبلوك أو السيبوركس اختر مقاس آخر واكتب أبعاد المورد (السيبوركس بمونة رقيقة جداً).",
                    "الكمية للتقدير. اطلب حصراً نهائياً من المهندس أو المقاول قبل الشراء."
                ]))),
                references: ["مقاسات الطوب: alamarmasr.com/brick-standard-sizes-egypt-guide", "عدد الطوب للمتر المربع بيتحسب من أبعاد الوحدة وسماكة المونة، والحاسبة بتعمله من الأرقام اللي بتدخلها.", "هالك ⁦5-10%⁩: alamarmasr.com/brick-quantity-calculation-guide"]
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
            { id: "sRebar", label: "بلاطة: وزن الحديد لكل م³ خرسانة (من جدول الحديد)", unit: "kg/m³", type: "number", min: 0, help: "القيمة من جدول حديد التصميم الإنشائي. الممارسة الشائعة في المباني السكنية بتقع في مدى 80–120 كجم/م³، والقيمة النهائية مسؤولية المصمم." },
            { id: "cN", label: "أعمدة: العدد", type: "number", min: 0, step: 1, help: "العدد من المخطط الإنشائي، وليس تقديراً من المساحة." },
            { id: "cW", label: "أعمدة: العرض", unit: "cm", type: "number", min: 0 },
            { id: "cD", label: "أعمدة: العمق", unit: "cm", type: "number", min: 0 },
            { id: "cH", label: "أعمدة: الارتفاع", unit: "m", type: "number", min: 0 },
            { id: "cRebar", label: "أعمدة: وزن الحديد لكل م³ خرسانة (من جدول الحديد)", unit: "kg/m³", type: "number", min: 0, help: "القيمة من جدول حديد التصميم الإنشائي. الممارسة الشائعة في المباني السكنية بتقع في مدى 80–120 كجم/م³، والقيمة النهائية مسؤولية المصمم." },
            { id: "fN", label: "قواعد: العدد", type: "number", min: 0, step: 1 },
            { id: "fL", label: "قواعد: الطول", unit: "m", type: "number", min: 0 },
            { id: "fW", label: "قواعد: العرض", unit: "m", type: "number", min: 0 },
            { id: "fT", label: "قواعد: السمك", unit: "cm", type: "number", min: 0 },
            { id: "fRebar", label: "قواعد: وزن الحديد لكل م³ خرسانة (من جدول الحديد)", unit: "kg/m³", type: "number", min: 0, help: "القيمة من جدول حديد التصميم الإنشائي. الممارسة الشائعة في المباني السكنية بتقع في مدى 80–120 كجم/م³، والقيمة النهائية مسؤولية المصمم." },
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
            { id: "pCem", label: "سعر شكارة الأسمنت (50 كجم)", unit: "ج.م", type: "number", min: 0 },
            { id: "pSand", label: "سعر م³ الرمل", unit: "ج.م", type: "number", min: 0 },
            { id: "pAgg", label: "سعر م³ الزلط", unit: "ج.م", type: "number", min: 0 },
            { id: "pReady", label: "سعر م³ الخرسانة الجاهزة", unit: "ج.م", type: "number", min: 0 },
            { id: "pRebar", label: "سعر طن الحديد", unit: "ج.م", type: "number", min: 0 },
            { id: "pOther", label: "تكلفة أخرى لكل م³ خرسانة (عمالة، شدة، صب...)", unit: "ج.م", type: "number", min: 0 }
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
            els.forEach(e => { const c = costOf(e); grand += c.t; if (c.p) partial = true; rows.push({ label: `تكلفة ${e.name}${c.p ? " (جزئية، سعر ناقص)" : ""}`, value: fmt(c.t), unit: "ج.م" }); });
            rows.push({ label: partial ? "⚠ إجمالي التكلفة (جزئي: أسعار ناقصة)" : "إجمالي التكلفة", value: fmt(grand), unit: "ج.م" });
            const notes = [
                "كل أبعاد العناصر وعدد الأعمدة والقواعد ووزن الحديد لكل م³ ونسبة الخلط تأتي من التصميم الإنشائي للمهندس. الحاسبة لا تحدد سمك البلاطة ولا عدد الأعمدة ولا التسليح من مساحة الأرض.",
                (typeof MARKET_PRICES !== "undefined" && MARKET_PRICES.items)
                    ? `الأسعار المعبأة مسبقاً متوسط السوق المصري (القاهرة الكبرى) وهي استرشادية — آخر تحديث ${MARKET_PRICES.updated}، المصدر: ${MARKET_PRICES.source.name}. تختلف الأسعار حسب المحافظة والمورد والكمية، فعدّلها بأسعارك الفعلية قبل الاعتماد على الإجمالي.`
                    : "كل الأسعار من إدخالك. لم تُستخدم أسعار سوق.",
                "الحجوم من الأبعاد الصافية ولا تخصم تداخل البلاطة مع الأعمدة أو الكمرات، ولا تشمل الكمرات والسلالم والأسقف الأخرى. اضفها كعناصر منفصلة من المهندس.",
                                "وزن الحديد لكل م³ بيتاخد من جدول حديد التصميم الإنشائي، ولو الرقم صغير جداً راجع الجدول: الشائع في المباني السكنية 80–120 كجم/م³ للخرسانة المسلحة.",
"الخلط بالموقع: الأسمنت = (الحجم المطلوب × معامل الحجم الجاف ÷ مجموع النسب) × نسبة الأسمنت × كثافة الأسمنت. الرمل والزلط بنفس الطريقة بدون الكثافة. المعامل 1.54 والكثافة 1440 قيم شائعة من مصادر ثانوية وتختلف مع المواد الفعلية. الخرسانة الإنشائية تُحدد بتصميم الخلطة وليس بنسبة عامة."
            ];
            if (!ready && partial) notes.unshift("بعض الأسعار غير مكتوبة، فالإجمالي جزئي وليس ميزانية كاملة.");
            return {
                results: rows,
                formula: "V = net dims | Qty = V × waste factor | Steel = V × kg/m³ | Cement = (Qty × dry factor ÷ ratio sum) × cement ratio × density",
                steps: els.map(e => `${({ "البلاطة": "Slab", "الأعمدة": "Columns", "القواعد": "Footings" }[e.name] || "Item")}: ${e.vol.toFixed(3)} m³ × ${e.reb} kg/m³ = ${(e.vol * e.reb).toFixed(1)} kg`).concat([`Total concrete = ${totNet.toFixed(3)} × ${wc.toFixed(2)} = ${totOrder.toFixed(3)} m³`]),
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
        name: "حمل التكييف (تقدير مبدئي)",
        nameEn: "Cooling Load (rule of thumb)",
        category: "mep",
        icon: "wind",
        desc: "تقدير مبدئي للحمل التبريدي بالمتر المربع. لا يغني عن حساب الأحمال التفصيلي.",
        inputs: [
            { id: "area", label: "المساحة المكيّفة", unit: "m²", type: "number", required: true, min: 1 },
            { id: "type", label: "نوع المكان", type: "select", options: [
                { value: "res", label: "سكني (⁦100–200⁩ W/m²)" },
                { value: "hotel", label: "غرف فندقية (120 W/m²)" },
                { value: "office", label: "مكاتب (⁦100–180⁩ W/m²)" },
                { value: "clinic", label: "عيادات/مكاتب طبية (⁦185–190⁩ W/m²)" },
                { value: "restaurant", label: "مطاعم/كافتيريا (350 W/m²)" }
            ]}
        ],
        calculate(v) {
            const A = Number(v.area);
            // [أدنى, نموذجي, أعلى] W/m² من جدول Cooling Load Check Figures (IBSE HK): http://ibse.hk/MEBS6006/CoolingLoadCheckFigures.pdf
            const lf = { res: [100, 150, 200], hotel: [120, 120, 120], office: [100, 150, 180], clinic: [185, 188, 190], restaurant: [350, 350, 350] };
            const f = lf[v.type] || lf.office;
            if (!(A > 0)) return { error: "تحقق من المساحة" };
            const kw = f.map(x => A * x / 1000);
            const tr = kw.map(x => x / 3.517);
            return {
                results: [
                    { label: "الحمل النموذجي", value: kw[1].toFixed(2), unit: "kW" },
                    { label: "الحمل النموذجي", value: tr[1].toFixed(2), unit: "TR" },
                    { label: "المدى (أدنى – أعلى)", value: kw[0].toFixed(2) + " – " + kw[2].toFixed(2), unit: "kW" },
                    { label: "المدى (أدنى – أعلى)", value: tr[0].toFixed(2) + " – " + tr[2].toFixed(2), unit: "TR" }
                ],
                formula: "Q = Area × (W/m²)",
                steps: [`Q = ${A} × ${f[1]} = ${(A * f[1]).toFixed(0)} W (typical)`, `Range = ${f[0]}–${f[2]} W/m²`],
                notes: ["قيم استرشادية للمرحلة المبكرة فقط، والحمل الفعلي يتأثر بالاتجاه والعزل والزجاج والتهوية والأحمال الداخلية. للتصميم النهائي استخدم حساب الأحمال التفصيلي (ASHRAE/HAP)."],
                references: ["Cooling Load Check Figures — IBSE HK (ibse.hk/MEBS6006)", "ASHRAE Handbook — Fundamentals"]
            };
        }
    },
    {
        id: "duct-sizing",
        name: "تحجيم دكت سريع (CFM/بوصة)",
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
                notes: ["السرعة الموصى بها: ⁦1000-1500⁩ fpm للمكاتب"],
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
            const peakFlow = peak / (24 * 3600); // L/day ÷ 86400 s = L/s (متوسط تدفق يوم الذروة، وليس ذروة اللحظة)
            return {
                results: [
                    { label: "الاستهلاك اليومي", value: (daily / 1000).toFixed(2), unit: "m³/day" },
                    { label: "الاستهلاك الأقصى", value: (peak / 1000).toFixed(2), unit: "m³/day" },
                    { label: "متوسط تدفق يوم الذروة", value: peakFlow.toFixed(3), unit: "L/s" }
                ],
                formula: "Q = N × Consumption × Peak Factor",
                steps: [`Q_daily = ${(daily/1000).toFixed(2)} m³/day`, `Q_peak-day = ${(peak/1000).toFixed(2)} m³/day → ${peakFlow.toFixed(3)} L/s (÷ 86400)`],
                notes: ["التدفق اللحظي لتصميم المواسير والمضخات يُحسب بطريقة وحدات التركيب (Fixture Units) وفق الكود المعتمد، وهو أعلى من هذا المتوسط."],
                references: ["IPC", "ASPE"]
            };
        }
    },
    {
        id: "short-circuit",
        name: "تيار القصر وقدرة قطع القاطع",
        nameEn: "Short-Circuit Current & Breaking Capacity",
        category: "protection",
        icon: "zap",
        desc: "تيار القصر من المحول ونهاية الكابل، وقدرة القطع المطلوبة للقاطع، والتحقق الحراري لمقطع الكابل.",
        badge: "NEW",
        inputs: [
            { id: "sn", label: "قدرة المحول", unit: "kVA", type: "number", required: true, min: 25, default: 1000 },
            { id: "uk", label: "معاوقة المحول uk", unit: "%", type: "number", required: true, min: 2, max: 20, step: 0.1, default: 6, help: "من لوحة المحول — 4% و6% هما الشائعان." },
            { id: "u", label: "جهد الجانب المنخفض", unit: "V", type: "number", required: true, min: 100, default: 400, help: "400 للشبكات 380/400، و415 للشبكات 415." },
            { id: "size", label: "مقطع كابل التغذية", unit: "mm²", type: "number", required: true, min: 1, default: 95 },
            { id: "length", label: "طول كابل التغذية", unit: "m", type: "number", required: true, min: 1, default: 30 },
            { id: "material", label: "مادة الموصل", type: "select", options: [{ value: "cu", label: "نحاس Cu" }, { value: "al", label: "ألمنيوم Al" }] },
            { id: "insul", label: "نوع العزل", type: "select", options: [{ value: "pvc", label: "PVC — k=115 (نحاس)" }, { value: "xlpe", label: "XLPE — k=143 (نحاس)" }] },
            { id: "t", label: "زمن فصل العطل", unit: "s", type: "number", required: true, min: 0.01, max: 5, step: 0.01, default: 0.1, help: "الزمن الفعلي من منحنى القاطع عند تيار القصر، وليس الزمن المقنن." }
        ],
        calculate(v) {
            const Sn = Number(v.sn) * 1000;
            const uk = Number(v.uk) / 100;
            const U = Number(v.u);
            const S = Number(v.size);
            const L = Number(v.length);
            const t = Number(v.t);
            const isAl = v.material === "al";
            const k = isAl ? (v.insul === "xlpe" ? 94 : 76) : (v.insul === "xlpe" ? 143 : 115);
            if (!(Sn > 0 && uk > 0 && U > 0 && S > 0 && L > 0 && t > 0)) return { error: "تحقق من القيم المدخلة" };
            const Zt = (U * U * uk) / Sn;
            const rho = isAl ? 0.036 : 0.017241;
            const cF = 1.05;
            const Rc = (rho * L) / S;
            const Xc = 0.00008 * L;
            const Z = Math.sqrt(Rc * Rc + (Zt + Xc) * (Zt + Xc));
            const IscPanel = (cF * U) / (Math.sqrt(3) * Zt) / 1000;
            const IscEnd = (cF * U) / (Math.sqrt(3) * Z) / 1000;
            const minS = (IscEnd * 1000 * Math.sqrt(t)) / k;
            const icuList = [4, 6, 10, 15, 20, 25, 36, 50, 65, 85, 100];
            const icu = icuList.find(x => x >= IscPanel);
            const thermalOK = minS <= S;
            return {
                results: [
                    { label: "تيار القصر عند أطراف المحول", value: IscPanel.toFixed(2), unit: "kA" },
                    { label: "تيار القصر عند نهاية الكابل", value: IscEnd.toFixed(2), unit: "kA" },
                    { label: "أقل قدرة قطع Icu للقاطع", value: icu ? String(icu) : "أكبر من 100", unit: "kA" },
                    { label: "أقل مقطع للتحمل الحراري", value: minS.toFixed(1), unit: "mm²" },
                    { label: "حالة المقطع الحالي", value: thermalOK ? "كافٍ ✓" : "غير كافٍ ✗", unit: "" }
                ],
                formula: "Isc = c·U / (√3 × Z) — Z = √(R² + (Zt + Xc)²) — S ≥ Isc·√t / k",
                steps: [
                    "Zt = (U² × uk) / Sn = " + Zt.toFixed(4) + " Ω",
                    "R = " + Rc.toFixed(4) + " Ω ، X = Zt + Xc = " + (Zt + Xc).toFixed(4) + " Ω ، Z = " + Z.toFixed(4) + " Ω",
                    "Isc = " + cF + " × " + U + " / (√3 × " + Z.toFixed(4) + ") = " + (IscEnd * 1000).toFixed(0) + " A",
                    "k²S² = " + Math.pow(k * S, 2).toExponential(2) + " ≥ I²t = " + (Math.pow(IscEnd * 1000, 2) * t).toExponential(2)
                ],
                notes: [
                    "تحديث: المعاوقة بقت بتتجمع جمع اتجاهي √(R² + (Zt+Xc)²) بدل الجمع العددي، والمقاومية 0.017241 أوم·مم²/م عند 20°م، ومضاف معامل الجهد c = 1.05 وفق IEC 60909. القيم القديمة كانت أقل من الحقيقي بنسبة كبيرة، فمينفعش تعتمد على أرقام محفوظة من قبل التحديث.",
                    "حساب مبسّط وفق IEC 60909: لا يشمل مساهمة الموتورات ولا مقاومة شبكة التغذية، ومناسب للتقدير واختيار Icu المبدئي.",
                    "تيار القصر في الواقع قد يزيد ⁦10–20%⁩ في الكابلات الكبيرة بسبب نسبة X/R؛ استخدم برنامج الحساب في التصميم النهائي.",
                    "قدرة القطع Icu للقاطع يجب أن تكون ≥ تيار القصر عند نقطة التركيب، وتحقق كذلك من Ics (قدرة القطع التشغيلية) وIcm (التحمل الديناميكي).",
                    "التحقق الحراري: k²S² ≥ I²t. قيمة k من IEC ⁦60364-4⁩-43: نحاس PVC 115، نحاس XLPE 143، ألمنيوم PVC 76، ألمنيوم XLPE 94."
                ],
                references: ["IEC 60909", "IEC ⁦60364-4⁩-43", "IEC ⁦60947-2⁩"]
            };
        }
    },
    {
        id: "transformer-sizing",
        name: "اختيار قدرة المحول",
        nameEn: "Transformer Sizing",
        category: "design",
        icon: "layers",
        desc: "قدرة المحول المطلوبة من الحمل المتصل ومعامل الطلب والهامش المستقبلي، مع نسبة التحميل وتيار القصر.",
        badge: "NEW",
        inputs: [
            { id: "load", label: "الحمل المتصل", unit: "kW", type: "number", required: true, min: 1, default: 600 },
            { id: "df", label: "معامل الطلب", unit: "%", type: "number", required: true, min: 10, max: 100, default: 80, help: "نسبة الحمل الفعلي إلى المتصل — ⁦70–85%⁩ للمباني الإدارية والسكنية." },
            { id: "pf", label: "معامل القدرة", type: "number", required: true, min: 0.5, max: 1, step: 0.01, default: 0.85 },
            { id: "growth", label: "هامش مستقبلي", unit: "%", type: "number", required: true, min: 0, max: 100, default: 20 },
            { id: "u", label: "جهد الجانب المنخفض", unit: "V", type: "number", required: true, min: 100, default: 400 },
            { id: "uk", label: "معاوقة المحول uk", unit: "%", type: "number", required: true, min: 2, max: 20, step: 0.1, default: 6 }
        ],
        calculate(v) {
            const load = Number(v.load);
            const df = Number(v.df) / 100;
            const pf = Number(v.pf);
            const growth = Number(v.growth) / 100;
            const U = Number(v.u);
            const uk = Number(v.uk) / 100;
            if (!(load > 0 && df > 0 && pf > 0 && U > 0 && uk > 0)) return { error: "تحقق من القيم المدخلة" };
            const demand = load * df;
            const kva = (demand / pf) * (1 + growth);
            const ratings = [100, 160, 250, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000];
            const chosen = ratings.find(r => r >= kva);
            const loading = chosen ? (kva / chosen) * 100 : 0;
            const IFL = chosen ? (chosen * 1000) / (Math.sqrt(3) * U) : 0;
            const Isc = chosen ? (chosen * 1000) / (Math.sqrt(3) * U * uk) / 1000 : 0;
            return {
                results: [
                    { label: "الحمل التصميمي", value: demand.toFixed(0), unit: "kW" },
                    { label: "القدرة المطلوبة", value: kva.toFixed(1), unit: "kVA" },
                    { label: "المحول المقترح", value: chosen ? String(chosen) : "أكبر من 2500", unit: "kVA" },
                    { label: "نسبة التحميل", value: chosen ? loading.toFixed(0) : "—", unit: "%" },
                    { label: "تيار الحمل الكامل", value: IFL.toFixed(0), unit: "A" },
                    { label: "تيار القصر المتوقع", value: Isc.toFixed(1), unit: "kA" }
                ],
                formula: "kVA = (Load × DF / PF) × (1 + Growth)",
                steps: [
                    "Demand = " + load + " × " + (df * 100).toFixed(0) + "% = " + demand.toFixed(0) + " kW",
                    "kVA = " + demand.toFixed(0) + " / " + pf + " × " + (1 + growth).toFixed(2) + " = " + kva.toFixed(1) + " kVA",
                    "Next standard size = " + (chosen || "—") + " kVA"
                ],
                notes: [
                    "المقاسات القياسية المستخدمة: ⁦100، 160، 250، 315، 400، 500، 630، 800، 1000، 1250، 1600، 2000، 2500 kVA⁩ (IEC 60076).",
                    "نسبة تحميل أعلى من 85% لا تترك مجالًا للاحتياطي — اختر المقاس الأعلى إن كان الحمل قابلًا للزيادة.",
                    "المحولات تحتاج تخفيض قدرة عند درجات حرارة عالية أو تركيب في غرفة غير جيدة التهوية — راجع داتاشيت المصنع.",
                    "الأحمال غير الخطية (VFD، UPS، إضاءة LED) تحتاج محولًا بعامل K مناسب أو تكبير القدرة ⁦10–15%⁩."
                ],
                references: ["IEC 60076", "IEC ⁦60364-5⁩-52"]
            };
        }
    },
    {
        id: "generator-sizing",
        name: "اختيار المولد وبدء الموتور",
        nameEn: "Generator Sizing & Motor Starting",
        category: "design",
        icon: "activity",
        desc: "قدرة المولد المطلوبة للحمل المستقر ولبدء أكبر موتور، وهبوط الجهد المتوقع عند البدء.",
        badge: "NEW",
        inputs: [
            { id: "steady", label: "الحمل المستقر", unit: "kW", type: "number", required: true, min: 0, default: 200, help: "إجمالي الأحمال التي تعمل معًا بعد بدء الموتورات." },
            { id: "pf", label: "معامل القدرة", type: "number", required: true, min: 0.5, max: 1, step: 0.01, default: 0.8 },
            { id: "motor", label: "قدرة أكبر موتور", unit: "kW", type: "number", required: true, min: 0.1, default: 45 },
            { id: "motorPf", label: "معامل قدرة الموتور", type: "number", required: true, min: 0.5, max: 1, step: 0.01, default: 0.85 },
            { id: "motorEff", label: "كفاءة الموتور", unit: "%", type: "number", required: true, min: 50, max: 100, default: 92 },
            { id: "start", label: "طريقة البدء", type: "select", options: [{ value: "dol", label: "مباشر DOL — 6× التيار" }, { value: "sd", label: "نجمة/دلتا — 2.5×" }, { value: "soft", label: "Soft Starter — 3×" }, { value: "vfd", label: "VFD (عاكس) — 1.5×" }] },
            { id: "u", label: "الجهد", unit: "V", type: "number", required: true, min: 100, default: 400 },
            { id: "dip", label: "أقصى هبوط جهد مسموح", unit: "%", type: "number", required: true, min: 5, max: 40, default: 15, help: "15% حد شائع عند بدء الموتور؛ 10% لو فيه أحمال حساسة." },
            { id: "xd", label: "معاوقة المولد X″d", unit: "pu", type: "number", required: true, min: 0.05, max: 0.4, step: 0.01, default: 0.18, help: "من داتاشيت المولد — ⁦0.10–0.20⁩ للمولدات القياسية." }
        ],
        calculate(v) {
            const steady = Number(v.steady);
            const pf = Number(v.pf);
            const motor = Number(v.motor);
            const motorPf = Number(v.motorPf);
            const motorEff = Number(v.motorEff) / 100;
            const U = Number(v.u);
            const dip = Number(v.dip) / 100;
            const xd = Number(v.xd);
            const factors = { dol: 6, sd: 2.5, soft: 3, vfd: 1.5 };
            const factor = factors[v.start] || 6;
            if (!(motor > 0 && pf > 0 && motorPf > 0 && motorEff > 0 && U > 0 && dip > 0 && xd > 0)) return { error: "تحقق من القيم المدخلة" };
            const FLC = (motor * 1000) / (Math.sqrt(3) * U * motorPf * motorEff);
            const startKVA = (factor * FLC * Math.sqrt(3) * U) / 1000;
            const genStart = (xd * startKVA) / dip;
            const genSteady = (steady / pf) * 1.1;
            const required = Math.max(genStart, genSteady);
            const ratings = [20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600];
            const chosen = ratings.find(r => r >= required);
            const dipActual = chosen ? (xd * startKVA / chosen) * 100 : 0;
            const engineKW = chosen ? chosen * 0.8 : 0;
            return {
                results: [
                    { label: "تيار الحمل الكامل للموتور", value: FLC.toFixed(1), unit: "A" },
                    { label: "قدرة البدء (kVA)", value: startKVA.toFixed(0), unit: "kVA" },
                    { label: "المولد المطلوب للبدء", value: genStart.toFixed(0), unit: "kVA" },
                    { label: "المولد المطلوب للحمل", value: genSteady.toFixed(0), unit: "kVA" },
                    { label: "المولد المقترح", value: chosen ? String(chosen) : "أكبر من 1600", unit: "kVA" },
                    { label: "هبوط الجهد عند البدء", value: chosen ? dipActual.toFixed(1) : "—", unit: "%" },
                    { label: "أقل قدرة محرك ديزل", value: engineKW ? engineKW.toFixed(0) : "—", unit: "kW" }
                ],
                formula: "kVA_gen ≥ X″d × S_start / ΔV — I_start = factor × I_FL",
                steps: [
                    "I_FL = " + motor + "×1000 / (√3 × " + U + " × " + motorPf + " × " + motorEff.toFixed(2) + ") = " + FLC.toFixed(1) + " A",
                    "S_start = " + factor + " × " + FLC.toFixed(1) + " × √3 × " + U + " = " + startKVA.toFixed(0) + " kVA",
                    "kVA (start) = " + xd + " × " + startKVA.toFixed(0) + " / " + (dip * 100).toFixed(0) + "% = " + genStart.toFixed(0) + " kVA",
                    "kVA (steady) = " + steady + " / " + pf + " × 1.1 = " + genSteady.toFixed(0) + " kVA"
                ],
                notes: [
                    "قانون هبوط الجهد تقريبي: ΔV ≈ X″d × (S_start / S_gen) — بدون حساب الأحمال الأخرى المصاحبة للبدء.",
                    "ابدأ أكبر موتور أولًا ثم شغّل الباقي بالتتابع؛ بدء موتورين معًا يضاعف قدرة البدء المطلوبة.",
                    "Soft starter وVFD يقللان قدرة البدء بشكل كبير — راجع منحنى البدء الفعلي من داتاشيت الجهاز.",
                    "قدرة محرك الديزل يجب ألا تقل عن 0.8 × kVA المولد تقريبًا، مع مراعاة تصنيفات ISO 8528 (PRP/COP) والارتفاع ودرجة الحرارة.",
                    "هبوط 15% مقبول لمعظم الأحمال؛ لو فيه PLC أو أجهزة حساسة استخدم حدًا 10% أو أضف مثبت جهد."
                ],
                references: ["ISO 8528", "IEC 60034", "IEEE 141"]
            };
        }
    },
    {
        id: "cable-derating",
        name: "معاملات تخفيض سعة الكابل",
        nameEn: "Cable Derating Factors",
        category: "design",
        icon: "trending-down",
        desc: "تطبيق معاملات الحرارة والتجميع والعزل الحراري على سعة الكابل، وحساب السعة الأساسية المطلوبة.",
        badge: "NEW",
        inputs: [
            { id: "ib", label: "تيار التصميم Ib", unit: "A", type: "number", required: true, min: 0.1, default: 100 },
            { id: "iz", label: "سعة الكابل الأساسية Iz", unit: "A", type: "number", required: true, min: 0.1, default: 130, help: "من جدول المصنع أو الكود لدائرة واحدة بحرارة 30°م — قبل أي تخفيض." },
            { id: "insul", label: "نوع العزل", type: "select", options: [{ value: "pvc", label: "PVC — 70°م" }, { value: "xlpe", label: "XLPE — 90°م" }] },
            { id: "ambient", label: "حرارة المحيط التصميمية", unit: "°م", type: "number", required: true, min: 20, max: 60, default: 40, help: "استخدم أعلى حرارة متوقعة: ⁦45–50⁩°م في غرف الماكينات والأسطح في مصر." },
            { id: "circuits", label: "عدد الدوائر المجمعة", type: "number", required: true, min: 1, max: 9, default: 1 },
            { id: "insulation", label: "الكابل ملامس لعزل حراري؟", type: "select", options: [{ value: "no", label: "لا" }, { value: "yes", label: "نعم — Ci = 0.75" }] }
        ],
        calculate(v) {
            const Ib = Number(v.ib);
            const Iz = Number(v.iz);
            const amb = Number(v.ambient);
            const n = Math.round(Number(v.circuits));
            const pvc = { 25: 1.03, 30: 1.0, 35: 0.94, 40: 0.87, 45: 0.79, 50: 0.71, 55: 0.61, 60: 0.50 };
            const xlpe = { 25: 1.02, 30: 1.0, 35: 0.96, 40: 0.91, 45: 0.87, 50: 0.82, 55: 0.76, 60: 0.71 };
            const table = v.insul === "xlpe" ? xlpe : pvc;
            const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
            let Ca;
            if (amb <= keys[0]) Ca = table[keys[0]];
            else if (amb >= keys[keys.length - 1]) Ca = table[keys[keys.length - 1]];
            else {
                for (let i = 0; i < keys.length - 1; i++) {
                    if (amb >= keys[i] && amb <= keys[i + 1]) {
                        const t = (amb - keys[i]) / (keys[i + 1] - keys[i]);
                        Ca = table[keys[i]] + t * (table[keys[i + 1]] - table[keys[i]]);
                        break;
                    }
                }
            }
            const group = { 1: 1.0, 2: 0.8, 3: 0.7, 4: 0.65, 5: 0.6, 6: 0.57, 7: 0.54, 8: 0.52, 9: 0.5 };
            const Cg = group[Math.min(Math.max(n, 1), 9)];
            const Ci = v.insulation === "yes" ? 0.75 : 1.0;
            if (!(Ib > 0 && Iz > 0 && amb > 0)) return { error: "تحقق من القيم المدخلة" };
            const total = Ca * Cg * Ci;
            const corrected = Iz * total;
            const required = Ib / total;
            const ok = corrected >= Ib;
            return {
                results: [
                    { label: "معامل الحرارة Ca", value: Ca.toFixed(2), unit: "" },
                    { label: "معامل التجميع Cg", value: Cg.toFixed(2), unit: "" },
                    { label: "معامل العزل الحراري Ci", value: Ci.toFixed(2), unit: "" },
                    { label: "المعامل الكلي", value: total.toFixed(3), unit: "" },
                    { label: "السعة بعد التخفيض", value: corrected.toFixed(1), unit: "A" },
                    { label: "أقل Iz أساسية مطلوبة", value: required.toFixed(1), unit: "A" },
                    { label: "الحالة", value: ok ? "الكابل كافٍ ✓" : "الكابل غير كافٍ ✗", unit: "" }
                ],
                formula: "Iz' = Iz × Ca × Cg × Ci ≥ Ib",
                steps: [
                    "Ca @ " + amb + "°C (" + (v.insul === "xlpe" ? "XLPE" : "PVC") + ") = " + Ca.toFixed(2),
                    "Cg for " + n + " circuits = " + Cg.toFixed(2),
                    "Iz' = " + Iz + " × " + total.toFixed(3) + " = " + corrected.toFixed(1) + " A",
                    "Required: Iz >= " + Ib + " / " + total.toFixed(3) + " = " + required.toFixed(1) + " A"
                ],
                notes: [
                    "المعاملات من BS 7671: الجدول 4B1 (حرارة المحيط في الهواء) والجدول 4C1 (تجميع الدوائر) — وهي القيم المستخدمة في الكود المصري والممارسة الشائعة.",
                    "السعة الأساسية Iz يجب أن تكون من جدول المصنع أو الكود لطريقة التركيب الفعلية (هواء، مواسير، مدفون، صينية) — لكل طريقة جدولها.",
                    "الكابلات المدفونة في الأرض لها معاملات حرارة تربة ومعاملات مقاومة حرارية مختلفة (لا تستخدم هذا الجدول لها).",
                    "لو النتيجة غير كافية: كبّر المقطع، أو قلل عدد الدوائر في المسار، أو حسّن التهوية — ولا تعتمد على تخمين."
                ],
                references: ["BS 7671 Table 4B1", "BS 7671 Table 4C1", "IEC ⁦60364-5⁩-52"]
            };
        }
    },
    {
        id: "earth-fault-loop",
        name: "أقصى طول دائرة وفصل العطل",
        nameEn: "Earth Fault Loop & Max Circuit Length",
        category: "protection",
        icon: "shield",
        desc: "أقصى طول مسموح للدائرة حتى يفصل القاطع تيار العطل الأرضي في الزمن المطلوب، وفق منحنى القاطع.",
        badge: "NEW",
        inputs: [
            { id: "u0", label: "جهد الطور U0", unit: "V", type: "number", required: true, min: 100, default: 230 },
            { id: "ze", label: "معاوقة مصدر الأرضي Ze", unit: "Ω", type: "number", required: true, min: 0.01, step: 0.01, default: 0.35, help: "من المحول/المصدر — 0.35Ω شائع في TN-C-S." },
            { id: "size", label: "مقطع موصل الطور", unit: "mm²", type: "number", required: true, min: 0.5, default: 2.5 },
            { id: "cpc", label: "مقطع موصل الحماية", unit: "mm²", type: "number", required: true, min: 0.5, default: 2.5 },
            { id: "in", label: "تيار القاطع المقنن In", unit: "A", type: "number", required: true, min: 1, default: 16 },
            { id: "curve", label: "منحنى القاطع", type: "select", options: [{ value: "b", label: "B — 5×In" }, { value: "c", label: "C — 10×In" }, { value: "d", label: "D — 20×In" }] },
            { id: "length", label: "طول الدائرة الفعلي", unit: "m", type: "number", required: true, min: 0.1, default: 30 }
        ],
        calculate(v) {
            const U0 = Number(v.u0);
            const Ze = Number(v.ze);
            const S = Number(v.size);
            const Scpc = Number(v.cpc);
            const In = Number(v.in);
            const L = Number(v.length);
            const mult = v.curve === "d" ? 20 : v.curve === "c" ? 10 : 5;
            if (!(U0 > 0 && Ze > 0 && S > 0 && Scpc > 0 && In > 0 && L > 0)) return { error: "تحقق من القيم المدخلة" };
            const Ia = mult * In;
            const maxZs = (0.95 * U0) / Ia;
            const rPerM = 0.0225 * (1 / S + 1 / Scpc);
            const maxLen = (maxZs - Ze) / rPerM;
            const ok = L <= maxLen;
            const zsActual = Ze + rPerM * L;
            return {
                results: [
                    { label: "تيار الفصل Ia", value: Ia.toFixed(0), unit: "A" },
                    { label: "أقصى معاوقة Zs", value: maxZs.toFixed(3), unit: "Ω" },
                    { label: "مقاومة المتر (R1+R2)", value: rPerM.toFixed(4), unit: "Ω/m" },
                    { label: "أقصى طول للدائرة", value: maxLen > 0 ? maxLen.toFixed(0) : "0", unit: "m" },
                    { label: "Zs عند الطول الفعلي", value: zsActual.toFixed(3), unit: "Ω" },
                    { label: "الحالة", value: ok ? "الطول مسموح ✓" : "الطول كبير ✗ — استخدم RCD", unit: "" }
                ],
                formula: "Zs = 0.95·U0 / Ia ≤ Ze + (R1+R2)·L",
                steps: [
                    "Ia = " + mult + " × " + In + " = " + Ia + " A",
                    "Zs_max = 0.95 × " + U0 + " / " + Ia + " = " + maxZs.toFixed(3) + " Ω",
                    "R1+R2 per m = 0.0225 × (1/" + S + " + 1/" + Scpc + ") = " + rPerM.toFixed(4) + " Ω/m",
                    "L_max = (" + maxZs.toFixed(3) + " − " + Ze + ") / " + rPerM.toFixed(4) + " = " + (maxLen > 0 ? maxLen.toFixed(0) : 0) + " m"
                ],
                notes: [
                    "عامل 0.95 هو Cmin وفق IEC ⁦60364-4⁩-41 (أسوأ حالة جهد).",
                    "المقاومة محسوبة عند حرارة التشغيل (ρ=0.0225 Ω·mm²/m للنحاس). للألمنيوم استخدم 0.036.",
                    "لو الطول أكبر من المسموح: قلل تيار القاطع، كبّر المقطع، أو استخدم RCD بتيار 30mA للحماية من الصعق (لا يعفي من فصل العطل).",
                    "في أنظمة TT يجب استخدام RCD دائمًا؛ هذه الحاسبة لأنظمة TN (TN-S / TN-C-S)."
                ],
                references: ["IEC ⁦60364-4⁩-41", "BS 7671 — 411"]
            };
        }
    }
    ,{
        id: "pipe-friction-hw",
        name: "فقد الضغط في المواسير (هازن-ويليامز)",
        nameEn: "Pipe Friction Loss (Hazen-Williams)",
        category: "mep",
        icon: "droplet",
        desc: "فقد الضغط والسرعة في ماسورة مياه من التصرف والقطر والطول.",
        inputs: [
            { id: "flow", label: "التصرف", unit: "L/s", type: "number", required: true, min: 0.001 },
            { id: "dia", label: "القطر الداخلي", unit: "mm", type: "number", required: true, min: 5 },
            { id: "len", label: "الطول المكافئ", unit: "m", type: "number", required: true, min: 0.1 },
            { id: "c", label: "معامل C للماسورة (من بيانات المصنّع)", unit: "", type: "number", required: true, min: 40, max: 160 }
        ],
        calculate(v) {
            const Q = Number(v.flow) / 1000, d = Number(v.dia) / 1000, L = Number(v.len), C = Number(v.c);
            if (!(Q > 0 && d > 0 && L > 0 && C > 0)) return { error: "تحقق من القيم" };
            const hf = 10.67 * L * Math.pow(Q, 1.852) / (Math.pow(C, 1.852) * Math.pow(d, 4.87));
            const per100 = hf / L * 100;
            const vel = Q / (Math.PI * d * d / 4);
            return {
                results: [
                    { label: "فقد الضغط hf", value: hf.toFixed(2), unit: "m" },
                    { label: "فقد الضغط بالكيلوباسكال", value: (hf * 9.81).toFixed(1), unit: "kPa" },
                    { label: "الفقد لكل 100 متر", value: per100.toFixed(2), unit: "m" },
                    { label: "السرعة", value: vel.toFixed(2), unit: "m/s" }
                ],
                formula: "hf = 10.67 · L · Q^1.852 / (C^1.852 · d^4.87)",
                steps: [`Q = ${Q.toFixed(5)} m³/s ، d = ${d.toFixed(3)} m`, `hf = ${hf.toFixed(2)} m`],
                notes: ["المعادلة تفترض مياه عند درجة حرارة عادية. قيمة C تؤخذ من بيانات المصنّع لنوع الماسورة وعمرها.", "السرعة المسموحة وحدود الفقد تؤخذ من الكود أو مواصفات المشروع."],
                references: ["Hazen-Williams (SI)"]
            };
        }
    }
    ,{
        id: "sprinkler-k-factor",
        name: "تصرف الرشاش وضغطه (معامل K)",
        nameEn: "Sprinkler Flow & Pressure (K-factor)",
        category: "mep",
        icon: "droplet",
        desc: "حساب تصرف الرشاش من الضغط أو الضغط المطلوب لتصرف معين.",
        inputs: [
            { id: "mode", label: "المطلوب", type: "select", options: [{ value: "q", label: "التصرف من الضغط" }, { value: "p", label: "الضغط من التصرف" }] },
            { id: "k", label: "معامل K للرشاش (من الكتالوج)", unit: "L/min/bar^0.5", type: "number", required: true, min: 0.1 },
            { id: "val", label: "القيمة المعروفة (الضغط بار أو التصرف L/min)", unit: "", type: "number", required: true, min: 0.001 }
        ],
        calculate(v) {
            const K = Number(v.k), x = Number(v.val);
            if (!(K > 0 && x > 0)) return { error: "تحقق من القيم" };
            if (v.mode === "p") {
                const P = Math.pow(x / K, 2);
                return { results: [{ label: "الضغط المطلوب P", value: P.toFixed(2), unit: "bar" }], formula: "P = (Q / K)²", steps: [`P = (${x} / ${K})² = ${P.toFixed(2)} bar`], notes: ["قيمة K تؤخذ من كتالوج الرشاش المعتمد بنفس وحدات L/min وbar."], references: ["Q = K·√P"] };
            }
            const Q = K * Math.sqrt(x);
            return { results: [{ label: "التصرف Q", value: Q.toFixed(1), unit: "L/min" }, { label: "التصرف", value: (Q / 60).toFixed(2), unit: "L/s" }], formula: "Q = K · √P", steps: [`Q = ${K} × √${x} = ${Q.toFixed(1)} L/min`], notes: ["قيمة K تؤخذ من كتالوج الرشاش المعتمد بنفس وحدات L/min وbar."], references: ["Q = K·√P"] };
        }
    }
    ,{
        id: "pump-power",
        name: "قدرة المضخة والموتور",
        nameEn: "Pump Hydraulic, Shaft & Motor Power",
        category: "mep",
        icon: "droplet",
        desc: "القدرة الهيدروليكية وقدرة عمود المضخة والقدرة الكهربائية من التصرف والرفع والكفاءات اللي بتدخلها.",
        inputs: [
            { id: "q", label: "التصرف", unit: "L/s", type: "number", required: true, min: 0.001 },
            { id: "h", label: "الرفع الكلي (TDH)", unit: "m", type: "number", required: true, min: 0.01 },
            { id: "rho", label: "كثافة السائل", unit: "kg/m³", type: "number", required: true, min: 1 },
            { id: "ep", label: "كفاءة المضخة (من منحنى المصنّع)", unit: "%", type: "number", required: true, min: 1, max: 100 },
            { id: "em", label: "كفاءة الموتور (من الكتالوج)", unit: "%", type: "number", required: true, min: 1, max: 100 }
        ],
        calculate(v) {
            const Q = Number(v.q), H = Number(v.h), rho = Number(v.rho), ep = Number(v.ep), em = Number(v.em);
            if (!(Q > 0 && H > 0 && rho > 0 && ep > 0 && ep <= 100 && em > 0 && em <= 100)) return { error: "تحقق من القيم (الكفاءة بين 1 و100)" };
            const g = 9.81, ph = rho * g * (Q / 1000) * H / 1000, ps = ph / (ep / 100), pe = ps / (em / 100);
            return {
                results: [
                    { label: "القدرة الهيدروليكية", value: ph.toFixed(2), unit: "kW" },
                    { label: "قدرة عمود المضخة", value: ps.toFixed(2), unit: "kW" },
                    { label: "القدرة الكهربائية المسحوبة", value: pe.toFixed(2), unit: "kW" }
                ],
                formula: "P = ρ · g · Q · H / (ηp · ηm)",
                steps: [`Ph = ${rho} × 9.81 × ${(Q / 1000).toFixed(5)} × ${H} / 1000 = ${ph.toFixed(2)} kW`, `Ps = ${ph.toFixed(2)} / ${(ep / 100).toFixed(2)} = ${ps.toFixed(2)} kW`, `Pe = ${ps.toFixed(2)} / ${(em / 100).toFixed(2)} = ${pe.toFixed(2)} kW`],
                notes: ["الرفع الكلي والكفاءات بتتاخد من منحنى المضخة وكتالوج الموتور. قدرة الموتور المختارة تضاف لها هامش حسب المواصفة."],
                references: ["P = ρ·g·Q·H"]
            };
        }
    }
    ,{
        id: "water-tank-capacity",
        name: "سعة خزان المياه ومدة التخزين",
        nameEn: "Water Tank Capacity & Storage Days",
        category: "mep",
        icon: "droplet",
        desc: "حجم الخزان المستطيل أو الدائري بعمق المياه الفعلي، وعدد أيام التخزين من الاستهلاك اليومي اللي بتدخله.",
        inputs: [
            { id: "shape", label: "شكل الخزان", type: "select", options: [{ value: "rect", label: "مستطيل" }, { value: "cyl", label: "أسطواني" }] },
            { id: "a", label: "الطول (للمستطيل) أو القطر الداخلي (للأسطواني)", unit: "m", type: "number", required: true, min: 0.01 },
            { id: "b", label: "العرض (للمستطيل فقط، سيبه فاضي للأسطواني)", unit: "m", type: "number", required: false, min: 0 },
            { id: "h", label: "عمق المياه الفعلي", unit: "m", type: "number", required: true, min: 0.01 },
            { id: "d", label: "الاستهلاك اليومي (اختياري)", unit: "L/day", type: "number", required: false, min: 0 }
        ],
        calculate(v) {
            const a = Number(v.a), b = Number(v.b), h = Number(v.h), d = Number(v.d);
            if (!(a > 0 && h > 0)) return { error: "تحقق من القيم" };
            let vol, step;
            if (v.shape === "cyl") { vol = Math.PI * a * a / 4 * h; step = `V = π × ${a}² / 4 × ${h} = ${vol.toFixed(3)} m³`; }
            else { if (!(b > 0)) return { error: "دخّل العرض للخزان المستطيل" }; vol = a * b * h; step = `V = ${a} × ${b} × ${h} = ${vol.toFixed(3)} m³`; }
            const res = [{ label: "حجم المياه", value: vol.toFixed(3), unit: "m³" }, { label: "الحجم باللتر", value: (vol * 1000).toFixed(0), unit: "L" }];
            const steps = [step];
            if (d > 0) { const days = vol * 1000 / d; res.push({ label: "مدة التخزين", value: days.toFixed(2), unit: "يوم" }); steps.push(`Days = ${(vol * 1000).toFixed(0)} L / ${d} L/day = ${days.toFixed(2)}`); }
            return { results: res, formula: "V = A × h", steps: steps, notes: ["العمق هو عمق المياه الفعلي تحت منسوب الطفاية، مش ارتفاع الخزان. حجم التخزين المطلوب بيتحدد من كود المشروع."], references: ["V = A·h"] };
        }
    }
    ,{
        id: "pipe-insulation-heat-loss",
        name: "فقد الحرارة وسمك العزل للمواسير",
        nameEn: "Insulated Pipe Heat Loss & Thickness",
        category: "mep",
        icon: "thermometer",
        desc: "فقد الحرارة لكل متر ماسورة معزولة من التوصيل الحراري، أو سمك العزل اللازم لفقد مسموح بتحدده.",
        inputs: [
            { id: "mode", label: "المطلوب", type: "select", options: [{ value: "q", label: "الفقد من سمك عزل معروف" }, { value: "t", label: "السمك من فقد مسموح" }] },
            { id: "d", label: "القطر الخارجي للماسورة", unit: "mm", type: "number", required: true, min: 1 },
            { id: "k", label: "التوصيل الحراري للعزل k (من كتالوج العزل)", unit: "W/m·K", type: "number", required: true, min: 0.001 },
            { id: "ti", label: "حرارة سطح الماسورة", unit: "°C", type: "number", required: true },
            { id: "to", label: "حرارة الجو المحيط", unit: "°C", type: "number", required: true },
            { id: "len", label: "طول الماسورة", unit: "m", type: "number", required: true, min: 0.01 },
            { id: "val", label: "سمك العزل (mm) أو الفقد المسموح (W/m) حسب المطلوب", unit: "", type: "number", required: true, min: 0.001 }
        ],
        calculate(v) {
            const d = Number(v.d) / 1000, k = Number(v.k), ti = Number(v.ti), to = Number(v.to), L = Number(v.len), x = Number(v.val);
            const dT = Math.abs(ti - to);
            if (!(d > 0 && k > 0 && L > 0 && x > 0 && dT > 0)) return { error: "تحقق من القيم (لازم فرق حرارة)" };
            const ri = d / 2;
            if (v.mode === "t") {
                const ro = ri * Math.exp(2 * Math.PI * k * dT / x), t = (ro - ri) * 1000;
                return { results: [{ label: "سمك العزل المطلوب", value: t.toFixed(1), unit: "mm" }, { label: "الفقد الكلي", value: (x * L).toFixed(1), unit: "W" }], formula: "ro = ri · exp(2π·k·ΔT / q)", steps: [`ΔT = ${dT.toFixed(1)} K`, `ro = ${(ri * 1000).toFixed(1)} × exp(2π × ${k} × ${dT.toFixed(1)} / ${x}) = ${(ro * 1000).toFixed(1)} mm`, `thickness = ${t.toFixed(1)} mm`], notes: ["الحساب بتوصيل حراري فقط ومن غير مقاومة السطح الخارجي، فالسمك الفعلي ممكن يكون أقل شوية. k بتتاخد عند متوسط الحرارة."], references: ["Radial conduction"] };
            }
            const ro = ri + x / 1000, q = 2 * Math.PI * k * dT / Math.log(ro / ri);
            return { results: [{ label: "الفقد لكل متر", value: q.toFixed(2), unit: "W/m" }, { label: "الفقد الكلي", value: (q * L).toFixed(1), unit: "W" }, { label: "الفقد الكلي", value: (q * L / 1000).toFixed(3), unit: "kW" }], formula: "q = 2π·k·ΔT / ln(ro/ri)", steps: [`ro = ${(ri * 1000).toFixed(1)} + ${x} = ${(ro * 1000).toFixed(1)} mm`, `q = 2π × ${k} × ${dT.toFixed(1)} / ln(${(ro * 1000).toFixed(1)} / ${(ri * 1000).toFixed(1)}) = ${q.toFixed(2)} W/m`], notes: ["الحساب بتوصيل حراري فقط ومن غير مقاومة السطح الخارجي، فالفقد الفعلي أقل شوية. k بتتاخد عند متوسط الحرارة."], references: ["Radial conduction"] };
        }
    }
    ,{
        id: "duct-insulation-heat-gain",
        name: "فقد أو اكتساب الحرارة في الدكت المعزول",
        nameEn: "Insulated Duct Heat Loss / Gain",
        category: "mep",
        icon: "thermometer",
        desc: "الحرارة اللي بتعدي من جدار دكت مستطيل معزول بالتوصيل، وتغير حرارة الهواء بين أول الدكت وآخره.",
        inputs: [
            { id: "w", label: "عرض الدكت", unit: "mm", type: "number", required: true, min: 1 },
            { id: "h", label: "ارتفاع الدكت", unit: "mm", type: "number", required: true, min: 1 },
            { id: "len", label: "طول الدكت", unit: "m", type: "number", required: true, min: 0.01 },
            { id: "t", label: "سمك العزل", unit: "mm", type: "number", required: true, min: 0.1 },
            { id: "k", label: "التوصيل الحراري للعزل k (من كتالوج العزل)", unit: "W/m·K", type: "number", required: true, min: 0.001 },
            { id: "ta", label: "حرارة الهواء داخل الدكت", unit: "°C", type: "number", required: true },
            { id: "to", label: "حرارة الجو حوالين الدكت", unit: "°C", type: "number", required: true },
            { id: "q", label: "تصرف الهواء (اختياري)", unit: "L/s", type: "number", required: false, min: 0 },
            { id: "rho", label: "كثافة الهواء", unit: "kg/m³", type: "number", required: false, min: 0 },
            { id: "cp", label: "الحرارة النوعية للهواء (اختياري)", unit: "J/kg·K", type: "number", required: false, min: 0 }
        ],
        calculate(v) {
            const w = Number(v.w) / 1000, h = Number(v.h) / 1000, L = Number(v.len), t = Number(v.t) / 1000, k = Number(v.k), ta = Number(v.ta), to = Number(v.to);
            const dT = to - ta;
            if (!(w > 0 && h > 0 && L > 0 && t > 0 && k > 0 && dT !== 0)) return { error: "تحقق من القيم (لازم فرق حرارة)" };
            const A = 2 * (w + h) * L, Q = k * A * Math.abs(dT) / t;
            const res = [{ label: "مساحة الجدار", value: A.toFixed(2), unit: "m²" }, { label: dT > 0 ? "اكتساب حرارة" : "فقد حرارة", value: Q.toFixed(1), unit: "W" }];
            const steps = [`A = 2 × (${w} + ${h}) × ${L} = ${A.toFixed(2)} m²`, `Q = ${k} × ${A.toFixed(2)} × ${Math.abs(dT).toFixed(1)} / ${t} = ${Q.toFixed(1)} W`];
            const q = Number(v.q), rho = Number(v.rho), cp = Number(v.cp);
            if (q > 0 && rho > 0 && cp > 0) { const m = rho * q / 1000, d2 = Q / (m * cp); res.push({ label: "تغير حرارة الهواء", value: d2.toFixed(2), unit: "K" }); steps.push(`ΔTair = ${Q.toFixed(1)} / (${m.toFixed(4)} × ${cp}) = ${d2.toFixed(2)} K`); }
            return { results: res, formula: "Q = k · A · ΔT / t", steps: steps, notes: ["الحساب بتوصيل حراري عبر العزل فقط من غير مقاومة الهواء داخل وخارج الدكت وبدون تسريب، فالقيمة الفعلية أقل شوية."], references: ["Q = k·A·ΔT/t"] };
        }
    }
    ,{
        id: "pipe-diameter-velocity",
        name: "قطر الماسورة من التصرف والسرعة",
        nameEn: "Pipe Diameter from Flow & Velocity",
        category: "mep",
        icon: "droplet",
        desc: "القطر الداخلي اللازم من التصرف والسرعة اللي بتختارها، أو السرعة الفعلية في قطر داخلي بتدخله (معادلة الاستمرارية).",
        inputs: [
            { id: "q", label: "التصرف", unit: "L/s", type: "number", required: true, min: 0.001 },
            { id: "v", label: "السرعة المختارة (حسب الكود أو المصمم)", unit: "m/s", type: "number", required: true, min: 0.01 },
            { id: "di", label: "القطر الداخلي الفعلي للماسورة المختارة (اختياري)", unit: "mm", type: "number", required: false, min: 0 }
        ],
        calculate(v) {
            const Q = Number(v.q) / 1000, V = Number(v.v), di = Number(v.di);
            if (!(Q > 0 && V > 0)) return { error: "تحقق من القيم" };
            const A = Q / V, D = Math.sqrt(4 * A / Math.PI) * 1000;
            const res = [{ label: "المساحة اللازمة", value: (A * 1e6).toFixed(0), unit: "mm²" }, { label: "القطر الداخلي اللازم", value: D.toFixed(1), unit: "mm" }];
            const steps = [`A = ${Q.toFixed(5)} / ${V} = ${A.toFixed(6)} m²`, `D = sqrt(4 × A / π) = ${D.toFixed(1)} mm`];
            if (di > 0) { const va = Q / (Math.PI * Math.pow(di / 1000, 2) / 4); res.push({ label: "السرعة الفعلية في القطر المختار", value: va.toFixed(2), unit: "m/s" }); steps.push(`v = Q / A = ${va.toFixed(2)} m/s`); }
            return { results: res, formula: "Q = v · A", steps: steps, notes: ["السرعة المناسبة بتتحدد من الكود أو المواصفة. اختار أقرب قطر داخلي تجاري من كتالوج الماسورة."], references: ["Continuity equation"] };
        }
    }
    ,{
        id: "air-sensible-heat",
        name: "الحرارة المحسوسة لتصرف هواء",
        nameEn: "Sensible Heat of an Airflow",
        category: "mep",
        icon: "thermometer",
        desc: "الحرارة اللي بيشيلها أو بيضيفها تصرف هواء لفرق حرارة معين، أو التصرف اللازم لشيل حمل محسوس.",
        inputs: [
            { id: "mode", label: "المطلوب", type: "select", options: [{ value: "q", label: "الحرارة من التصرف وفرق الحرارة" }, { value: "f", label: "التصرف من الحمل وفرق الحرارة" }] },
            { id: "val", label: "التصرف (L/s) أو الحمل المحسوس (kW) حسب المطلوب", unit: "", type: "number", required: true, min: 0.001 },
            { id: "dt", label: "فرق الحرارة ΔT", unit: "K", type: "number", required: true, min: 0.1 },
            { id: "rho", label: "كثافة الهواء", unit: "kg/m³", type: "number", required: true, min: 0.01 },
            { id: "cp", label: "الحرارة النوعية للهواء", unit: "kJ/kg·K", type: "number", required: true, min: 0.01 }
        ],
        calculate(v) {
            const x = Number(v.val), dT = Number(v.dt), rho = Number(v.rho), cp = Number(v.cp);
            if (!(x > 0 && dT > 0 && rho > 0 && cp > 0)) return { error: "تحقق من القيم" };
            if (v.mode === "f") {
                const m = x / (cp * dT), ls = m / rho * 1000;
                return { results: [{ label: "التصرف", value: ls.toFixed(1), unit: "L/s" }, { label: "التصرف", value: (ls * 3.6).toFixed(0), unit: "m³/h" }], formula: "V = Q / (ρ · cp · ΔT)", steps: [`m = ${x} / (${cp} × ${dT}) = ${m.toFixed(4)} kg/s`, `V = ${m.toFixed(4)} / ${rho} = ${ls.toFixed(1)} L/s`], notes: ["حرارة محسوسة فقط، من غير الحرارة الكامنة (الرطوبة)."], references: ["Q = m·cp·ΔT"] };
            }
            const m = rho * x / 1000, q = m * cp * dT;
            return { results: [{ label: "الحرارة المحسوسة", value: q.toFixed(2), unit: "kW" }, { label: "الحرارة المحسوسة", value: (q * 1000).toFixed(0), unit: "W" }], formula: "Q = ρ · V · cp · ΔT", steps: [`m = ${rho} × ${x} / 1000 = ${m.toFixed(4)} kg/s`, `Q = ${m.toFixed(4)} × ${cp} × ${dT} = ${q.toFixed(2)} kW`], notes: ["حرارة محسوسة فقط، من غير الحرارة الكامنة (الرطوبة)."], references: ["Q = m·cp·ΔT"] };
        }
    }
    ,{
        id: "fan-power",
        name: "قدرة المروحة",
        nameEn: "Fan Power",
        category: "mep",
        icon: "wind",
        desc: "قدرة المروحة من التصرف وفرق الضغط وكفاءة المروحة، والقدرة الكهربائية بعد كفاءة الموتور والنقل.",
        inputs: [
            { id: "q", label: "تصرف الهواء", unit: "m³/s", type: "number", required: true, min: 0.001 },
            { id: "dp", label: "فرق الضغط الكلي", unit: "Pa", type: "number", required: true, min: 1 },
            { id: "eff", label: "كفاءة المروحة (من كتالوج المروحة)", unit: "", type: "number", required: true, min: 0.1, max: 1, step: 0.01 },
            { id: "meff", label: "كفاءة الموتور والنقل", unit: "", type: "number", required: true, min: 0.1, max: 1, step: 0.01 }
        ],
        calculate(v) {
            const Q = Number(v.q), dp = Number(v.dp), e = Number(v.eff), me = Number(v.meff);
            if (!(Q > 0 && dp > 0 && e > 0 && e <= 1 && me > 0 && me <= 1)) return { error: "تحقق من القيم" };
            const pair = Q * dp;
            const shaft = pair / e;
            const elec = shaft / me;
            return {
                results: [
                    { label: "قدرة الهواء", value: pair.toFixed(0), unit: "W" },
                    { label: "قدرة عمود المروحة", value: (shaft / 1000).toFixed(3), unit: "kW" },
                    { label: "القدرة الكهربائية", value: (elec / 1000).toFixed(3), unit: "kW" }
                ],
                formula: "P = Q · Δp / η",
                steps: [
                    `P_air = ${Q} × ${dp} = ${pair.toFixed(0)} W`,
                    `P_shaft = ${pair.toFixed(0)} / ${e} = ${(shaft / 1000).toFixed(3)} kW`,
                    `P_elec = ${(shaft / 1000).toFixed(3)} / ${me} = ${(elec / 1000).toFixed(3)} kW`
                ],
                notes: [
                    "فرق الضغط هنا الضغط الكلي للمروحة (ساكن + ديناميكي) من كتالوج المروحة، مش الضغط الساكن بس.",
                    "الكفاءة بتتغير مع نقطة التشغيل، فخدها من منحنى المروحة عند التصرف الفعلي مش قيمة ثابتة."
                ],
                references: ["P = Q·Δp / η"]
            };
        }
    }
    ,{
        id: "cable-short-circuit-withstand",
        name: "تحمّل الكابل لتيار القصر",
        nameEn: "Cable Short-Circuit Withstand",
        category: "mep",
        icon: "zap",
        desc: "أقل مقطع كابل يستحمل تيار قصر لمدة معينة، أو أقصى تيار قصر لمقطع موجود، بمعامل k اللي بتديه من المواصفة.",
        inputs: [
            { id: "mode", label: "المطلوب", type: "select", options: [{ value: "s", label: "المقطع اللازم من التيار والمدة" }, { value: "i", label: "أقصى تيار قصر لمقطع موجود" }] },
            { id: "val", label: "تيار القصر (A) أو مقطع الكابل (mm²) حسب المطلوب", unit: "", type: "number", required: true, min: 0.001 },
            { id: "t", label: "مدة القصر", unit: "s", type: "number", required: true, min: 0.001 },
            { id: "k", label: "معامل k للموصل (من جدول المواصفة)", unit: "A·√s/mm²", type: "number", required: true, min: 1 }
        ],
        calculate(v) {
            const x = Number(v.val), t = Number(v.t), k = Number(v.k);
            if (!(x > 0 && t > 0 && k > 0)) return { error: "تحقق من القيم" };
            const notes = [
                "الطريقة الأدياباتي بتفترض إن كل الحرارة تفضل في الموصل من غير تبريد خلال مدة القصر، ومدة القصر لازم تكون قصيرة (في حدود زمن فصل الحماية).",
                "معامل k بيعتمد على مادة الموصل ونوع العزل ودرجة الحرارة الابتدائية والنهائية، وخده من جدول المواصفة اللي شغال عليها. الحاسبة مش بتديه."
            ];
            if (v.mode === "i") {
                const imax = x * k / Math.sqrt(t);
                return {
                    results: [
                        { label: "أقصى تيار قصر مسموح", value: imax.toFixed(0), unit: "A" },
                        { label: "أقصى تيار قصر مسموح", value: (imax / 1000).toFixed(2), unit: "kA" }
                    ],
                    formula: "I = S · k / √t",
                    steps: [`I = ${x} × ${k} / √${t} = ${imax.toFixed(0)} A`],
                    notes,
                    references: ["S = √(I²·t) / k"]
                };
            }
            const s = x * Math.sqrt(t) / k;
            return {
                results: [{ label: "أقل مقطع مطلوب", value: s.toFixed(1), unit: "mm²" }],
                formula: "S = I · √t / k",
                steps: [`S = ${x} × √${t} / ${k} = ${s.toFixed(1)} mm²`],
                notes,
                references: ["S = √(I²·t) / k"]
            };
        }
    }
    ,{
        id: "heat-exchanger-lmtd",
        name: "فرق الحرارة اللوغاريتمي ومساحة المبادل",
        nameEn: "LMTD and Heat Exchanger Area",
        category: "mep",
        icon: "thermometer",
        desc: "فرق الحرارة اللوغاريتمي من درجات حرارة الطرفين في التدفق المعاكس، والمساحة اللازمة لحمل معين ومعامل انتقال حرارة U.",
        inputs: [
            { id: "thi", label: "دخول السائل الساخن", unit: "°C", type: "number", required: true },
            { id: "tho", label: "خروج السائل الساخن", unit: "°C", type: "number", required: true },
            { id: "tci", label: "دخول السائل البارد", unit: "°C", type: "number", required: true },
            { id: "tco", label: "خروج السائل البارد", unit: "°C", type: "number", required: true },
            { id: "q", label: "الحمل الحراري", unit: "kW", type: "number", required: true, min: 0.001 },
            { id: "u", label: "معامل انتقال الحرارة الكلي U", unit: "W/m²·K", type: "number", required: true, min: 1 }
        ],
        calculate(v) {
            const thi = Number(v.thi), tho = Number(v.tho), tci = Number(v.tci), tco = Number(v.tco), q = Number(v.q), u = Number(v.u);
            if (![thi, tho, tci, tco, q, u].every(n => isFinite(n)) || q <= 0 || u <= 0) return { error: "تحقق من القيم" };
            const d1 = thi - tco, d2 = tho - tci;
            if (!(d1 > 0 && d2 > 0)) return { error: "درجات الحرارة مش متسقة مع التدفق المعاكس" };
            const lmtd = Math.abs(d1 - d2) < 1e-9 ? d1 : (d1 - d2) / Math.log(d1 / d2);
            const area = q * 1000 / (u * lmtd);
            return {
                results: [
                    { label: "فرق الحرارة اللوغاريتمي", value: lmtd.toFixed(2), unit: "K" },
                    { label: "المساحة اللازمة", value: area.toFixed(2), unit: "m²" }
                ],
                formula: "LMTD = (ΔT1 − ΔT2) / ln(ΔT1/ΔT2)",
                steps: [
                    `ΔT1 = ${thi} − ${tco} = ${d1} K`,
                    `ΔT2 = ${tho} − ${tci} = ${d2} K`,
                    `LMTD = (${d1} − ${d2}) / ln(${d1}/${d2}) = ${lmtd.toFixed(2)} K`,
                    `A = ${q} × 1000 / (${u} × ${lmtd.toFixed(2)}) = ${area.toFixed(2)} m²`
                ],
                notes: [
                    "الحساب على تدفق معاكس (Counterflow). التدفق المتوازي بيدي فرق حرارة أقل لنفس درجات الحرارة.",
                    "لو المبادل مش تدفق معاكس تماماً، النتيجة بتتضرب في معامل تصحيح F من جداول المواصفة، والحاسبة مش بتحسبه."
                ],
                references: ["Q = U·A·LMTD"]
            };
        }
    }
    ,{
        id: "pipe-thermal-expansion",
        name: "التمدد الحراري للمواسير",
        nameEn: "Pipe Thermal Expansion",
        category: "mep",
        icon: "activity",
        desc: "الاستطالة الحرة لماسورة من طولها وفرق الحرارة ومعامل التمدد الحراري للمادة.",
        inputs: [
            { id: "l", label: "طول الماسورة", unit: "m", type: "number", required: true, min: 0.01 },
            { id: "dt", label: "فرق الحرارة ΔT", unit: "K", type: "number", required: true, min: 0.1 },
            { id: "alpha", label: "معامل التمدد الحراري للمادة", unit: "10⁻⁶/K", type: "number", required: true, min: 0.1, step: 0.1 }
        ],
        calculate(v) {
            const L = Number(v.l), dT = Number(v.dt), a = Number(v.alpha);
            if (!(L > 0 && dT > 0 && a > 0)) return { error: "تحقق من القيم" };
            const dL = a * 1e-6 * L * dT;
            return {
                results: [
                    { label: "الاستطالة ΔL", value: (dL * 1000).toFixed(2), unit: "mm" },
                    { label: "الاستطالة ΔL", value: dL.toFixed(4), unit: "m" }
                ],
                formula: "ΔL = α · L · ΔT",
                steps: [`ΔL = ${(a * 1e-6).toFixed(6)} × ${L} × ${dT} = ${dL.toFixed(4)} m`],
                notes: [
                    "معامل التمدد بيتغير شوية مع درجة الحرارة، والقيمة اللي بتستخدمها لازم تكون عند مدى التشغيل. خده من جدول المادة اللي شغال بيها.",
                    "الاستطالة دي حرة؛ لو الماسورة مقيدة بترد في صورة إجهاد، ولها حسابات تانية."
                ],
                references: ["ΔL = α·L·ΔT"]
            };
        }
    }
    ,{
        id: "water-hammer-joukowsky",
        name: "ضغط الطرق المائي",
        nameEn: "Water Hammer Surge (Joukowsky)",
        category: "mep",
        icon: "droplet",
        desc: "أقصى ارتفاع ضغط من الغلق المفاجئ للتصرف من سرعة المياه وسرعة الموجة وكثافة السائل.",
        inputs: [
            { id: "rho", label: "كثافة السائل", unit: "kg/m³", type: "number", required: true, min: 1 },
            { id: "a", label: "سرعة الموجة في الماسورة", unit: "m/s", type: "number", required: true, min: 1 },
            { id: "dv", label: "التغير في السرعة Δv", unit: "m/s", type: "number", required: true, min: 0.001 }
        ],
        calculate(v) {
            const rho = Number(v.rho), a = Number(v.a), dv = Number(v.dv);
            if (!(rho > 0 && a > 0 && dv > 0)) return { error: "تحقق من القيم" };
            const dp = rho * a * dv;
            return {
                results: [
                    { label: "ارتفاع الضغط Δp", value: (dp / 1000).toFixed(1), unit: "kPa" },
                    { label: "ارتفاع الضغط Δp", value: (dp / 1e5).toFixed(2), unit: "bar" }
                ],
                formula: "Δp = ρ · a · Δv",
                steps: [`Δp = ${rho} × ${a} × ${dv} = ${(dp / 1000).toFixed(1)} kPa`],
                notes: [
                    "دي أقصى قيمة، وبتحصل مع الغلق الفوري. لو زمن الغلق أطول من الزمن اللي الموجة بترجع فيه (2L/a) الضغط الفعلي بيبقى أقل.",
                    "سرعة الموجة a بتعتمد على مادة الماسورة ونسبة القطر للسمك، وخدها من جداول المواصفة أو حساب المادة."
                ],
                references: ["Δp = ρ·a·Δv"]
            };
        }
    }
    ,{
        id: "chiller-cop",
        name: "كفاءة التشيلر",
        nameEn: "Chiller Efficiency (COP, EER, kW/TR)",
        category: "mep",
        icon: "thermometer",
        desc: "تحويل بين COP وEER وkW لكل طن تبريد.",
        inputs: [
            { id: "mode", label: "المدخل عندك", type: "select", options: [{ value: "kwtr", label: "kW/TR" }, { value: "cop", label: "COP" }] },
            { id: "val", label: "القيمة", unit: "", type: "number", required: true, min: 0.01, step: 0.01 }
        ],
        calculate(v) {
            const x = Number(v.val);
            if (!(x > 0)) return { error: "تحقق من القيمة" };
            const cop = v.mode === "cop" ? x : 3.517 / x;
            const kwtr = 3.517 / cop;
            const eer = cop * 3.412;
            return {
                results: [
                    { label: "COP", value: cop.toFixed(2), unit: "" },
                    { label: "kW لكل طن تبريد", value: kwtr.toFixed(3), unit: "kW/TR" },
                    { label: "EER", value: eer.toFixed(2), unit: "Btu/Wh" }
                ],
                formula: "COP = 3.517 / (kW/TR)",
                steps: [
                    `1 TR = 3.517 kW`,
                    v.mode === "cop" ? `kW/TR = 3.517 / ${x} = ${kwtr.toFixed(3)}` : `COP = 3.517 / ${x} = ${cop.toFixed(2)}`,
                    `EER = ${cop.toFixed(2)} × 3.412 = ${eer.toFixed(2)}`
                ],
                notes: [
                    "القيم دي عند ظروف التصميم الكاملة. الكفاءة بتقل مع الأحمال الجزئية ودرجة حرارة المكثف الأعلى.",
                    "EER بوحدة Btu/Wh، والتحويل بين COP وEER بمعامل 3.412."
                ],
                references: ["1 طن تبريد = 3.517 kW", "EER = COP × 3.412"]
            };
        }
    }
    ,{
        id: "generator-fuel-consumption",
        name: "استهلاك وقود المولد",
        nameEn: "Generator Fuel Consumption",
        category: "mep",
        icon: "zap",
        desc: "استهلاك الوقود بالساعة من الحمل واستهلاك الوقود النوعي في كتالوج المولد، وزمن تشغيل خزان معروف.",
        inputs: [
            { id: "kw", label: "الحمل الكهربائي", unit: "kW", type: "number", required: true, min: 0.1 },
            { id: "sfc", label: "الاستهلاك النوعي عند الحمل ده", unit: "L/kWh", type: "number", required: true, min: 0.01, step: 0.01 },
            { id: "tank", label: "سعة خزان الوقود (اختياري)", unit: "L", type: "number", min: 0 }
        ],
        calculate(v) {
            const kw = Number(v.kw), sfc = Number(v.sfc), tank = Number(v.tank || 0);
            if (!(kw > 0 && sfc > 0)) return { error: "تحقق من القيم" };
            const lph = kw * sfc;
            const results = [
                { label: "الاستهلاك في الساعة", value: lph.toFixed(1), unit: "L/h" },
                { label: "الاستهلاك في اليوم (24 ساعة)", value: (lph * 24).toFixed(0), unit: "L" }
            ];
            if (tank > 0) results.push({ label: "زمن الخزان عند الحمل ده", value: (tank / lph).toFixed(1), unit: "h" });
            return {
                results,
                formula: "L/h = kW × SFC",
                steps: [`L/h = ${kw} × ${sfc} = ${lph.toFixed(1)}`],
                notes: [
                    "SFC بيتغير مع نسبة التحميل: عند الأحمال الجزئية الاستهلاك لكل kWh بيزيد. خد الرقم من منحنى الكتالوج عند نفس نسبة التحميل.",
                    "الحساب للوقود بالساعة عند الحمل الثابت؛ التشغيل المتقطع أو تغيّر الحمل بيغيّر المتوسط."
                ],
                references: ["L/h = kW × L/kWh"]
            };
        }
    }
    ,{
        id: "cooling-tower-approach",
        name: "الأبروتش والمجال لبرج التبريد",
        nameEn: "Cooling Tower Approach and Range",
        category: "mep",
        icon: "wind",
        desc: "الأبروتش (Approach) والمجال (Range) من درجات حرارة المياه والبولب الرطب.",
        inputs: [
            { id: "tin", label: "مياه راجعة للبرج (دخول)", unit: "°C", type: "number", required: true },
            { id: "tout", label: "مياه خارجة من البرج", unit: "°C", type: "number", required: true },
            { id: "twb", label: "درجة حرارة البولب الرطب", unit: "°C", type: "number", required: true }
        ],
        calculate(v) {
            const tin = Number(v.tin), tout = Number(v.tout), twb = Number(v.twb);
            if (![tin, tout, twb].every(n => isFinite(n))) return { error: "تحقق من القيم" };
            const range = tin - tout, app = tout - twb;
            if (!(range > 0)) return { error: "مياه الدخول لازم تكون أسخن من الخارجة" };
            if (!(app > 0)) return { error: "مياه الخروج لازم تكون أسخن من البولب الرطب" };
            return {
                results: [
                    { label: "المجال (Range)", value: range.toFixed(1), unit: "K" },
                    { label: "الأبروتش (Approach)", value: app.toFixed(1), unit: "K" }
                ],
                formula: "Approach = T_out − T_wb",
                steps: [
                    `Range = ${tin} − ${tout} = ${range.toFixed(1)} K`,
                    `Approach = ${tout} − ${twb} = ${app.toFixed(1)} K`
                ],
                notes: [
                    "الأبروتش هو الفرق بين مياه الخروج والبولب الرطب. كل ما يقل الأبروتش التصميمي يكبر حجم البرج وتزيد التكلفة، والقيمة التصميمية بتتحدد من ظروف الموقع والمالك.",
                    "الحساب هندسي بحت، مش بيحسب عدد خلايا ولا تصرف الهواء."
                ],
                references: ["Approach = T_out − T_wb", "Range = T_in − T_out"]
            };
        }
    }
    ,{
        id: "expansion-tank-sizing",
        name: "حجم خزان التمدد",
        nameEn: "Expansion Tank Sizing",
        category: "mep",
        icon: "droplet",
        desc: "حجم خزان التمدد لدائرة مقفولة من حجم المياه ومعامل التمدد وضغطي التشغيل.",
        inputs: [
            { id: "vs", label: "حجم المياه في الدائرة", unit: "L", type: "number", required: true, min: 1 },
            { id: "e", label: "معامل التمدد (من جدول المائع)", unit: "%", type: "number", required: true, min: 0.01, step: 0.01 },
            { id: "p1", label: "ضغط الشحن (مطلق)", unit: "bar", type: "number", required: true, min: 0.1, step: 0.01 },
            { id: "p2", label: "أقصى ضغط تشغيل (مطلق)", unit: "bar", type: "number", required: true, min: 0.2, step: 0.01 }
        ],
        calculate(v) {
            const vs = Number(v.vs), e = Number(v.e), p1 = Number(v.p1), p2 = Number(v.p2);
            if (!(vs > 0 && e > 0 && p1 > 0 && p2 > p1)) return { error: "تحقق من القيم: الضغط الأقصى لازم يكون أكبر من ضغط الشحن" };
            const dv = vs * e / 100;
            const vt = dv / (1 - p1 / p2);
            return {
                results: [
                    { label: "التمدد ΔV", value: dv.toFixed(1), unit: "L" },
                    { label: "حجم الخزان المطلوب", value: vt.toFixed(1), unit: "L" }
                ],
                formula: "V_t = (V_s · e) / (1 − P1/P2)",
                steps: [
                    `ΔV = ${vs} × ${e} / 100 = ${dv.toFixed(1)} L`,
                    `V_t = ${dv.toFixed(1)} / (1 − ${p1}/${p2}) = ${vt.toFixed(1)} L`
                ],
                notes: [
                    "الضغوط هنا مطلقة (bar abs)، مش جيج. لو عندك ضغط جيج زوّد 1 بار.",
                    "الطريقة مبسطة ومش بتضيف احتياطي للماء المفقود، والحجم النهائي بيتقرب لأقرب مقاس من الكتالوج.",
                    "معامل التمدد بيتوقف على نوع المائع ومدى الحرارة؛ خده من جدول المائع اللي شغال بيه."
                ],
                references: ["V_t = ΔV / (1 − P1/P2)"]
            };
        }
    }
    ,{
        id: "solar-pv-array",
        name: "عدد ألواح الطاقة الشمسية",
        nameEn: "Solar PV Array Size",
        category: "mep",
        icon: "lightbulb",
        desc: "عدد الألواح اللازمة لتغطية احتياج يومي من الطاقة من ساعات الشمس الفعلية وقدرة اللوح.",
        inputs: [
            { id: "e", label: "الاحتياج اليومي", unit: "kWh/day", type: "number", required: true, min: 0.01 },
            { id: "psh", label: "ساعات الشمس الفعلية للموقع", unit: "h/day", type: "number", required: true, min: 0.1, step: 0.1 },
            { id: "pw", label: "قدرة اللوح", unit: "Wp", type: "number", required: true, min: 1 },
            { id: "loss", label: "فقد النظام الكلي (كابلات، انفرتر، حرارة)", unit: "%", type: "number", required: true, min: 0, max: 60, step: 1 }
        ],
        calculate(v) {
            const e = Number(v.e), psh = Number(v.psh), pw = Number(v.pw), loss = Number(v.loss);
            if (!(e > 0 && psh > 0 && pw > 0 && loss >= 0 && loss < 100)) return { error: "تحقق من القيم" };
            const k = 1 - loss / 100;
            const perPanel = pw / 1000 * psh * k;
            const n = Math.ceil(e / perPanel);
            return {
                results: [
                    { label: "إنتاج اللوح في اليوم", value: perPanel.toFixed(3), unit: "kWh" },
                    { label: "عدد الألواح", value: String(n), unit: "لوح" },
                    { label: "قدرة المنظومة", value: (n * pw / 1000).toFixed(2), unit: "kWp" }
                ],
                formula: "N = E / (P_panel × PSH × η)",
                steps: [
                    `P_panel = ${pw} / 1000 × ${psh} × ${k.toFixed(2)} = ${perPanel.toFixed(3)} kWh`,
                    `N = ${e} / ${perPanel.toFixed(3)} = ${(e / perPanel).toFixed(2)} -> ${n}`
                ],
                notes: [
                    "ساعات الشمس الفعلية (PSH) بتتاخد من بيانات الموقع، والفقد بيتقدر حسب طول الكابلات ونوع الانفرتر. الرقمين دول بتدخلهم إنت، مش من الحاسبة.",
                    "النتيجة عدد ألواح للتغطية المتوسطة اليومية، مش تصميم منظومة كامل: البطاريات والانفرتر وحماية التيار المستمر حسابات تانية."
                ],
                references: ["N = E / (P_panel × PSH × η)"]
            };
        }
    }
    ,{
        id: "lift-motor-power",
        name: "قدرة موتور المصعد",
        nameEn: "Lift Motor Power",
        category: "mep",
        icon: "settings",
        desc: "قدرة الموتور المطلوبة من الحمل والسرعة ونسبة موازنة الثقل المقابل والكفاءة.",
        inputs: [
            { id: "load", label: "الحمل المقنن", unit: "kg", type: "number", required: true, min: 1 },
            { id: "v", label: "السرعة", unit: "m/s", type: "number", required: true, min: 0.01, step: 0.01 },
            { id: "bal", label: "نسبة موازنة الثقل المقابل", unit: "%", type: "number", required: true, min: 0, max: 90, step: 1 },
            { id: "eff", label: "كفاءة المنظومة (موتور وتروس)", unit: "%", type: "number", required: true, min: 10, max: 100, step: 1 }
        ],
        calculate(v) {
            const load = Number(v.load), sp = Number(v.v), bal = Number(v.bal), eff = Number(v.eff);
            if (!(load > 0 && sp > 0 && bal >= 0 && bal < 100 && eff > 0 && eff <= 100)) return { error: "تحقق من القيم" };
            const g = 9.81;
            const net = load * (1 - bal / 100) * g * sp;
            const p = net / (eff / 100) / 1000;
            return {
                results: [
                    { label: "القدرة الميكانيكية الصافية", value: (net / 1000).toFixed(2), unit: "kW" },
                    { label: "قدرة الموتور المطلوبة", value: p.toFixed(2), unit: "kW" }
                ],
                formula: "P = (m × (1 − balance) × g × v) / η",
                steps: [
                    `P_net = ${load} × ${(1 - bal / 100).toFixed(2)} × 9.81 × ${sp} = ${(net / 1000).toFixed(2)} kW`,
                    `P_motor = ${(net / 1000).toFixed(2)} / ${(eff / 100).toFixed(2)} = ${p.toFixed(2)} kW`
                ],
                notes: [
                    "نسبة موازنة الثقل المقابل والكفاءة بيختلفوا حسب نوع المصعد (جرار أو هيدروليك) والكتالوج؛ خدهم من بيانات المورد.",
                    "الرقم ده قدرة تشغيل مستمر عند السرعة المقننة، ومش بيغطي عزم البدء ولا تسارع الكابينة."
                ],
                references: ["P = F·v / η"]
            };
        }
    }
    ,{
        id: "lighting-power-density",
        name: "كثافة قدرة الإنارة",
        nameEn: "Lighting Power Density (LPD)",
        category: "mep",
        icon: "lightbulb",
        desc: "كثافة قدرة الإنارة للمتر المربع ومقارنتها بالحد اللي بتدخله من الكود أو المشروع.",
        inputs: [
            { id: "area", label: "مساحة المكان", unit: "m²", type: "number", required: true, min: 0.1 },
            { id: "w", label: "إجمالي قدرة الإنارة المركبة", unit: "W", type: "number", required: true, min: 0.1 },
            { id: "limit", label: "الحد المسموح من الكود أو المشروع", unit: "W/m²", type: "number", required: true, min: 0.1, step: 0.1 }
        ],
        calculate(v) {
            const a = Number(v.area), w = Number(v.w), lim = Number(v.limit);
            if (!(a > 0 && w > 0 && lim > 0)) return { error: "تحقق من القيم" };
            const lpd = w / a;
            const ok = lpd <= lim;
            return {
                results: [
                    { label: "كثافة قدرة الإنارة", value: lpd.toFixed(2), unit: "W/m²" },
                    { label: "المقارنة بالحد", value: ok ? "مطابق" : "أعلى من الحد", unit: "" },
                    { label: "الفرق عن الحد", value: (lpd - lim).toFixed(2), unit: "W/m²" }
                ],
                formula: "LPD = W / A",
                steps: [
                    `LPD = ${w} / ${a} = ${lpd.toFixed(2)} W/m²`,
                    `LPD ${lpd.toFixed(2)} ${ok ? "<=" : ">"} ${lim} W/m²`
                ],
                notes: [
                    "الحد المسموح بيختلف حسب نوع المكان والكود اللي بتشتغل بيه، فبتدخله إنت من جدول الكود.",
                    "القدرة هنا المركبة للإنارة بس، من غير المآخذ وأحمال التكييف."
                ],
                references: ["LPD = W / m²"]
            };
        }
    }
    ,{
        id: "pump-npsh-available",
        name: "NPSH المتاح للمضخة",
        nameEn: "Pump NPSH Available",
        category: "mep",
        icon: "droplet",
        desc: "الضغط الصافي المتاح عند سحب المضخة من ضغط السحب وارتفاع التركيب وفقد الاحتكاك وضغط البخار.",
        inputs: [
            { id: "ha", label: "ضغط السحب الجوي (head)", unit: "m", type: "number", required: true, min: 0 },
            { id: "hs", label: "ارتفاع السحب الساكن (سالب لو المضخة فوق السطح)", unit: "m", type: "number", required: true, step: 0.1 },
            { id: "hf", label: "فقد الاحتكاك في خط السحب", unit: "m", type: "number", required: true, min: 0, step: 0.01 },
            { id: "hv", label: "ضغط البخار للمائع (head)", unit: "m", type: "number", required: true, min: 0, step: 0.01 }
        ],
        calculate(v) {
            const ha = Number(v.ha), hs = Number(v.hs), hf = Number(v.hf), hv = Number(v.hv);
            if (![ha, hs, hf, hv].every(n => isFinite(n))) return { error: "تحقق من القيم" };
            const npsha = ha + hs - hf - hv;
            return {
                results: [{ label: "NPSH المتاح", value: npsha.toFixed(2), unit: "m" }],
                formula: "NPSHa = Ha + Hs − Hf − Hv",
                steps: [
                    `NPSHa = ${ha} + (${hs}) − ${hf} − ${hv} = ${npsha.toFixed(2)} m`
                ],
                notes: [
                    "قارن الرقم ده بـ NPSH المطلوب (NPSHr) من منحنى المضخة، ولازم يفضل فرق أمان بينهم.",
                    "الضغوط هنا بارتفاع عمود المائع بالمتر. لو عندك قراءة بالبار، حوّلها للمتر بقسمة القيمة على معامل تحويل المياه التقريبي (كل بار يساوي حوالي 10.2 متر للمياه).",
                    "لو الناتج قريب من NPSHr أو أقل، خطر التكهف وارتفاع تركيب المضخة محتاج مراجعة."
                ],
                references: ["NPSHa = Ha + Hs − Hf − Hv"]
            };
        }
    }
    ,{
        id: "cable-bending-radius",
        name: "نصف قطر ثني الكابل",
        nameEn: "Cable Bending Radius",
        category: "mep",
        icon: "activity",
        desc: "أقل نصف قطر ثني مسموح للكابل من قطره الخارجي والمعامل اللي بتديه من المواصفة أو كتالوج المصنع.",
        inputs: [
            { id: "od", label: "القطر الخارجي للكابل", unit: "mm", type: "number", required: true, min: 0.1, step: 0.1 },
            { id: "k", label: "معامل الثني (من المواصفة أو المصنع)", unit: "× OD", type: "number", required: true, min: 1, step: 0.5 }
        ],
        calculate(v) {
            const od = Number(v.od), k = Number(v.k);
            if (!(od > 0 && k > 0)) return { error: "تحقق من القيم" };
            const r = od * k;
            return {
                results: [
                    { label: "أقل نصف قطر ثني", value: r.toFixed(0), unit: "mm" },
                    { label: "أقل قطر ثني", value: (r * 2).toFixed(0), unit: "mm" }
                ],
                formula: "R = k × OD",
                steps: [`R = ${k} × ${od} = ${r.toFixed(0)} mm`],
                notes: [
                    "المعامل k بيختلف حسب نوع الكابل (أحادي أو متعدد) وحسب الحالة: أثناء السحب أو بعد التركيب الثابت. خده من المواصفة أو كتالوج المصنع.",
                    "الثني بقطر أقل من ده بيأذي العزل وبيقلل تحمل الكابل، وممكن يرفضه الاستشاري في الفحص."
                ],
                references: ["R = k·OD"]
            };
        }
    }
    ,{
        id: "transformer-losses",
        name: "فقد وكفاءة المحول",
        nameEn: "Transformer Losses and Efficiency",
        category: "mep",
        icon: "zap",
        desc: "الفقد الكلي والكفاءة عند نسبة تحميل معينة من فقد اللاحمل وفقد الحمل في بيانات المحول.",
        inputs: [
            { id: "kva", label: "قدرة المحول", unit: "kVA", type: "number", required: true, min: 0.1 },
            { id: "pf", label: "معامل قدرة الحمل", unit: "", type: "number", required: true, min: 0.1, max: 1, step: 0.01 },
            { id: "p0", label: "فقد اللاحمل (من شهادة الاختبار)", unit: "W", type: "number", required: true, min: 0 },
            { id: "pk", label: "فقد الحمل عند التحميل الكامل", unit: "W", type: "number", required: true, min: 0 },
            { id: "load", label: "نسبة التحميل", unit: "%", type: "number", required: true, min: 1, max: 150, step: 1 }
        ],
        calculate(v) {
            const kva = Number(v.kva), pf = Number(v.pf), p0 = Number(v.p0), pk = Number(v.pk), ld = Number(v.load);
            if (!(kva > 0 && pf > 0 && pf <= 1 && p0 >= 0 && pk >= 0 && ld > 0)) return { error: "تحقق من القيم" };
            const f = ld / 100;
            const pout = kva * pf * f;
            const loss = (p0 + pk * f * f) / 1000;
            const eff = pout / (pout + loss) * 100;
            return {
                results: [
                    { label: "القدرة الخارجة", value: pout.toFixed(1), unit: "kW" },
                    { label: "الفقد الكلي", value: loss.toFixed(2), unit: "kW" },
                    { label: "الكفاءة", value: eff.toFixed(2), unit: "%" }
                ],
                formula: "η = P_out / (P_out + P0 + Pk·f²)",
                steps: [
                    `P_out = ${kva} × ${pf} × ${f.toFixed(2)} = ${pout.toFixed(1)} kW`,
                    `P_loss = ${p0} + ${pk} × ${(f * f).toFixed(4)} = ${loss.toFixed(2)} kW`,
                    `η = ${pout.toFixed(1)} / ${(pout + loss).toFixed(2)} = ${eff.toFixed(2)} %`
                ],
                notes: [
                    "فقد اللاحمل وفقد الحمل بيتاخدوا من شهادة اختبار المحول، مش من الحاسبة.",
                    "أعلى كفاءة بتحصل عند النسبة اللي عندها فقد اللاحمل يساوي فقد الحمل، وبتختلف من محول للتاني."
                ],
                references: ["P_loss = P0 + Pk·f²", "η = P_out / (P_out + P_loss)"]
            };
        }
    }
    ,{
        id: "pipe-water-volume",
        name: "حجم المياه في المواسير",
        nameEn: "Water Volume in Pipes",
        category: "mep",
        icon: "droplet",
        desc: "حجم المياه داخل ماسورة من قطرها الداخلي وطولها، وحجم شبكة من أكتر من ماسورة.",
        inputs: [
            { id: "d", label: "القطر الداخلي", unit: "mm", type: "number", required: true, min: 1 },
            { id: "len", label: "الطول", unit: "m", type: "number", required: true, min: 0.01 },
            { id: "n", label: "عدد المواسير بنفس المقاس", unit: "", type: "number", min: 1, step: 1 }
        ],
        calculate(v) {
            const d = Number(v.d), L = Number(v.len), n = Math.max(1, Number(v.n || 1));
            if (!(d > 0 && L > 0 && n > 0)) return { error: "تحقق من القيم" };
            const a = Math.PI * Math.pow(d / 1000, 2) / 4;
            const vol = a * L * n * 1000;
            return {
                results: [
                    { label: "مساحة المقطع الداخلي", value: (a * 1e4).toFixed(2), unit: "cm²" },
                    { label: "حجم المياه", value: vol.toFixed(1), unit: "L" },
                    { label: "حجم المياه", value: (vol / 1000).toFixed(3), unit: "m³" }
                ],
                formula: "V = (π·d² / 4) × L × n",
                steps: [
                    `A = π × ${(d / 1000).toFixed(4)}² / 4 = ${a.toFixed(6)} m²`,
                    `V = ${a.toFixed(6)} × ${L} × ${n} = ${(vol / 1000).toFixed(3)} m³`
                ],
                notes: [
                    "استخدم القطر الداخلي الفعلي للماسورة، مش المقاس الاسمي. الفرق بيبان أكتر في المقاسات الصغيرة.",
                    "الحجم ده بيتستخدم في حساب كمية مياه التغذية، جرعات الكيماويات، وحجم خزان التمدد."
                ],
                references: ["V = A·L·n"]
            };
        }
    }
    ,{
        id: "dc-voltage-drop",
        name: "هبوط الجهد في خط التيار المستمر",
        nameEn: "DC Voltage Drop",
        category: "mep",
        icon: "zap",
        desc: "هبوط الجهد في كابل تيار مستمر (منظومة شمسية أو بطاريات) من الطول والتيار والمقطع والمقاومة النوعية.",
        inputs: [
            { id: "i", label: "التيار", unit: "A", type: "number", required: true, min: 0.01 },
            { id: "len", label: "طول الخط في اتجاه واحد", unit: "m", type: "number", required: true, min: 0.01 },
            { id: "size", label: "مقطع الموصل", unit: "mm²", type: "number", required: true, min: 0.1, step: 0.1 },
            { id: "rho", label: "المقاومة النوعية للموصل", unit: "Ω·mm²/m", type: "number", required: true, min: 0.01, step: 0.001 },
            { id: "v", label: "جهد المنظومة", unit: "V", type: "number", required: true, min: 1 }
        ],
        calculate(v) {
            const I = Number(v.i), L = Number(v.len), S = Number(v.size), rho = Number(v.rho), V = Number(v.v);
            if (!(I > 0 && L > 0 && S > 0 && rho > 0 && V > 0)) return { error: "تحقق من القيم" };
            const R = 2 * L * rho / S;
            const dV = I * R;
            const pct = dV / V * 100;
            return {
                results: [
                    { label: "مقاومة الخط (رايح وجاي)", value: R.toFixed(4), unit: "Ω" },
                    { label: "هبوط الجهد", value: dV.toFixed(2), unit: "V" },
                    { label: "نسبة الهبوط", value: pct.toFixed(2), unit: "%" }
                ],
                formula: "ΔV = 2 · L · I · ρ / S",
                steps: [
                    `R = 2 × ${L} × ${rho} / ${S} = ${R.toFixed(4)} Ω`,
                    `ΔV = ${I} × ${R.toFixed(4)} = ${dV.toFixed(2)} V`,
                    `ΔV% = ${dV.toFixed(2)} / ${V} × 100 = ${pct.toFixed(2)} %`
                ],
                notes: [
                    "المقاومة النوعية بتتغير مع الحرارة؛ القيمة اللي بتدخلها لازم تكون عند حرارة التشغيل. النحاس عادة في حدود ⁦0.017–0.023⁩ Ω·mm²/m.",
                    "الحد المسموح لهبوط الجهد بيتحدد من الكود أو مواصفات المشروع، والحاسبة مش بتفرضه.",
                    "الحساب لتيار مستمر مستقر، من غير مساهمة الحث أو تيارات البدء."
                ],
                references: ["ΔV = 2·L·I·ρ / S"]
            };
        }
    }
    ,{
        id: "conduit-fill",
        name: "نسبة امتلاء الماسورة",
        nameEn: "Conduit Fill Percentage",
        category: "mep",
        icon: "settings",
        desc: "نسبة مساحة الكابلات لمساحة مقطع الماسورة ومقارنتها بالحد اللي بتدخله.",
        inputs: [
            { id: "od", label: "القطر الخارجي للكابل الواحد", unit: "mm", type: "number", required: true, min: 0.1, step: 0.1 },
            { id: "n", label: "عدد الكابلات", unit: "", type: "number", required: true, min: 1, step: 1 },
            { id: "id", label: "القطر الداخلي للماسورة", unit: "mm", type: "number", required: true, min: 1, step: 0.1 },
            { id: "limit", label: "الحد المسموح (من الكود أو المشروع)", unit: "%", type: "number", required: true, min: 1, max: 100, step: 1 }
        ],
        calculate(v) {
            const od = Number(v.od), n = Number(v.n), idia = Number(v.id), lim = Number(v.limit);
            if (!(od > 0 && n > 0 && idia > 0 && lim > 0)) return { error: "تحقق من القيم" };
            const ac = n * Math.PI * Math.pow(od / 2, 2);
            const ap = Math.PI * Math.pow(idia / 2, 2);
            const fill = ac / ap * 100;
            const ok = fill <= lim;
            return {
                results: [
                    { label: "مساحة الكابلات", value: ac.toFixed(1), unit: "mm²" },
                    { label: "مساحة الماسورة", value: ap.toFixed(1), unit: "mm²" },
                    { label: "نسبة الامتلاء", value: fill.toFixed(1), unit: "%" },
                    { label: "المقارنة بالحد", value: ok ? "مطابق" : "أعلى من الحد", unit: "" }
                ],
                formula: "Fill = (n · π · od² / 4) / (π · id² / 4) × 100",
                steps: [
                    `A_cables = ${n} × π × ${(od / 2).toFixed(2)}² = ${ac.toFixed(1)} mm²`,
                    `A_conduit = π × ${(idia / 2).toFixed(2)}² = ${ap.toFixed(1)} mm²`,
                    `Fill = ${ac.toFixed(1)} / ${ap.toFixed(1)} × 100 = ${fill.toFixed(1)} %  (limit ${lim} %)`
                ],
                notes: [
                    "الحد المسموح بيختلف حسب عدد الكابلات ونوع التركيب (ماسورة في الهواء أو مدفونة) — خده من الكود اللي بتشتغل بيه.",
                    "الحساب على أساس المساحات الهندسية للكابلات المستديرة، ومش بيحسب انحناءات الماسورة ولا سحب الكابل."
                ],
                references: ["Fill % = A_cables / A_conduit × 100"]
            };
        }
    }
    ,{
        id: "chilled-water-flow",
        name: "تصرف المياه المثلجة من حمل التبريد",
        nameEn: "Chilled Water Flow from Cooling Load",
        category: "mep",
        icon: "thermometer",
        desc: "تصرف المياه من حمل التبريد وفرق الحرارة، وتحويل الطن تبريد.",
        inputs: [
            { id: "load", label: "حمل التبريد", unit: "kW", type: "number", required: true, min: 0.01 },
            { id: "dt", label: "فرق درجة الحرارة ΔT", unit: "°C", type: "number", required: true, min: 0.5 }
        ],
        calculate(v) {
            const q = Number(v.load), dt = Number(v.dt);
            if (!(q > 0 && dt > 0)) return { error: "تحقق من القيم" };
            const ls = q / (4.186 * dt);
            return {
                results: [
                    { label: "التصرف", value: ls.toFixed(2), unit: "L/s" },
                    { label: "التصرف", value: (ls * 3.6).toFixed(2), unit: "m³/h" },
                    { label: "الحمل بالطن تبريد", value: (q / 3.517).toFixed(2), unit: "TR" }
                ],
                formula: "Q = kW / (4.186 × ΔT)",
                steps: [`Q = ${q} / (4.186 × ${dt}) = ${ls.toFixed(2)} L/s`],
                notes: ["الحساب على أساس مياه نقية: الحرارة النوعية 4.186 kJ/kg·K وكثافة 1 kg/L. أي جلايكول يغيّر النتيجة.", "1 طن تبريد = 3.517 kW."],
                references: ["Q = m·cp·ΔT"]
            };
        }
    }
    ,{
        id: "ventilation-ach",
        name: "تصرف الهواء من عدد مرات تغيير الهواء",
        nameEn: "Ventilation Airflow from Air Changes (ACH)",
        category: "mep",
        icon: "wind",
        desc: "تصرف الهواء المطلوب لحجم غرفة وعدد مرات تغيير هواء معين.",
        inputs: [
            { id: "area", label: "مساحة الغرفة", unit: "m²", type: "number", required: true, min: 0.1 },
            { id: "h", label: "ارتفاع الغرفة", unit: "m", type: "number", required: true, min: 0.5 },
            { id: "ach", label: "عدد مرات تغيير الهواء (من الكود أو المشروع)", unit: "1/h", type: "number", required: true, min: 0.1 }
        ],
        calculate(v) {
            const A = Number(v.area), h = Number(v.h), n = Number(v.ach);
            if (!(A > 0 && h > 0 && n > 0)) return { error: "تحقق من القيم" };
            const V = A * h, m3h = n * V, ls = m3h / 3.6;
            return {
                results: [
                    { label: "حجم الغرفة", value: V.toFixed(1), unit: "m³" },
                    { label: "تصرف الهواء", value: m3h.toFixed(0), unit: "m³/h" },
                    { label: "تصرف الهواء", value: ls.toFixed(1), unit: "L/s" },
                    { label: "تصرف الهواء", value: (m3h * 0.588578).toFixed(0), unit: "CFM" }
                ],
                formula: "Q = ACH × V",
                steps: [`V = ${A} × ${h} = ${V.toFixed(1)} m³`, `Q = ${n} × ${V.toFixed(1)} = ${m3h.toFixed(0)} m³/h`],
                notes: ["قيمة ACH تؤخذ من الكود أو مواصفات المشروع لنوع الفراغ، ولا تُفترض."],
                references: ["Q = ACH × V"]
            };
        }
    }
];

/* ========================================
   تعبئة أسعار السوق المصري تلقائياً في حاسبة الكميات
   (js/data/market-prices.js — تُحدَّث أسبوعياً)
======================================== */
(function () {
    const MP = (typeof MARKET_PRICES !== "undefined") ? MARKET_PRICES : null;
    if (!MP || !MP.items) return;
    const calc = CALCULATORS.find(c => c.id === "concrete-quantities");
    if (!calc) return;
    const map = { pCem: "cementBag", pSand: "sandM3", pAgg: "gravelM3", pReady: "readyMixM3", pRebar: "rebarTon" };
    calc.inputs.forEach(inp => {
        const key = map[inp.id];
        if (!key || !MP.items[key]) return;
        const it = MP.items[key];
        inp.default = it.price;
        inp.help = `متوسط السوق المصري: ${it.price} ${MP.currency}/${it.unit} (بتاريخ ${it.updated} — ${it.source}). سعر استرشادي، عدّله بسعر موردك الفعلي.`;
    });
})();

window.CALCULATORS = CALCULATORS;
/* ========================================
   صور الحاسبات — ربط كل حاسبة بصورة مطابقة لمحتواها
======================================== */
const CALC_IMAGES = {
    "cable-breaker-calc": "assets/covers/v3/cable-breaker-calc.webp",
    "load-current": "assets/covers/v3/load-current.webp",
    "voltage-drop-long": "assets/covers/v3/voltage-drop-long.webp",
    "manning-storm-drain": "assets/covers/v3/manning-storm-drain.webp",
    "duct-sizing-detailed": "assets/covers/v3/duct-sizing-detailed.webp",
    "water-pipe-friction": "assets/covers/v3/thumbs/water-pipe-friction.webp",
    "pump-sizing": "assets/covers/v3/pump-sizing.webp",
    "water-tank-sizing": "assets/covers/v3/water-tank-sizing.webp",
    "fire-pump-nfpa20": "assets/covers/v3/thumbs/fire-pump-nfpa20.webp",
    "pump-pipe-sizing": "assets/covers/v3/pump-pipe-sizing.webp",
    "npsh-available": "assets/covers/v3/npsh-available.webp",
    "expansion-tank": "assets/covers/v3/expansion-tank.webp",
    "garage-ventilation": "assets/covers/v3/garage-ventilation.webp",
    "sprinkler-demand": "assets/covers/v3/sprinkler-demand.webp",
    "rainwater-drainage": "assets/covers/v3/rainwater-drainage.webp",
    "sump-pump-storage": "assets/covers/v3/sump-pump-storage.webp",
    "booster-pump-head": "assets/covers/v3/booster-pump-head.webp",
    "fuel-tank-sizing": "assets/covers/v3/fuel-tank-sizing.webp",
    "mccb-acb-selection": "assets/covers/v3/mccb-acb-selection.webp",
    "condensate-drain": "assets/covers/v3/condensate-drain.webp",
    "gas-pipe-sizing": "assets/covers/v3/gas-pipe-sizing.webp",
    "water-heater-capacity": "assets/covers/v3/water-heater-capacity.webp",
    "trench-excavation-quantities": "assets/covers/v3/trench-excavation-quantities.webp",
    "breaker-selectivity": "assets/covers/v3/breaker-selectivity.webp",
    "fire-alarm-detector-spacing": "assets/covers/v3/thumbs/fire-alarm-detector-spacing.webp",
    "septic-tank-sizing": "assets/covers/v3/septic-tank-sizing.webp",
    "voltage-drop": "assets/covers/v3/voltage-drop.webp",
    "pf-correction": "assets/covers/v3/thumbs/pf-correction.webp",
    "motor-current": "assets/covers/v3/motor-current.webp",
    "lighting-design": "assets/covers/v3/lighting-design.webp",
    "earthing-resistance": "assets/covers/v3/thumbs/earthing-resistance.webp",
    "battery-bank": "assets/covers/v3/thumbs/battery-bank.webp",
    "ups-sizing": "assets/covers/v3/ups-sizing.webp",
    "concrete-volume": "assets/covers/v3/thumbs/concrete-volume.webp",
    "paint-quantity": "assets/covers/v3/thumbs/paint-quantity.webp",
    "brick-quantity": "assets/covers/v3/thumbs/brick-quantity.webp",
    "concrete-quantities": "assets/covers/v3/thumbs/concrete-quantities.webp",
    "cable-tray": "assets/covers/v3/thumbs/cable-tray.webp",
    "cooling-load": "assets/covers/v3/thumbs/cooling-load.webp",
    "duct-sizing": "assets/covers/v3/duct-sizing.webp",
    "water-demand": "assets/covers/v3/water-demand.webp",
    "short-circuit": "assets/covers/v3/short-circuit.webp",
    "transformer-sizing": "assets/covers/v3/thumbs/transformer-sizing.webp",
    "generator-sizing": "assets/covers/v3/thumbs/generator-sizing.webp",
    "cable-derating": "assets/covers/v3/cable-derating.webp",
    "earth-fault-loop": "assets/covers/v3/earth-fault-loop.webp",
    "pipe-friction-hw": "assets/covers/v3/pipe-friction-hw.webp",
    "sprinkler-k-factor": "assets/covers/v3/sprinkler-k-factor.webp",
    "pump-power": "assets/covers/v3/pump-power.webp",
    "water-tank-capacity": "assets/covers/v3/water-tank-capacity.webp",
    "pipe-insulation-heat-loss": "assets/covers/v3/pipe-insulation-heat-loss.webp",
    "duct-insulation-heat-gain": "assets/covers/v3/duct-insulation-heat-gain.webp",
    "pipe-diameter-velocity": "assets/covers/v3/pipe-diameter-velocity.webp",
    "air-sensible-heat": "assets/covers/v3/air-sensible-heat.webp",
    "fan-power": "assets/covers/v3/fan-power.webp",
    "cable-short-circuit-withstand": "assets/covers/v3/cable-short-circuit-withstand.webp",
    "heat-exchanger-lmtd": "assets/covers/v3/heat-exchanger-lmtd.webp",
    "pipe-thermal-expansion": "assets/covers/v3/pipe-thermal-expansion.webp",
    "water-hammer-joukowsky": "assets/covers/v3/water-hammer-joukowsky.webp",
    "chiller-cop": "assets/covers/v3/chiller-cop.webp",
    "generator-fuel-consumption": "assets/covers/v3/generator-fuel-consumption.webp",
    "cooling-tower-approach": "assets/covers/v3/cooling-tower-approach.webp",
    "expansion-tank-sizing": "assets/covers/v3/expansion-tank-sizing.webp",
    "solar-pv-array": "assets/covers/v3/solar-pv-array.webp",
    "lift-motor-power": "assets/covers/v3/lift-motor-power.webp",
    "lighting-power-density": "assets/covers/v3/lighting-power-density.webp",
    "pump-npsh-available": "assets/covers/v3/pump-npsh-available.webp",
    "cable-bending-radius": "assets/covers/v3/cable-bending-radius.webp",
    "transformer-losses": "assets/covers/v3/transformer-losses.webp",
    "pipe-water-volume": "assets/covers/v3/pipe-water-volume.webp",
    "dc-voltage-drop": "assets/covers/v3/dc-voltage-drop.webp",
    "conduit-fill": "assets/covers/v3/conduit-fill.webp",
    "chilled-water-flow": "assets/covers/v3/chilled-water-flow.webp",
    "ventilation-ach": "assets/covers/v3/ventilation-ach.webp"
};
CALCULATORS.forEach(c => { if (CALC_IMAGES[c.id]) c.img = CALC_IMAGES[c.id]; });
