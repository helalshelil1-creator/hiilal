/* ========================================
   DATA - أقسام كتالوج الحاسبات (9 أقسام، معتمدة من صاحب الموقع 5 ديسمبر 2026)
   المجموع 116 أداة = 74 معروضة (49 داخلية + 25 صفحة) + 42 صفحة كانت مخفية
======================================== */
const CALC_CATEGORIES = [
    { id: "loads",     name: "الأحمال والطلب",       icon: "gauge",     pages: 17, inline: 3,  total: 20 },
    { id: "cables",    name: "الكابلات وهبوط الجهد", icon: "cable",     pages: 9,  inline: 5,  total: 14 },
    { id: "protection",name: "الحمايات وتيار القصر", icon: "shield",    pages: 6,  inline: 3,  total: 9  },
    { id: "sources",   name: "المصادر والمعدات",     icon: "transformer", pages: 10, inline: 10, total: 20 },
    { id: "earthing",  name: "التأريض والصواعق",     icon: "ground",    pages: 5,  inline: 1,  total: 6  },
    { id: "fire",      name: "مكافحة الحريق",        icon: "flame",     pages: 3,  inline: 1,  total: 4  },
    { id: "plumbing",  name: "الصحي والغاز",         icon: "droplet",   pages: 13, inline: 10, total: 23 },
    { id: "hvac",      name: "التكييف والتهوية",     icon: "wind",      pages: 3,  inline: 11, total: 14 },
    { id: "takeoff",   name: "كميات وحصر",           icon: "ruler",     pages: 1,  inline: 5,  total: 6  }
];
window.CALC_CATEGORIES = CALC_CATEGORIES;
