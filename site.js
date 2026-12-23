/* ============ DIKONGSI OLEH SEMUA HALAMAN ============
   Mod cerah / gelap dan butang cetak. Mod dipilih sebelum halaman dilukis oleh skrip kecil dalam <head>:
   lalai cerah; pilihan pelawat disimpan dalam pelayar; ?tema=gelap atau ?tema=cerah pada pautan menetapkannya. */
(() => {
  const root = document.documentElement, btn = document.getElementById('tema');
  const meta = document.querySelector('meta[name="theme-color"]');
  const paint = () => {
    const dark = root.classList.contains('dark');
    if (btn) { btn.setAttribute('aria-pressed', dark); btn.title = dark ? 'Tukar ke mod cerah' : 'Tukar ke mod gelap'; }
    if (meta) meta.content = dark ? '#05070A' : '#0A3250';
  };
  paint();
  if (btn) btn.addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    try { localStorage.setItem('tema', dark ? 'gelap' : 'cerah'); } catch (e) {}
    paint();
    dispatchEvent(new Event('resize'));   // pil navigasi dan tajuk mengukur semula
  });
  document.querySelectorAll('.js-print').forEach(b => b.addEventListener('click', () => print()));
})();
