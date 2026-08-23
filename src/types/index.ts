export type LanguageProficiency = "Native" | "Fluent";

export interface Language {
  name: string;
  proficiency: LanguageProficiency;
}

export type SkillCategoryId =
  | "networking-systems"
  | "infrastructure-deployment"
  | "it-service-management"
  | "programming"
  | "tools-platforms";

export interface Skill {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  skills: Skill[];
}

export interface ExperiencePeriod {
  start: string;
  end: string;
  display: string;
}

export interface Experience {
  id: string;
  role: string;
  client?: string;
  company: string;
  location: string;
  period: ExperiencePeriod;
  highlights: string[];
}

export interface Education {
  degree: string;
  school: string;
  graduationDate: string;
}

export interface AcademicProject {
  title: string;
  institution: string;
  summary: string;
  focusAreas: string[];
}

export interface Certificate {
  id: string;
  name: string;
  platform: string;
  issuedAt: string;
}

export type ProjectCategory = "Research" | "Infrastructure" | "Software";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription?: string;
  tools: string[];
  link?: string;
  image?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  whatsapp: string;
  viber: string;
}

export interface Profile {
  name: string;
  contact: ContactInfo;
  targetRoles: string[];
  summary: string;
  bio: string[];
  languages: Language[];
  skillCategories: SkillCategory[];
  experience: Experience[];
  education: Education[];
  academicProject: AcademicProject;
  certificates: Certificate[];
  projects: Project[];
}
