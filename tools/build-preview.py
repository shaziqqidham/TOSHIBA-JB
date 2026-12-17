"""Jana preview.html daripada index.html dengan lapisan Liquid Glass + Kinetic Type.
Jalankan semula selepas index.html berubah:  python3 tools/build-preview.py"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
s = (root / "index.html").read_text()

def rep(a, b):
    global s
    assert s.count(a) == 1, a
    s = s.replace(a, b)

rep('<html lang="ms">', '<html lang="ms" class="fx">')
s = re.sub(r'<link rel="canonical"[^>]*>\n?', '', s)
s = re.sub(r'<meta name="google-site-verification"[^>]*>\n?', '', s)
rep('<link rel="stylesheet" href="styles.css">',
    '<meta name="robots" content="noindex">\n<link rel="stylesheet" href="styles.css">\n<link rel="stylesheet" href="glass.css">')
rep('<h1>', '<h1 data-kin="hero">')
rep('<h2>Lawatan dan penilaian pejabat secara percuma</h2>',
    '<h2 data-kin="rise">Lawatan dan penilaian pejabat secara percuma</h2>')
rep('<script src="motion.js" defer></script>',
    '<script src="motion.js" defer></script>\n<script src="kinetic.js" defer></script>')
(root / "preview.html").write_text(s)
print("preview.html ditulis")
