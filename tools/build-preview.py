"""Jana halaman pratonton daripada index.html:
  preview.html       Liquid Glass + Kinetic Type pada bahagian gelap sahaja
  preview-full.html  Mod gelap penuh: semua bahagian obsidian dan kaca, semua tajuk kinetik
Jalankan semula selepas index.html berubah:  python3 tools/build-preview.py"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
base = (root / "index.html").read_text()

def build(full):
    s = base
    def rep(a, b):
        nonlocal s
        assert s.count(a) == 1, a
        s = s.replace(a, b)
    rep('<html lang="ms">', '<html lang="ms" class="fx dark">' if full else '<html lang="ms" class="fx">')
    s = re.sub(r'<link rel="canonical"[^>]*>\n?', '', s)
    s = re.sub(r'<meta name="google-site-verification"[^>]*>\n?', '', s)
    css = '<link rel="stylesheet" href="glass.css">' + ('\n<link rel="stylesheet" href="dark.css">' if full else '')
    rep('<link rel="stylesheet" href="styles.css">',
        '<meta name="robots" content="noindex">\n<link rel="stylesheet" href="styles.css">\n' + css)
    if full:
        s = re.sub(r'<meta name="theme-color" content="[^"]*">', '<meta name="theme-color" content="#05070A">', s)
        s = s.replace('<h2 class="h">', '<h2 class="h" data-kin="rise">')
    rep('<h1>', '<h1 data-kin="hero">')
    rep('<h2>Lawatan dan penilaian pejabat secara percuma</h2>',
        '<h2 data-kin="rise">Lawatan dan penilaian pejabat secara percuma</h2>')
    rep('<script src="motion.js" defer></script>',
        '<script src="motion.js" defer></script>\n<script src="kinetic.js" defer></script>')
    return s

(root / "preview.html").write_text(build(False))
(root / "preview-full.html").write_text(build(True))
print("preview.html dan preview-full.html ditulis")
