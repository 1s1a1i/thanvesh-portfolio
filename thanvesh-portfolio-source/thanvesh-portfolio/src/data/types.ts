export type ProjectStatus = 'Application' | 'Research' | 'Research concept' | 'Project';

export interface Project {
  id: string;
  number: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  /** Only include technologies verified from the project's code or README. */
  stack?: string[];
  cover: string;
  /** Only include when the link has been provided and checked. */
  github?: string;
  /** Only include when a live demo has been provided. */
  liveDemo?: string;
}

export type ProjectCategory = 'All' | 'AI & ML' | 'Platforms & Web' | 'Research';

export interface SkillGroup {
  title: string;
  items: { name: string; icon?: string; short?: string }[];
}

export interface Education {
  title: string;
  institution: string;
  location: string;
  period: string;
  detail: string;
  highlight?: string;
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  context: string;
  bullets: string[];
}

export interface Certification {
  title: string;
  issuer?: string;
  /** Add when you have the certificate link. Omitted entries show no link button. */
  url?: string;
  /** Add when you have an image of the certificate. Omitted entries show no preview. */
  image?: string;
}
