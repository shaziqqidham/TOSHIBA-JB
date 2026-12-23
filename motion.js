/* ============ INTERAKSI MIKRO ============
   Dikongsi oleh index.html dan katalog.html. Semua kesan gerakan dimatikan
   apabila pelawat memilih "kurangkan gerakan" dalam tetapan peranti. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* 1. Skeleton handoff: kilauan rangka sehingga gambar siap dimuat, kemudian gambar muncul */
  const SK = '.mosaic figure img, .card .img img, .client .lg img';
  function skeleton(root) {
    const imgs = root.matches && root.matches(SK) ? [root] : $$(SK, root);
    imgs.forEach(img => {
      const box = img.parentElement;
      if (!box || box.dataset.sk) return;
      box.dataset.sk = '1';
      const done = () => box.classList.add('ready');
      if (img.complete && img.naturalWidth) { box.classList.add('sk', 'ready'); return; }
      box.classList.add('sk');
      img.addEventListener('load', done);
      /* Gambar gagal: halaman tukar ke salinan jauh atau sembunyikannya. Tamatkan rangka jika tiada lagi gambar. */
      img.addEventListener('error', () => setTimeout(() => {
        if (!img.isConnected || img.style.display === 'none' || !img.getAttribute('src')) done();
      }, 50));
      setTimeout(() => { if (box.offsetParent) done(); }, 8000);   // gambar tersekat; kad yang masih tersembunyi dibiarkan
    });
  }
  skeleton(document);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && skeleton(n))))
    .observe(document.body, { childList: true, subtree: true });

  /* 2. Tap pill glide: satu latar pil yang meluncur ke pilihan aktif */
  function glide(box, itemSel, activeSel, opts = {}) {
    if (!box) return null;
    const g = document.createElement('span');
    g.className = 'glide'; g.setAttribute('aria-hidden', 'true');
    box.prepend(g); box.classList.add('has-glide');
    const to = el => {
      if (!el) { g.style.opacity = 0; return; }
      g.style.width = el.offsetWidth + 'px'; g.style.height = el.offsetHeight + 'px';
      g.style.transform = `translate(${el.offsetLeft}px,${el.offsetTop}px)`;
      g.style.opacity = 1;
    };
    const home = () => to(box.querySelector(activeSel));
    box.addEventListener('pointerdown', e => { const el = e.target.closest(itemSel); if (el) to(el); });
    if (opts.hover) {
      box.addEventListener('pointerover', e => { const el = e.target.closest(itemSel); if (el && e.pointerType === 'mouse') to(el); });
      box.addEventListener('pointerleave', home);
      box.addEventListener('focusin', e => { const el = e.target.closest(itemSel); if (el) to(el); });
      box.addEventListener('focusout', () => setTimeout(() => { if (!box.contains(document.activeElement)) home(); }));
    }
    addEventListener('resize', home);
    if (document.fonts) document.fonts.ready.then(home);
    /* Tanpa animasi pada kedudukan pertama */
    g.style.transition = 'none'; home(); g.offsetWidth; g.style.transition = '';
    return home;
  }

  /* Navigasi atas: pil mengikut bahagian yang sedang dibaca */
  const nav = document.querySelector('#top .nav');
  const links = nav ? $$('a[href^="#"]', nav) : [];
  if (links.length && 'IntersectionObserver' in window) {
    const homeNav = glide(nav, 'a', 'a.on', { hover: true });
    const byId = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const seen = new Map();
    const io = new IntersectionObserver(es => {
      es.forEach(e => seen.set(e.target.id, e.isIntersecting));
      let cur = null;
      byId.forEach((a, id) => { if (!cur && seen.get(id)) cur = a; });
      links.forEach(a => { const on = a === cur; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'); });
      if (!nav.matches(':hover') && !nav.contains(document.activeElement)) homeNav();
    }, { rootMargin: '-40% 0px -55% 0px' });
    byId.forEach((a, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* Penapis katalog */
  const filters = document.getElementById('filters');
  if (filters && filters.querySelector('.fchip')) {
    const homeF = glide(filters, '.fchip', '.fchip.on');
    filters.addEventListener('click', e => { if (e.target.closest('.fchip')) requestAnimationFrame(homeF); });
  }

  /* 3. Magnetic button: butang utama tertarik sedikit ke arah tetikus (desktop sahaja) */
  const MAG = '.hero .ctas .pill, .letter .ctas .pill, #cSend, .afoot .pill, .ctaband .pill';
  let magEl = null;
  const release = () => { if (magEl) { magEl.style.transform = ''; magEl.classList.remove('magnet-on'); magEl = null; } };
  const PAD = 24; // jarak tarikan di luar butang (px)
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || reduce.matches) return;
    let el = null;
    for (const c of document.querySelectorAll(MAG)) {
      const r = c.getBoundingClientRect();
      if (r.width && e.clientX > r.left - PAD && e.clientX < r.right + PAD && e.clientY > r.top - PAD && e.clientY < r.bottom + PAD) { el = c; break; }
    }
    if (el !== magEl) release();
    if (!el) return;
    magEl = el; el.classList.add('magnet', 'magnet-on');
    const r = el.getBoundingClientRect();
    const x = clamp((e.clientX - (r.left + r.width / 2)) * 0.2, -8, 8);
    const y = clamp((e.clientY - (r.top + r.height / 2)) * 0.35, -6, 6);
    el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  }, { passive: true });
  document.addEventListener('pointerleave', release);
  addEventListener('blur', release);

  /* 4. Velocity tilt: gambar produk dan logo di laman utama condong mengikut kelajuan tatal.
     Hanya kotak yang kelihatan dikemas kini. Tidak digunakan pada grid katalog (terlalu berat). */
  const tiltBoxes = $$('.mosaic, .clients');
  if (tiltBoxes.length && 'IntersectionObserver' in window) {
    const vis = new Set();
    const tio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) vis.add(e.target); else { vis.delete(e.target); e.target.style.removeProperty('--tilt'); } }));
    tiltBoxes.forEach(b => tio.observe(b));
    let last = scrollY, lt = performance.now(), v = 0, raf = 0;
    const set = d => vis.forEach(b => b.style.setProperty('--tilt', d.toFixed(1) + 'deg'));
    const tick = () => {
      const now = performance.now(), dt = clamp(now - lt, 8, 100), dy = scrollY - last;
      last = scrollY; lt = now;
      v += (dy / dt - v) * 0.3;   // licinkan kelajuan (px/ms)
      if (dy === 0) v *= 0.82;    // kembali tegak apabila berhenti
      const d = clamp(v * 4, -9, 9);
      set(d);
      if (Math.abs(d) > 0.05) raf = requestAnimationFrame(tick); else { set(0); raf = 0; v = 0; }
    };
    addEventListener('scroll', () => {
      if (reduce.matches || raf) return;
      if (!vis.size) { last = scrollY; return; }
      lt = performance.now() - 16;   // 'last' kekal pada kedudukan sebelum tatal bermula
      raf = requestAnimationFrame(tick);
    }, { passive: true });
  }

  /* 5. Toggle squash: suis Sebulan / Setahun pada kalkulator */
  const tgl = document.getElementById('cPeriod');
  if (tgl) {
    tgl.addEventListener('click', () => {
      const on = tgl.getAttribute('aria-checked') !== 'true';
      tgl.setAttribute('aria-checked', on);
      tgl.classList.remove('sq'); void tgl.offsetWidth; tgl.classList.add('sq');
      tgl.dispatchEvent(new CustomEvent('period', { bubbles: true, detail: on ? 'year' : 'month' }));
    });
    tgl.addEventListener('animationend', () => tgl.classList.remove('sq'));
  }

  /* 6. Search expand: kotak carian katalog mengembang apabila digunakan */
  const sx = document.querySelector('.sx'), sxIn = sx && sx.querySelector('input');
  if (sxIn) {
    const shortPh = sxIn.getAttribute('placeholder'), longPh = sxIn.dataset.ph || shortPh;
    sxIn.addEventListener('focus', () => sxIn.setAttribute('placeholder', longPh));
    sxIn.addEventListener('blur', () => sxIn.setAttribute('placeholder', shortPh));
    sxIn.addEventListener('keydown', e => { if (e.key === 'Escape') { sxIn.value = ''; sxIn.dispatchEvent(new Event('input', { bubbles: true })); sxIn.blur(); } });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); sxIn.focus(); }
    });
  }
})();
