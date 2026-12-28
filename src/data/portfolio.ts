export type ProjectId = "mosque" | "library" | "pvz" | "nesaba";

export type ProjectMedia = {
  id: ProjectId;
  image: string;
  width: number;
  height: number;
  tags: string[];
  link?: string;
  live?: string;
  detailHref?: string;
};

export type CertificateId = "medallion" | "district" | "ubig-province" | "ubig-2025";

export type CertificateMedia = {
  id: CertificateId;
  year: string;
  image: string;
  width: number;
  height: number;
};

export const name = {
  first: "Ibnu",
  last: "Ubaidillah",
};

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

const mosqueProject: ProjectMedia = {
  id: "mosque",
  image: "/images/Project-1.png",
  width: 1919,
  height: 1079,
  tags: ["Next.js", "Tailwind CSS", "Supabase"],
  link: "https://github.com/SahrulRamadhanHardiansyah/masjid-app",
};

const libraryProject: ProjectMedia = {
  id: "library",
  image: "/images/project-2.png",
  width: 1850,
  height: 850,
  tags: ["Laravel", "Tailwind CSS", "MySQL"],
  link: "https://github.com/Ibnuubaidillah1009/Tugas-Sistem-Perpustakaan2",
};

const pvzProject: ProjectMedia = {
  id: "pvz",
  image: "/images/project-3.png",
  width: 1247,
  height: 753,
  tags: ["HTML", "CSS", "JavaScript"],
  link: "https://github.com/Ibnuubaidillah1009/Plant-VS-Zombie-LKS",
  live: "https://plant-vs-zombie-lks.vercel.app",
};

const nesabaProject: ProjectMedia = {
  id: "nesaba",
  image: "/images/Project-4.png",
  width: 2378,
  height: 1203,
  tags: ["Laravel 13", "React.js", "TypeScript", "MySQL"],
  detailHref: "/projects/nesaba-attendance-system",
};

export const projects: ProjectMedia[] = [
  mosqueProject,
  libraryProject,
  pvzProject,
  nesabaProject,
];

export const nesabaAttendance = nesabaProject;

export const certificates: CertificateMedia[] = [
  {
    id: "medallion",
    year: "2026",
    image: "/images/cert-4.jpeg",
    width: 1080,
    height: 769,
  },
  {
    id: "district",
    year: "2026",
    image: "/images/cert-1.jpeg",
    width: 1080,
    height: 770,
  },
  {
    id: "ubig-province",
    year: "2026",
    image: "/images/cert-3.png",
    width: 2410,
    height: 1760,
  },
  {
    id: "ubig-2025",
    year: "2025",
    image: "/images/cert-2.png",
    width: 1536,
    height: 1024,
  },
];

export const links = {
  whatsapp: "https://wa.link/cffu6f",
  github: "https://github.com/Ibnuubaidillah1009",
  instagram: "https://instagram.com/bayyyy_6",
};
