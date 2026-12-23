# Toshiba Tec Malaysia — Government, State & GLC Brochure

A customer-focused digital brochure for Malaysian government agencies, state bodies, local authorities (PBT), statutory bodies and GLCs.

Prepared by **Shaziq Idham**, Business Development Executive (Government Accounts), Toshiba Tec Malaysia, Johor Bahru Branch.

## Pages
- `index.html`: short, Bahasa Malaysia main page. 5 pain points, agencies served, procurement options, contact
- `katalog.html`: full catalogue in Malay, same design as the main page: 44 Toshiba products with brochures, on-request products, and software
- `styles.css`: shared design for both pages

## Images
All product images and most logos are stored in this repo (`images/` and `logos/`), with the original website as a fallback.
To add a new image from another site, add a line to `tools/assets.txt` (`URL|output-path`) and push. GitHub downloads it automatically.

## Visitor statistics
The page counts visits and clicks (WhatsApp, pain points, brochures) with GoatCounter, which uses no cookies.
To see the numbers, create a free account at goatcounter.com with the code `toshibajb`, then open https://toshibajb.goatcounter.com.

## Adding products later (shredder, CCTV, VoIP, etc.)
In `index.html`, add an item to `PROD`, then list its key under the right pain point in `PAINS`. Agencies go in `CLIENTS`.

## What's in the catalogue
- **"What is your office struggling with?"**: 8 common public-sector challenges, each showing the problem, the outcome, and recommended products and software
- **Printer sizing guide**: Compact / Standard / Enterprise by office size
- **Full catalogue**: 44 products with filters, search, official brochure PDFs and spec links
- **25 software & service solutions**: EDMS, scanning, asset tracking, RPA, HRMS and more
- **Enquiry list**: customers add items and send the list by WhatsApp or email in one tap
- How-to-buy steps, FAQ and contact details

## Editing your details
Open `index.html` and edit the `CONFIG` block near the bottom of the file (name, phone, WhatsApp number, email, branch, MOF number).

## Viewing
Open `index.html` in any web browser with internet access. Product images and brochure PDFs load from toshibatec.com.my.

To share it as a website, turn on **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root). Note that GitHub Pages sites are public even when the repository is private, and this page shows your mobile number and MOF number.

## Design system
The pages follow one shared stylesheet, `styles.css`, redesigned with the Hallmark design skill:
- Every colour and size is a token at the top of `styles.css` (Toshiba red `#E42526`, navy `#0A3250`). Change a token there instead of writing new colours.
- The Fira Sans font is stored in `fonts/` (SIL Open Font License), so the site no longer loads Google Fonts.
- The main page tells the buying journey in four numbered stages: the problem, the range, the cost and the purchase. It ends with a letter from the account manager.

## Interaksi mikro (`motion.js`)

Dikongsi oleh `index.html` dan `katalog.html`. Semua kesan gerakan dimatikan jika pelawat memilih "kurangkan gerakan" dalam tetapan peranti.

| Kesan | Di mana |
|---|---|
| Toggle squash | Butang Sebulan / Setahun pada kalkulator |
| Magnetic button | Butang utama di hero, kalkulator, panel cabaran dan surat penutup (tetikus sahaja) |
| Tap pill glide | Navigasi atas (ikut bahagian yang dibaca) dan penapis katalog |
| Skeleton handoff | Gambar produk dan logo pelanggan semasa dimuat |
| Search expand | Kotak carian katalog (tekan `/` untuk terus mencari) |
| Velocity tilt | Gambar produk dan logo di laman utama condong mengikut kelajuan tatal (tidak pada katalog, terlalu berat) |

## Mod cerah dan gelap

Lalai ialah mod cerah (biru laut, merah dan putih Toshiba). Butang bulan/matahari di kepala halaman menukar mod, dan pilihan disimpan dalam pelayar pelawat.

- Pautan `?tema=gelap` atau `?tema=cerah` membuka halaman terus dalam mod itu.
- `glass.css` dan `dark.css`: rupa kaca obsidian, hanya di bawah `html.dark` dan hanya untuk skrin.
- `kinetic.js`: tajuk bertanda `data-kin` menggunakan fon Anybody (OFL) dalam kedua-dua mod.
- `site.js`: suis mod dan butang cetak.

## Fail lain

| Fail | Kegunaan |
|---|---|
| `keperluan.js` | Soalan keperluan bagi produk ikut spesifikasi. Dipapar pada katalog dan ditambah pada mesej WhatsApp. Jangan letak nama jenama di sini. |
| `privasi.html` | Notis privasi. Kemas kini tarikh apabila kandungan berubah. |
| `404.html` | Halaman untuk pautan yang tidak wujud. |
| `vendor/qrcode.min.js` | Penjana kod QR (MIT), disimpan sendiri. |
| `logos/*.webp` | Semua logo pelanggan, disimpan sendiri. |

Katalog memaparkan 12 produk dahulu (8 di telefon). Bilangan ini ditetapkan oleh `step()` dalam `katalog.html`.
Data produk untuk Google (`ItemList`) berada dalam `<head>` `katalog.html`; kemas kini bersama `PRODUCTS` apabila produk berubah.
Cetakan: gaya A4 berada di hujung `styles.css` (`@media print`). Laman utama 2 muka, katalog 4 muka.
