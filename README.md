# Ibnu Ubaidillah — Website Portofolio

Website portofolio pribadi yang **hitam-putih**, **dwibahasa (Indonesia / English)**, dan menempatkan tipografi nama sebagai pusat perhatian — tanpa foto diri. Dibangun dengan Next.js 16 (App Router), React 19, TypeScript, dan Tailwind CSS 4, tanpa library animasi tambahan.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)

---

## 🖥️ Apa yang dilihat pengunjung

Satu halaman utama dengan urutan section berikut:

| Section | Isi |
|---|---|
| **Navbar** | Nama pendek "Ubay", tautan *Karya*, *Sertifikat*, *Kontak*, dan pengalih bahasa `ID / EN`. Di layar kecil tautan pindah ke menu hamburger; pengalih bahasa tetap di header. |
| **Hero** | Nama besar dua baris — **Ibnu** (solid) dan **Ubaidillah** (outline). Di bawahnya kalimat perkenalan singkat dan tombol *Lihat karya saya*. Ada lingkaran spotlight putih yang mengikuti kursor dan membalik warna teks (`mix-blend-mode: difference`). |
| **Marquee keahlian** | 14 skill (HTML, CSS, JavaScript, PHP, MySQL, React, Next.js, Laravel, Supabase, Python, Git, GitHub, Figma, VS Code) berjalan dalam dua baris berlawanan arah — satu baris putih solid, satu baris outline. |
| **Karya pilihan** | Empat proyek, kartu bergambar dan teks berselang-seling. Bingkai gambar miring mengikuti kursor (maks. ±5°) dan terangkat saat hover; gambar bisa diklik untuk membuka repo / demo. |
| **Sertifikat** | Daftar empat sertifikat (judul, penerbit, tahun). Klik satu baris untuk membuka pratinjau sertifikat dalam dialog `<dialog>` native (bisa ditutup dengan Esc / tombol Tutup). Di bawahnya ada tautan ke semua proyek di GitHub. |
| **Footer** | Latar putih terbalik: *"Mari membangun sesuatu."* plus tautan WhatsApp, GitHub, dan Instagram. |
| **Sapaan suara** | Pil kecil di kanan bawah memutar satu kalimat sambutan (`welcome.mp3` untuk ID, `welcome-en.mp3` untuk EN) satu kali per browser. Kalau autoplay diblokir, sapaan berbunyi pada interaksi pertama; pil bisa ditekan atau ditutup. |

### Proyek yang ditampilkan

1. **Manajer keuangan masjid** — Next.js, Tailwind CSS, Supabase. Dibangun bersama Sahrul Ramadhan Hardiansyah.
2. **Sistem perpustakaan sekolah** — Laravel, Tailwind CSS, MySQL. Tugas kelas untuk SMKN 1 Bangil.
3. **Plants vs Zombies** — HTML, CSS, JavaScript murni. Tugas LKS Web Technologies, dengan tombol *Coba gamenya* ke demo Vercel.
4. **Sistem Absensi Nesaba** — Laravel 13, React.js, TypeScript, MySQL. Proyek privat sekolah, punya halaman detail sendiri berisi ikhtisar, latar belakang, fitur utama, tumpukan teknologi, arsitektur sistem, dan kontribusi pengembangan.

### Sertifikat

1. Medallion for Excellence — LKS Web Technologies, Provinsi Jawa Timur (2026)
2. Juara 2 — LKS Web Technologies, tingkat kabupaten (2026)
3. UBIG Bootcamp Web Technologies — tingkat provinsi (2026)
4. UBIG Bootcamp Web Technologies (2025)

---

## ✨ Detail teknis & efek

- **Monokrom total** — token warna hanya `#000000`, `#FFFFFF`, `#BBBBBB`, `#888888`, `#333333`. Foto proyek dan sertifikat tetap berwarna.
- **Tipografi** — Syne (700/800) untuk nama dan judul, Manrope (400–600) untuk isi, dimuat lewat `next/font/google` di `src/lib/fonts.ts`.
- **Animasi tanpa library** — keyframes CSS + `IntersectionObserver`:
  - Nama hero naik dari bawah (1,1s, baris kedua delay 0,14s); garis outline terisi putih menyapu saat hover (di perangkat sentuh berulang otomatis).
  - Section muncul dengan fade + geser 40px sekali saja; kelas `reveal-armed` baru dipasang dari JS, jadi konten tetap terlihat kalau JavaScript gagal dimuat.
  - Baris sertifikat terisi putih saat hover/fokus, teks berubah hitam, thumbnail berbingkai 3:2.
  - Tombol `.btn-invert` membalik isi saat hover; tautan `.link-draw` menggambar garis bawah.
  - Marquee 70s linear (dipercepat di layar kecil).
