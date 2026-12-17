/* ============ TIPOGRAFI KINETIK (pratonton) ============
   1. Huruf "berselerak" lalu tersusun apabila tajuk muncul.
   2. Lebar dan ketebalan huruf berubah mengikut kedudukan tatal.
   Dimatikan apabila pelawat memilih "kurangkan gerakan". */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = [...document.querySelectorAll('[data-kin]')];
  if (!els.length) return;
  els.forEach(el => el.classList.add('kin'));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* Muatkan tajuk hero ke lebar skrin pada keadaan paling lebar (tiada potongan di telefon) */
  const HERO_W = 118;
  const heroes = els.filter(el => el.dataset.kin === 'hero');
  function fit() {
    heroes.forEach(el => {
      const kw = el.style.getPropertyValue('--kw'), kg = el.style.getPropertyValue('--kg');
      el.style.fontSize = '';
      el.style.setProperty('--kw', reduce ? 100 : HERO_W);
      el.style.setProperty('--kg', 840);
      let fs = parseFloat(getComputedStyle(el).fontSize);
      while (el.scrollWidth > el.clientWidth + 1 && fs > 18) { fs -= 1; el.style.fontSize = fs + 'px'; }
      if (kw) { el.style.setProperty('--kw', kw); el.style.setProperty('--kg', kg); }
    });
  }
  fit();
  if (document.fonts) document.fonts.ready.then(fit);
  addEventListener('resize', fit);
  if (reduce) return;

  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => 1 - Math.pow(1 - t, 3);
  const GLYPHS = 'ABCDEFGHJKLMNOPRSTUVWXYZ0123456789#/<>=+';

  /* 1. Scramble */
  function scramble(el, dur = 1000) {
    if (el.dataset.scr) return;
    el.dataset.scr = '1';
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    el.style.minHeight = el.offsetHeight + 'px';
    el.classList.add('scrambling');
    const nodes = [];
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) nodes.push([w.currentNode, w.currentNode.nodeValue]);
    const total = nodes.reduce((a, [, t]) => a + t.length, 0);
    const t0 = performance.now();
    let lastSwap = 0;
    const step = now => {
      const p = clamp((now - t0) / dur, 0, 1);
      if (now - lastSwap > 45 || p === 1) {
        lastSwap = now;
        let i = 0;
        nodes.forEach(([n, t]) => {
          let out = '';
          for (const ch of t) {
            const shown = i / total < p * 1.25 - 0.25 || /[\s\u00a0.,]/.test(ch);
            out += shown ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
            i++;
          }
          n.nodeValue = out;
        });
      }
      if (p < 1) requestAnimationFrame(step);
      else {
        nodes.forEach(([n, t]) => (n.nodeValue = t));
        el.removeAttribute('aria-label');
        el.classList.remove('scrambling');
        el.style.minHeight = '';
      }
    };
    requestAnimationFrame(step);
  }

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { scramble(e.target, e.target.dataset.kin === 'hero' ? 1100 : 900); io.unobserve(e.target); }
  }), { threshold: 0.4 });
  const start = () => els.forEach(el => io.observe(el));
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);

  /* 2. Regang dan tebal mengikut tatal */
  /* Bundarkan dan tulis hanya bila nilai berubah: kurangkan kerja susun atur teks semasa tatal */
  const vars = (el, w, g) => {
    w = Math.round(w / 2) * 2; g = Math.round(g / 20) * 20;
    if (el._kw === w && el._kg === g) return;
    el._kw = w; el._kg = g;
    el.style.setProperty('--kw', w); el.style.setProperty('--kg', g);
  };
  let raf = 0;
  function update() {
    raf = 0;
    const vh = innerHeight;
    els.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      if (el.dataset.kin === 'hero') {
        /* Lebar dan tebal semasa hero di skrin; menyempit dan menipis apabila ditatal keluar */
        const host = el.closest('header') || el;
        const k = ease(clamp(-host.getBoundingClientRect().top / (host.offsetHeight * 0.8), 0, 1));
        vars(el, lerp(HERO_W, 62, k), lerp(840, 260, k));
      } else {
        /* Bermula sempit dan nipis di bawah skrin, menjadi lebar dan tebal apabila sampai ke tengah */
        if (el._done) return;   // sekali sampai, tajuk kekal lebar dan tebal
        const k = ease(clamp((vh - r.top) / (vh * 0.55), 0, 1));
        vars(el, lerp(60, 108, k), lerp(220, 820, k));
        if (k >= 1) el._done = true;
      }
    });
  }
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', update);
  update();
})();
