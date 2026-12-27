import type { CertificateId, ProjectId } from "@/data/portfolio";

export type ProjectContent = {
  title: string;
  description: string;
  alt: string;
  /** Label tombol demo langsung (mis. "Coba gamenya"). */
  liveLabel?: string;
  /** Penanda status di kartu proyek (mis. "Proyek privat"). */
  status?: string;
  /** Label tombol menuju halaman detail proyek. */
  detailCta?: string;
};

export type CertificateContent = {
  title: string;
  issuer: string;
  alt: string;
};

export type Feature = {
  title: string;
  body: string;
};

export type StackItem = {
  name: string;
  role: string;
};

export type ArchitectureLayer = {
  step: string;
  title: string;
  body: string;
};

export type NesabaContent = {
  back: string;
  backCta: string;
  sections: {
    overview: string;
    background: string;
    features: string;
    stack: string;
    architecture: string;
    contributions: string;
    ownership: string;
  };
  overview: string;
  background: string;
  features: Feature[];
  stack: StackItem[];
  architecture: ArchitectureLayer[];
  contributions: string[];
  ownershipNotice: string;
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    ogDescription: string;
  };
  nav: {
    skip: string;
    work: string;
    certificates: string;
    contact: string;
    mainLabel: string;
    languageLabel: string;
    langId: string;
    langEn: string;
    menuLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    intro: string;
    cta: string;
  };
  welcomeVoice: {
    /** Teks yang tampil selama sapaan diputar. */
    caption: string;
    /** Label tombol untuk memutar sapaan saat autoplay diblokir. */
    label: string;
    dismissLabel: string;
  };
  marquee: {
    label: string;
  };
  work: {
    heading: string;
  };
  projectCard: {
    github: string;
    details: string;
    liveFallback: string;
  };
  certificates: {
    heading: string;
    githubCta: string;
    previewLabel: string;
    close: string;
  };
  footer: {
    heading: string;
  };
  projects: Record<ProjectId, ProjectContent>;
  certificateItems: Record<CertificateId, CertificateContent>;
  nesaba: NesabaContent;
};
