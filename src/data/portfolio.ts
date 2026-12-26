export type Project = {
  title: string;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  tags: string[];
  link: string;
};

export type Certificate = {
  title: string;
  issuer: string;
  year: string;
  image: string;
  width: number;
  height: number;
  alt: string;
};

export const name = {
  first: "Ibnu",
  last: "Ubaidillah",
};

export const heroText =
  "I'm a Software Engineering student at SMKN 1 Bangil. I build web apps with clean code and interfaces that are easy to use.";

export const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "PHP",
  "MySQL",
  "React",
  "Next.js",
  "Laravel",
  "Supabase",
  "Python",
  "Git",
  "GitHub",
  "Figma",
  "VS Code",
];

export const projects: Project[] = [
  {
    title: "Mosque finance manager",
    description:
      "A web app for recording mosque finances, from donations and zakat to spending. Built with Sahrul Ramadhan Hardiansyah.",
    image: "/images/Project-1.png",
    width: 1919,
    height: 1079,
    alt: "Screenshot of the mosque finance manager dashboard",
    tags: ["Next.js", "Tailwind CSS", "Supabase"],
    link: "https://github.com/SahrulRamadhanHardiansyah/masjid-app",
  },
  {
    title: "School library system",
    description:
      "A library system for SMKN 1 Bangil, built as a class assignment with the Laravel framework.",
    image: "/images/project-2.png",
    width: 1850,
    height: 850,
    alt: "Screenshot of the school library system",
    tags: ["Laravel", "Tailwind CSS", "MySQL"],
    link: "https://github.com/Ibnuubaidillah1009/Tugas-Sistem-Perpustakaan2",
  },
  {
    title: "Plants vs Zombies",
    description:
      "A Plants vs Zombies game in plain HTML, CSS, and JavaScript, made for the LKS Web Technologies task.",
    image: "/images/project-3.png",
    width: 1247,
    height: 753,
    alt: "Screenshot of the Plants vs Zombies game",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/Ibnuubaidillah1009/Plant-VS-Zombie-LKS",
  },
];

export const certificates: Certificate[] = [
  {
    title: "Medallion for Excellence",
    issuer: "LKS Web Technologies, Provinsi Jawa Timur",
    year: "2026",
    image: "/images/cert-4.jpeg",
    width: 1080,
    height: 769,
    alt: "Certificate: Medallion for Excellence, LKS Web Technologies Provinsi Jawa Timur, 2026",
  },
  {
    title: "Juara 2",
    issuer: "LKS Web Technologies, tingkat kabupaten",
    year: "2026",
    image: "/images/cert-1.jpeg",
    width: 1080,
    height: 770,
    alt: "Certificate: Juara 2 LKS Web Technologies tingkat kabupaten, 2026",
  },
  {
    title: "UBIG Bootcamp Web Technologies",
    issuer: "Tingkat provinsi",
    year: "2026",
    image: "/images/cert-3.png",
    width: 2410,
    height: 1760,
    alt: "Certificate: UBIG Bootcamp Web Technologies tingkat provinsi, 2026",
  },
  {
    title: "UBIG Bootcamp Web Technologies",
    issuer: "UBIG",
    year: "2025",
    image: "/images/cert-2.png",
    width: 1536,
    height: 1024,
    alt: "Certificate: UBIG Bootcamp Web Technologies, 2025",
  },
];

export const links = {
  whatsapp: "https://wa.link/cffu6f",
  github: "https://github.com/Ibnuubaidillah1009",
  instagram: "https://instagram.com/bayyyy_6",
};
