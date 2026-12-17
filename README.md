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
| Velocity tilt | Gambar produk dan logo condong mengikut kelajuan tatal |

## Pratonton: Liquid Glass + Kinetic Type

`preview.html` ialah salinan `index.html` dengan dua lapisan tambahan:

- `glass.css`: latar obsidian, panel kaca kabur dengan tepi krom dan aksen merah neon. Hanya pada hero, panel hasil kalkulator, surat penutup dan kaki halaman.
- `kinetic.js`: tajuk hero dan tajuk surat menggunakan fon Anybody (`fonts/anybody-latin-wdth-normal.woff2`, OFL). Huruf berselerak lalu tersusun apabila muncul, dan lebar serta ketebalannya berubah mengikut tatal.

`preview-full.html` pula menggelapkan seluruh halaman (`dark.css`): semua bahagian obsidian dan kaca, dan semua tajuk bahagian kinetik.

Kedua-dua halaman ini `noindex` dan tiada dalam `sitemap.xml`. Selepas mengubah `index.html`, jana semula dengan `python3 tools/build-preview.py`.
