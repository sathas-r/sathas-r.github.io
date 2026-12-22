export type ProjectCategory = 'Full Stack' | 'Desktop / ERP' | 'Web API' | 'Website';

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'mail' | 'phone';
}

export interface ProfileData {
  name: string;
  initials: string;
  /** Optional: set to e.g. "/images/profile.jpg" to replace the monogram placeholder */
  profileImageUrl: string;
  professionalTitle: string;
  shortRole: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  resumePdfUrl: string;
  resumeFileName: string;
  availabilityText: string;
  socials: SocialLink[];
  aboutParagraphs: string[];
  aboutHighlights: { label: string; value: string; detail: string }[];
  coreStrengths: string[];
  education: {
    degree: string;
    institution: string;
    location: string;
    period: string;
  };
  languages: { name: string; level: string }[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: 'server' | 'database' | 'layout' | 'shield' | 'monitor' | 'wrench';
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  image: string;
  overview: string;
  businessProblem: string;
  technologies: string[];
  features: string[];
  responsibilities: string[];
  company: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  note?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  /** Format: "YYYY-MM" — used to auto-calculate duration dynamically */
  startDate: string;
  /** Format: "YYYY-MM" — omit when current/ongoing */
  endDate?: string;
  period: string;
  current?: boolean;
  isInternship?: boolean;
  summary: string;
  highlights: string[];
  clientSalesHighlights?: string[];
  outreachColleges?: string[];
  relatedProjects?: string[];
  tech: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon:
    | 'code'
    | 'globe'
    | 'monitor'
    | 'database'
    | 'plug'
    | 'creditCard'
    | 'messageSquare'
    | 'presentation';
}

export interface EventPhoto {
  id: string;
  src: string;
  college: string;
  location: string;
  eventTitle: string;
  date?: string;
  caption: string;
  featured?: boolean;
}
