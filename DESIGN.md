# DESIGN.md: Portofolio Ibnu Ubaidillah

## 1. Tujuan
Rombak total portofolio menjadi clean, elegan, dan hidup, hanya dengan hitam dan putih. Tanpa foto diri: tipografi nama adalah pusat perhatian.

## 2. Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- `next/font/google` (Syne, Manrope) dan `next/image`
- Animasi cukup dengan CSS + `IntersectionObserver`, tanpa library tambahan

## 3. Warna
| Token | Nilai | Pemakaian |
|---|---|---|
| `black` | `#000000` | latar utama |
| `white` | `#FFFFFF` | teks, blok terbalik |
| `gray-light` | `#BBBBBB` | teks paragraf |
| `gray-mid` | `#888888` | keterangan kecil |
| `line` | `#333333` | garis pemisah |

Tidak ada warna lain, gradasi dekoratif, atau glow. Semua elemen UI tetap hitam-putih. Foto proyek dan sertifikat tetap berwarna (tanpa `grayscale`).

## 4. Tipografi
| Elemen | Font | Ukuran | Catatan |
|---|---|---|---|
| Nama (h1) | Syne 800 | `clamp(46px, 11.5vw, 148px)` | tracking `-0.04em` |
| Judul section (h2) | Syne 700 | `clamp(32px, 6vw, 60px)` | |
| Judul proyek (h3) | Syne 700 | 30px | |
| Isi | Manrope 400 | 17px / 1.7 | maks. 46ch di hero |
| Keterangan | Manrope 400 | 14px | |

## 5. Layout
Lebar konten maks. 1100px, padding samping 24px, jarak antar section 120px, rata kiri.

```
[Ibnu]                       [Work  Certificates  Contact]
IBNU            (tampil: Ibnu, solid)
UBAIDILLAH      (tampil: Ubaidillah, outline)
Deskripsi singkat
[See my work]
=========== marquee skill → ===========  (latar putih)
=========== marquee skill ← ===========  (outline)
Selected work
[gambar]  | teks
teks      | [gambar]      (selang-seling)
Certificates
baris daftar, klik untuk pratinjau
----------- footer putih ------------
Let's build something.   WhatsApp GitHub Instagram
```

## 6. Komponen
```
app/
  layout.tsx        font, metadata
  page.tsx          susunan section
  globals.css       token, keyframes
components/
  Navbar.tsx
  Hero.tsx          "use client" (spotlight)
  SkillMarquee.tsx
  Projects.tsx
  ProjectCard.tsx   "use client" (bingkai mengikuti kursor)
  Certificates.tsx  "use client" (dialog)
  Footer.tsx
  Reveal.tsx        "use client" (muncul saat scroll)
  WelcomeVoice.tsx  "use client" (sapaan suara kunjungan pertama)
data/
  portfolio.ts      skills, projects, certificates, links
public/images/      proyek dan sertifikat
public/audio/       welcome.mp3 (id), welcome-en.mp3 (en)
```

## 7. Efek
| Efek | Detail |
|---|---|
| Spotlight kursor | lingkaran putih 280px, `mix-blend-mode: difference`, di atas konten (`z-20`, `pointer-events-none`) agar membalik warna teks, hanya di hero |
| Nama masuk | naik dari bawah 1,1s, baris kedua delay 0,14s |
| Outline nama | isi hitam (`-webkit-text-fill-color`) + stroke putih 3px dengan `paint-order: stroke fill`; saat nama di-hover lapisan putih menyapu dari kiri (`clip-path`) 0,55s lalu menghilang kembali saat kursor pergi |
| Scroll antar section | `scroll-behavior: smooth` untuk tautan anchor navbar, dengan `scroll-padding-top` 5rem; dimatikan saat `prefers-reduced-motion` |
| Marquee | 2 baris berlawanan arah, 70s linear |
| Bingkai proyek | bingkai berjarak dengan garis tepi; bingkai miring mengikuti kursor (rotasi maks. ±5°) dan terangkat 2px saat hover, foto diam di dalamnya |
| Baris sertifikat | latar putih naik dari bawah 0,4s, teks jadi hitam; thumbnail berbingkai rasio 3:2 |
| Reveal | fade + geser 40px, 0,8s, sekali saja |
| Tombol | isi terbalik saat hover |

## 8. Konten
**Hero:** "I'm a Software Engineering student at SMKN 1 Bangil. I build web apps with clean code and interfaces that are easy to use."

**Skills:** HTML, CSS, JavaScript, PHP, MySQL, React, Next.js, Laravel, Supabase, Python, Git, GitHub, Figma, VS Code

**Proyek:**
1. Mosque finance manager: Next.js, Tailwind CSS, Supabase (bersama Sahrul Ramadhan Hardiansyah). https://github.com/SahrulRamadhanHardiansyah/masjid-app
2. School library system: Laravel, Tailwind CSS, MySQL. https://github.com/Ibnuubaidillah1009/Tugas-Sistem-Perpustakaan2
3. Plants vs Zombies (tugas LKS): HTML, CSS, JavaScript. https://github.com/Ibnuubaidillah1009/Plant-VS-Zombie-LKS — live demo: https://plant-vs-zombie-lks.vercel.app (tombol "Try the game", bingkai gambar juga mengarah ke demo)

**Sertifikat (urutan tampil):**
1. Medallion for Excellence, LKS Web Technologies Provinsi Jawa Timur, 2026
2. Juara 2 LKS Web Technologies tingkat kabupaten, 2026
3. UBIG Bootcamp Web Technologies tingkat provinsi, 2026
4. UBIG Bootcamp Web Technologies, 2025

**Kontak:** https://wa.link/cffu6f · https://github.com/Ibnuubaidillah1009 · https://instagram.com/bayyyy_6

## 9. Responsif dan aksesibilitas
- Di bawah 720px proyek menjadi satu kolom.
- Spotlight dan gerak bingkai proyek hanya untuk `pointer: fine` dan mati saat `prefers-reduced-motion`.
- Hormati `prefers-reduced-motion`: matikan animasi dan transisi.
- Fokus keyboard terlihat, semua gambar punya `alt`, dialog bisa ditutup dengan Esc.
- Konten tetap terlihat jika JavaScript gagal dimuat.

## 10. Selesai jika
- [ ] Hanya hitam, putih, dan abu-abu
- [ ] Tidak ada foto diri
- [ ] Rapi di lebar 375px, 768px, dan 1440px
- [ ] Skor Lighthouse Performance dan Accessibility minimal 90
