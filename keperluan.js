/* ============ MAKLUMAT KEPERLUAN ============
   Untuk produk yang dibekalkan mengikut spesifikasi. Kunci = nama ikon produk.
   Senarai ini dipaparkan pada katalog dan ditambah pada mesej WhatsApp supaya agensi mengisi keperluan dahulu.
   Jangan letak nama jenama di sini: jenama dan model dicadangkan selepas keperluan jelas. */
const KEPERLUAN = {
  laptop:   ["Kuantiti", "Kegunaan (cth. pentadbiran, grafik)", "Spesifikasi minimum, jika ada"],
  board:    ["Saiz bilik atau bilangan peserta", "Kuantiti", "Kegunaan (mesyuarat, latihan, kelas)"],
  clock:    ["Bilangan staf", "Bilangan lokasi", "Kaedah (wajah, cap jari atau kad)"],
  shredder: ["Bilangan pengguna", "Tahap keselamatan (cth. P-4)", "Bahan (kertas, kad, CD)"],
  led:      ["Saiz paparan", "Dalam atau luar bangunan", "Lokasi pemasangan"],
  speaker:  ["Jenis ruang", "Bilangan orang", "Sistem sedia ada, jika ada"],
  cctv:     ["Bilangan kamera", "Dalam atau luar bangunan", "Beli atau sewa"],
  handset:  ["Bilangan talian", "Bilangan cawangan", "Sistem sedia ada, jika ada"],
  monitor:  ["Saiz skrin", "Kuantiti", "Lokasi pemasangan"],
  kiosk:    ["Kegunaan (bayaran, giliran, pendaftaran)", "Kuantiti", "Sistem yang perlu disambungkan"]
};
const isiKeperluan = k => KEPERLUAN[k] ? "\n\nKeperluan kami:\n" + KEPERLUAN[k].map(x => "- " + x + ": ").join("\n") : "";
