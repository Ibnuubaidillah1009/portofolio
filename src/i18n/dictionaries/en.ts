import type { Dictionary } from "../types";

const en: Dictionary = {
  meta: {
    title: "Ibnu Ubaidillah: Web Apps, Clean Code, Easy Interfaces",
    description:
      "Software Engineering student at SMKN 1 Bangil building web apps with clean code and interfaces that are easy to use.",
    ogDescription:
      "Software Engineering student at SMKN 1 Bangil. Projects, certificates, and contact.",
  },
  nav: {
    skip: "Skip to content",
    work: "Work",
    certificates: "Certificates",
    contact: "Contact",
    mainLabel: "Main",
    languageLabel: "Choose language",
    langId: "Bahasa Indonesia",
    langEn: "English",
    menuLabel: "Navigation menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    intro:
      "I'm a Software Engineering student at SMKN 1 Bangil. I build web apps with clean code and interfaces that are easy to use.",
    cta: "See my work",
  },
  welcomeVoice: {
    caption: "Welcome to my portfolio website, let me introduce myself, my name is Ibnu Ubaidillah",
    label: "Play the voice greeting",
    dismissLabel: "Dismiss greeting",
  },
  marquee: {
    label: "Skills",
  },
  work: {
    heading: "Selected work",
  },
  projectCard: {
    github: "View on GitHub",
    details: "View Project Details",
    liveFallback: "Try it live",
  },
  certificates: {
    heading: "Certificates",
    githubCta: "See all projects on GitHub",
    previewLabel: "Certificate preview",
    close: "Close",
  },
  footer: {
    heading: "Let's build something.",
  },
  projects: {
    mosque: {
      title: "Mosque finance manager",
      description:
        "A web app for recording mosque finances, from donations and zakat to spending. Built with Sahrul Ramadhan Hardiansyah.",
      alt: "Screenshot of the mosque finance manager dashboard",
    },
    library: {
      title: "School library system",
      description:
        "A library system for SMKN 1 Bangil, built as a class assignment with the Laravel framework.",
      alt: "Screenshot of the school library system",
    },
    pvz: {
      title: "Plants vs Zombies",
      description:
        "A Plants vs Zombies game in plain HTML, CSS, and JavaScript, made for the LKS Web Technologies task.",
      alt: "Screenshot of the Plants vs Zombies game",
      liveLabel: "Try the game",
    },
    nesaba: {
      title: "Nesaba Attendance System",
      description:
        "A web-based school attendance management system with fingerprint integration, designed to automate student and teacher attendance management at SMKN 1 Bangil.",
      alt: "Screenshot of the Nesaba Attendance System admin dashboard",
      status: "Private Project",
      detailCta: "View Project Details",
    },
  },
  certificateItems: {
    medallion: {
      title: "Medallion for Excellence",
      issuer: "LKS Web Technologies, East Java Province",
      alt: "Certificate: Medallion for Excellence, LKS Web Technologies East Java Province, 2026",
    },
    district: {
      title: "2nd Place",
      issuer: "LKS Web Technologies, district level",
      alt: "Certificate: 2nd Place LKS Web Technologies district level, 2026",
    },
    "ubig-province": {
      title: "UBIG Bootcamp Web Technologies",
      issuer: "Provincial level",
      alt: "Certificate: UBIG Bootcamp Web Technologies provincial level, 2026",
    },
    "ubig-2025": {
      title: "UBIG Bootcamp Web Technologies",
      issuer: "UBIG",
      alt: "Certificate: UBIG Bootcamp Web Technologies, 2025",
    },
  },
  nesaba: {
    back: "Back to selected work",
    backCta: "Back to selected work",
    sections: {
      overview: "Project Overview",
      background: "Project Background",
      features: "Key Features",
      stack: "Technology Stack",
      architecture: "System Architecture",
      contributions: "Development Contributions",
      ownership: "Project Ownership Notice",
    },
    overview:
      "Nesaba Attendance System is a web-based school attendance management system built for SMKN 1 Bangil. It records student and teacher attendance through an integrated fingerprint device and gives school administrators one dashboard for master data, attendance transactions, and reports.",
    background:
      "Attendance at SMKN 1 Bangil used to be recorded by hand. Teachers called roll in class, and the recap was copied into paper reports at the end of each period, which was slow and easy to lose. Nesaba replaces that workflow with a fingerprint scan: every record is timestamped, stored once, and ready to report. The system is owned by the school and runs on the school's internal network.",
    features: [
      {
        title: "Fingerprint check-in",
        body: "Students and teachers are identified by a fingerprint scan instead of a manual roll call.",
      },
      {
        title: "Student attendance",
        body: "Daily attendance status for every student: present, late, permitted, sick, or absent.",
      },
      {
        title: "Teacher attendance",
        body: "A separate attendance record for teaching staff, tracked independently from students.",
      },
      {
        title: "Master data",
        body: "Students, teachers, classes, subjects, teacher schedules, and registered fingerprint devices in one place.",
      },
      {
        title: "Raw transactions",
        body: "Every scan is stored as a raw transaction before it is resolved into an attendance record.",
      },
      {
        title: "Attendance reports",
        body: "Recaps per class, per student, and per period, ready to be reviewed or printed.",
      },
      {
        title: "Admin dashboard",
        body: "Today's totals for students and teachers, attendance composition, and device status at a glance.",
      },
      {
        title: "School day settings",
        body: "Attendance rules follow the school calendar, so non-school days are flagged instead of counted as absences.",
      },
    ],
    stack: [
      { name: "Laravel 13", role: "REST API, authentication, attendance logic, and report queries" },
      { name: "React.js", role: "Admin interface and dashboard views" },
      { name: "TypeScript", role: "Typed frontend code for the admin interface" },
      { name: "MySQL", role: "Relational database for master data and attendance transactions" },
    ],
    architecture: [
      {
        step: "01",
        title: "Fingerprint device",
        body: "A BioFinger reader takes the fingerprint scan and sends the template to the application.",
      },
      {
        step: "02",
        title: "Laravel 13 API",
        body: "The API validates the scan, matches it to a student or teacher, and resolves the attendance status against the school's attendance settings.",
      },
      {
        step: "03",
        title: "MySQL",
        body: "Master data, fingerprint templates, raw transactions, and attendance records are stored in one relational database.",
      },
      {
        step: "04",
        title: "React + TypeScript dashboard",
        body: "Administrators monitor attendance, manage master data, and pull reports from the browser.",
      },
    ],
    contributions: [
      "Designed the MySQL schema for master data, fingerprint records, and attendance transactions.",
      "Built the Laravel 13 REST API, including authentication and role-based access for administrators.",
      "Implemented the fingerprint integration that receives scans and turns them into attendance records.",
      "Developed the React and TypeScript admin dashboard, including the daily summary metrics and device status views.",
      "Wrote the reporting queries used for class, student, and period attendance recaps.",
    ],
    ownershipNotice:
      "This project was developed for SMKN 1 Bangil. Due to project ownership and security considerations, the source code and production application are not publicly accessible.",
  },
};

export default en;
