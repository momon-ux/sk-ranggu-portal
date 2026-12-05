# Portal Rasmi SK Ranggu Tawau (XBA3037)

Portal web rasmi **Sekolah Kebangsaan Ranggu, Tawau, Sabah** yang direka bentuk mengikut susun atur dan tema warna Merah Crimson (`#A60D00`), Hitam (`#000000`), Navy Gelap (`#2B2D42`) serta latar putih bersih gaya SK Brumas Tawau.

## Struktur Projek
- `index.html` — Laman portal penuh (Utama, Info Sekolah, Barisan Tenaga Pengajar, Carta Organisasi 2027, Unit Kurikulum/HEM/Kokurikulum/Sidang Petang, Takwim, SKPM, PIBG, Galeri & Carian Global).
- `css/style.css` — Gaya tema Merah Crimson `#A60D00`, Hero Banner `Sarpanch`, jam digital `Orbitron` dan footer interaktif `#2B2D42`.
- `js/data.js` & `js/portal.js` — Data rasmi SK Ranggu sesi 2027 (61 staf aktif, 26 guru kelas, 18 portfolio HEM, 12 panitia, 4 rumah sukan) bersama semua foto potret rasmi.
- `assets/` — Lencana rasmi SK Ranggu (`skrg.png`), 62 foto potret guru/staf, poster carta organisasi & infografik enrolmen.
- `google-sites-embeds/` — Fail HTML serba lengkap (*standalone*) yang boleh terus disalin dan ditampal ke **Google Sites** (`Insert > Embed > Embed Code`):
  1. `01-utama-embed-google-sites.html` — Badan halaman Utama.
  2. `02-footer-embed-google-sites.html` — Footer interaktif status pejabat.

## Cara Guna
1. **GitHub Pages**: Muat naik / `git push` folder ini ke repositori GitHub baharu (contoh: `momon-ux/sk-ranggu-portal`) dan aktifkan GitHub Pages pada branch `main`.
2. **Google Sites**: Buka fail di dalam `google-sites-embeds/`, salin keseluruhan kod HTML dan tampal melalui menu **Insert → Embed → Embed Code** di Google Sites sekolah.
