#!/usr/bin/env python3
"""Create a new distribution-tools calculator from scripts/calculator-template.html.

  python3 scripts/new-calculator.py SLUG "حاسبة ..." "EYEBROW" "وصف قصير" "المصدر (الكود/الجدول/الصفحة)"

It writes calculators/SLUG.html, adds a card to tools/distribution.html, the service-worker precache and
the sitemap, and bumps CACHE_VERSION + BOQ_DRAFT_VERSION together. Then fill the formula in the TODO block
of the new page, using only values from the cited source.
"""
import re, sys, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if len(sys.argv) != 6:
    sys.exit(__doc__)
slug, title, eyebrow, sub, source = sys.argv[1:]
if not re.fullmatch(r'[a-z0-9-]+', slug):
    sys.exit('slug must be lowercase letters, digits and dashes')
rd = lambda p: open(os.path.join(root, p), encoding='utf-8').read()
def wr(p, s): open(os.path.join(root, p), 'w', encoding='utf-8').write(s)
page = rd('scripts/calculator-template.html')
for k, v in {'{{TITLE}}': title, '{{EYEBROW}}': eyebrow, '{{SUB}}': sub, '{{SOURCE}}': source,
             '{{INPUT_LABEL}}': 'القيمة', '{{INPUT_HINT}}': 'عدّل حسب حالتك', '{{INPUT_DEFAULT}}': '1',
             '{{RESULT_LABEL}}': 'النتيجة'}.items():
    page = page.replace(k, v)
dst = 'calculators/%s.html' % slug
if os.path.exists(os.path.join(root, dst)): sys.exit(dst + ' exists')
wr(dst, page)
d = rd('tools/distribution.html')
card = ('            <a class="dt-file" href="../calculators/%s.html">\n'
        '                <div class="dt-file-top"><span class="dt-badge">CALC</span><h3>%s</h3></div>\n'
        '                <p>%s</p>\n'
        '                <div class="dt-file-foot"><span>حاسبة</span><span class="open">فتح ←</span></div>\n'
        '            </a>\n') % (slug, title, sub)
m = d.index('<div class="dt-grid">', d.index('أدوات التوزيع</h2>'))
end = d.index('        </div>\n    </div>', m)
wr('tools/distribution.html', d[:end] + card + d[end:])
sw = rd('service-worker.js')
sw = sw.replace('    "./calculators/cable-tray.html",\n', '    "./calculators/cable-tray.html",\n    "./calculators/%s.html",\n' % slug, 1)
v = re.search(r"CACHE_VERSION = 'v(\d+)\.(\d+)\.(\d+)'", sw)
old = 'v%s.%s.%s' % v.groups(); new = 'v%s.%s.%d' % (v.group(1), v.group(2), int(v.group(3)) + 1)
wr('service-worker.js', sw.replace(old, new))
boq = rd('boq/index.htm'); wr('boq/index.htm', boq.replace(old, new))
sm = rd('sitemap.xml')
ent = ('    <url>\n        <loc>https://hiilal.vercel.app/calculators/%s.html</loc>\n        <changefreq>monthly</changefreq>\n        <priority>0.8</priority>\n    </url>\n\n') % slug
anchor = '    <url>\n        <loc>https://hiilal.vercel.app/calculators/cable-tray.html</loc>'
i = sm.index(anchor); j = sm.index('</url>', i) + len('</url>\n\n')
wr('sitemap.xml', sm[:j] + ent + sm[j:])
print('created', dst, 'version', old, '->', new)
