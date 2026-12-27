import type { Dictionary } from "../types";

const id: Dictionary = {
  meta: {
    title: "Ibnu Ubaidillah: Aplikasi Web, Kode Bersih, Antarmuka Mudah",
    description:
      "Siswa Rekayasa Perangkat Lunak di SMKN 1 Bangil yang membangun aplikasi web dengan kode bersih dan antarmuka yang mudah digunakan.",
    ogDescription:
      "Siswa Rekayasa Perangkat Lunak di SMKN 1 Bangil. Proyek, sertifikat, dan kontak.",
  },
  nav: {
    skip: "Langsung ke konten",
    work: "Karya",
    certificates: "Sertifikat",
    contact: "Kontak",
    mainLabel: "Navigasi utama",
    languageLabel: "Pilih bahasa",
    langId: "Bahasa Indonesia",
    langEn: "English",
    menuLabel: "Menu navigasi",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
  },
  hero: {
    intro:
      "Saya siswa Rekayasa Perangkat Lunak di SMKN 1 Bangil. Saya membangun aplikasi web dengan kode yang bersih dan antarmuka yang mudah digunakan.",
    cta: "Lihat karya saya",
  },
  welcomeVoice: {
    caption: "Selamat datang di website portofolio saya, perkenalkan nama saya Ibnu Ubaidillah",
    label: "Putar sapaan suara",
    dismissLabel: "Tutup sapaan",
  },
  marquee: {
    label: "Keahlian",
  },
  work: {
    heading: "Karya pilihan",
  },
  projectCard: {
    github: "Lihat di GitHub",
    details: "Lihat detail proyek",
    liveFallback: "Coba langsung",
  },
  certificates: {
    heading: "Sertifikat",
    githubCta: "Lihat semua proyek di GitHub",
    previewLabel: "Pratinjau sertifikat",
    close: "Tutup",
  },
  footer: {
    heading: "Mari membangun sesuatu.",
  },
  projects: {
    mosque: {
      title: "Manajer keuangan masjid",
      description:
        "Aplikasi web untuk mencatat keuangan masjid, dari donasi dan zakat hingga pengeluaran. Dibangun bersama Sahrul Ramadhan Hardiansyah.",
      alt: "Tangkapan layar dasbor manajer keuangan masjid",
    },
    library: {
      title: "Sistem perpustakaan sekolah",
      description:
        "Sistem perpustakaan untuk SMKN 1 Bangil, dibuat sebagai tugas kelas dengan framework Laravel.",
      alt: "Tangkapan layar sistem perpustakaan sekolah",
    },
    pvz: {
      title: "Plants vs Zombies",
      description:
        "Game Plants vs Zombies dengan HTML, CSS, dan JavaScript murni, dibuat untuk tugas LKS Web Technologies.",
      alt: "Tangkapan layar game Plants vs Zombies",
      liveLabel: "Coba gamenya",
    },
    nesaba: {
      title: "Sistem Absensi Nesaba",
      description:
        "Sistem manajemen absensi sekolah berbasis web dengan integrasi sidik jari, dirancang untuk mengotomatiskan pencatatan kehadiran siswa dan guru di SMKN 1 Bangil.",
      alt: "Tangkapan layar dasbor admin Sistem Absensi Nesaba",
      status: "Proyek privat",
      detailCta: "Lihat detail proyek",
    },
  },
  certificateItems: {
    medallion: {
      title: "Medallion for Excellence",
      issuer: "LKS Web Technologies, Provinsi Jawa Timur",
      alt: "Sertifikat: Medallion for Excellence, LKS Web Technologies Provinsi Jawa Timur, 2026",
    },
    district: {
      title: "Juara 2",
      issuer: "LKS Web Technologies, tingkat kabupaten",
      alt: "Sertifikat: Juara 2 LKS Web Technologies tingkat kabupaten, 2026",
    },
    "ubig-province": {
      title: "UBIG Bootcamp Web Technologies",
      issuer: "Tingkat provinsi",
      alt: "Sertifikat: UBIG Bootcamp Web Technologies tingkat provinsi, 2026",
    },
    "ubig-2025": {
      title: "UBIG Bootcamp Web Technologies",
      issuer: "UBIG",
      alt: "Sertifikat: UBIG Bootcamp Web Technologies, 2025",
    },
  },
  nesaba: {
    back: "Kembali ke karya pilihan",
    backCta: "Kembali ke karya pilihan",
    sections: {
      overview: "Ikhtisar Proyek",
      background: "Latar Belakang Proyek",
      features: "Fitur Utama",
      stack: "Tumpukan Teknologi",
      architecture: "Arsitektur Sistem",
      contributions: "Kontribusi Pengembangan",
      ownership: "Pemberitahuan Kepemilikan Proyek",
    },
    overview:
      "Sistem Absensi Nesaba adalah sistem manajemen absensi sekolah berbasis web yang dibangun untuk SMKN 1 Bangil. Sistem ini mencatat kehadiran siswa dan guru melalui perangkat sidik jari terintegrasi dan memberi administrator sekolah satu dasbor untuk data master, transaksi absensi, dan laporan.",
    background:
      "Kehadiran di SMKN 1 Bangil dulu dicatat dengan tangan. Guru memanggil nama di kelas, lalu rekapnya disalin ke laporan kertas di akhir setiap periode, sehingga lambat dan mudah hilang. Nesaba menggantikan alur itu dengan pemindaian sidik jari: setiap catatan diberi cap waktu, disimpan sekali, dan siap dilaporkan. Sistem ini milik sekolah dan berjalan di jaringan internal sekolah.",
    features: [
      {
        title: "Check-in sidik jari",
        body: "Siswa dan guru dikenali lewat pemindaian sidik jari, bukan panggilan absen manual.",
      },
      {
        title: "Absensi siswa",
        body: "Status kehadiran harian setiap siswa: hadir, terlambat, izin, sakit, atau alpa.",
      },
      {
        title: "Absensi guru",
        body: "Catatan kehadiran terpisah untuk staf pengajar, dilacak independen dari siswa.",
      },
      {
        title: "Data master",
        body: "Siswa, guru, kelas, mata pelajaran, jadwal guru, dan perangkat sidik jari terdaftar dalam satu tempat.",
      },
      {
        title: "Transaksi mentah",
        body: "Setiap pemindaian disimpan sebagai transaksi mentah sebelum diolah menjadi catatan absensi.",
      },
      {
        title: "Laporan absensi",
        body: "Rekap per kelas, per siswa, dan per periode, siap ditinjau atau dicetak.",
      },
      {
        title: "Dasbor admin",
        body: "Total hari ini untuk siswa dan guru, komposisi kehadiran, dan status perangkat dalam sekilas.",
      },
      {
        title: "Pengaturan hari sekolah",
        body: "Aturan absensi mengikuti kalender sekolah, jadi hari libur ditandai alih-alih dihitung sebagai alpa.",
      },
    ],
    stack: [
      {
        name: "Laravel 13",
        role: "REST API, autentikasi, logika absensi, dan kueri laporan",
      },
      {
        name: "React.js",
        role: "Antarmuka admin dan tampilan dasbor",
      },
      {
        name: "TypeScript",
        role: "Kode frontend bertipe untuk antarmuka admin",
      },
      {
        name: "MySQL",
        role: "Basis data relasional untuk data master dan transaksi absensi",
      },
    ],
    architecture: [
      {
        step: "01",
        title: "Perangkat sidik jari",
        body: "Pembaca BioFinger mengambil pemindaian sidik jari dan mengirim templatnya ke aplikasi.",
      },
      {
        step: "02",
        title: "Laravel 13 API",
        body: "API memvalidasi pemindaian, mencocokkannya dengan siswa atau guru, dan menentukan status kehadiran berdasarkan pengaturan absensi sekolah.",
      },
      {
        step: "03",
        title: "MySQL",
        body: "Data master, templat sidik jari, transaksi mentah, dan catatan absensi disimpan dalam satu basis data relasional.",
      },
      {
        step: "04",
        title: "Dasbor React + TypeScript",
        body: "Administrator memantau kehadiran, mengelola data master, dan menarik laporan dari peramban.",
      },
    ],
    contributions: [
      "Merancang skema MySQL untuk data master, catatan sidik jari, dan transaksi absensi.",
      "Membangun REST API Laravel 13, termasuk autentikasi dan akses berbasis peran untuk administrator.",
      "Menerapkan integrasi sidik jari yang menerima pemindaian dan mengubahnya menjadi catatan absensi.",
      "Mengembangkan dasbor admin React dan TypeScript, termasuk metrik ringkasan harian dan tampilan status perangkat.",
      "Menulis kueri laporan yang dipakai untuk rekap absensi kelas, siswa, dan periode.",
    ],
    ownershipNotice:
      "Proyek ini dikembangkan untuk SMKN 1 Bangil. Karena kepemilikan proyek dan pertimbangan keamanan, kode sumber dan aplikasi produksi tidak dapat diakses publik.",
  },
};

export default id;
 