- **Aksesibilitas** — skip link, fokus keyboard terlihat, `aria-label`/`aria-current` pada navigasi dan pengalih bahasa, semua gambar ber-`alt`, dialog bisa ditutup dengan Esc, `prefers-reduced-motion` mematikan semua animasi, dan efek kursor hanya aktif di `pointer: fine`.
- **SEO** — Metadata API per locale (title, description, Open Graph, Twitter Card, `lang` pada `<html>`), `metadataBase` diarahkan ke `https://ibnuubaidillah.com`.

---

## 🛠️ Tech Stack

| Kategori | Teknologi |
|---|---|
| Framework | Next.js 16.2.1 (App Router) |
| UI | React 19.2.4 |
| Bahasa | TypeScript 5 (strict) |
| Styling | Tailwind CSS 4 (`@tailwindcss/postcss`) |
| Font | `next/font/google` — Syne & Manrope |
| Gambar | `next/image` |
| Animasi | CSS keyframes + `IntersectionObserver` (tanpa library) |
| i18n | Kamus TypeScript buatan sendiri + `proxy.ts` |
| Deployment | Vercel |

---

## 📁 Struktur proyek

```
src/
├── app/
│   ├── globals.css                    # token warna, font, keyframes, efek
│   └── [locale]/
│       ├── layout.tsx                 # root layout, font, metadata per bahasa
│       ├── page.tsx                   # beranda: Navbar → Hero → Marquee → Projects → Certificates → Footer + WelcomeVoice
│       └── projects/
│           └── nesaba-attendance-system/page.tsx   # halaman detail proyek Nesaba
├── components/
│   ├── Navbar.tsx                     # header + pengalih bahasa
│   ├── MobileMenu.tsx                 # menu hamburger (< lg)
│   ├── Hero.tsx                       # nama, intro, CTA, spotlight kursor
│   ├── SkillMarquee.tsx               # dua baris marquee skill
│   ├── Projects.tsx                   # daftar karya pilihan
│   ├── ProjectCard.tsx                # kartu proyek + bingkai miring
│   ├── Certificates.tsx               # daftar sertifikat + dialog pratinjau
│   ├── Footer.tsx                     # penutup putih + tautan sosial
│   ├── WelcomeVoice.tsx               # sapaan suara sekali putar
│   ├── Reveal.tsx                     # hook reveal saat scroll
│   └── RevealSection.tsx              # pembungkus reveal untuk halaman detail
├── data/
│   └── portfolio.ts                   # nama, skills, proyek, sertifikat, tautan
├── i18n/
│   ├── config.ts                      # daftar locale (id, en), default id
│   ├── paths.ts                       # localizePath()
│   ├── types.ts                       # tipe Dictionary
│   ├── get-dictionary.ts              # ambil kamus per locale
│   └── dictionaries/{id,en}.ts        # seluruh teks UI
├── lib/
│   └── fonts.ts                       # Syne + Manrope via next/font
└── proxy.ts                           # rewrite/redirect locale di URL

public/
├── audio/welcome.mp3, welcome-en.mp3  # sapaan suara ID & EN
└── images/                            # screenshot proyek + scan sertifikat
```

> Catatan: `public/images/` masih menyimpan aset dari desain lama (logo skill, `Profile.jpeg`, `avatar.svg`) yang tidak lagi dipakai halaman mana pun. Konten yang tampil sepenuhnya diatur dari `src/data/portfolio.ts` dan file kamus.

`DESIGN.md` menyimpan spesifikasi desain lengkap (token warna, ukuran tipografi, daftar efek, kriteria selesai) yang jadi acuan tampilan saat ini.

---

## 🚀 Menjalankan di lokal

**Prasyarat:** Node.js 20.9+ dan npm.

```bash
# Clone repository
git clone https://github.com/Ibnuubaidillah1009/portofolio.git
cd portofolio

# Install dependensi
npm install

# Jalankan mode pengembangan
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) — versi Inggris di [http://localhost:3000/en](http://localhost:3000/en).

```bash
# Build produksi lalu jalankan
npm run build
npm start

# Lint
npm run lint
```

`next.config.ts` mengizinkan origin `*.trycloudflare.com` untuk dev (berguna saat menguji dari perangkat lain lewat tunnel).

---

## 🌍 Deployment

Proyek ini disiapkan untuk **Vercel**: push ke GitHub lalu hubungkan repo-nya, dan setiap push ke `main` otomatis ter-deploy. Tidak ada variabel lingkungan yang dibutuhkan.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## 📬 Kontak

- **WhatsApp** — [wa.link/cffu6f](https://wa.link/cffu6f)
- **GitHub** — [@Ibnuubaidillah1009](https://github.com/Ibnuubaidillah1009)
- **Instagram** — [@bayyyy_6](https://instagram.com/bayyyy_6)

---

> Dibuat oleh **Ibnu Ubaidillah** — siswa Rekayasa Perangkat Lunak, SMKN 1 Bangil.
