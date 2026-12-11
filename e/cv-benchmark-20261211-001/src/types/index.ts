/* ==========================================================================
   Tipos TypeScript para el CV
   ========================================================================== */

export interface Experience {
  period: string;
  role: string;
  organization: string;
  description: string[];
  type: 'work' | 'education';
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  skills: string[];
}

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  description?: string;
  tags?: string[];
  year?: string;
  role?: string;
  technologies?: string[];
  client?: string;
  hasDetail: boolean;
}

export type ProjectCategory =
  | 'turismo'
  | 'geoespacial'
  | 'gamificacion'
  | 'sistemas'
  | 'otros';

export interface ContactInfo {
  email: string;
  location: string;
  website: string;
}

export interface CVData {
  identity: {
    name: string;
    title: string;
    location: string;
    summary: string;
  };
  experience: Experience[];
  skills: SkillCategory[];
  projects: Project[];
  contact: ContactInfo;
}

export interface PortfolioFilterState {
  search: string;
  category: ProjectCategory | 'all';
}