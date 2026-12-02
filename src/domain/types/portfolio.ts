import type { LocalizedList, LocalizedText } from './i18n';

export type ProjectType =
  | 'personal'
  | 'collaborative'
  | 'third_party'
  | 'experimental';

export type ProjectStatus =
  | 'completed'
  | 'in_progress'
  | 'experimental'
  | 'research'
  | 'planned';

export type RepositoryVisibility = 'public' | 'private' | 'unavailable';

export type FeatureMaturity = 'implemented' | 'in_progress' | 'planned';

export interface ProjectFeatureItem {
  title: LocalizedText;
  description?: LocalizedText;
  maturity: FeatureMaturity;
}

export interface ProjectSection {
  id: string;
  title: LocalizedText;
  content: LocalizedText;
  items?: LocalizedList;
  order: number;
}

export interface ProjectVisual {
  type: 'image' | 'conceptual_diagram';
  src?: string;
  diagramKey?: string;
  caption: LocalizedText;
  isConceptual: boolean;
}

export interface Project {
  id: string;
  slug: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;

  categoryId: string;
  projectType: ProjectType;
  status: ProjectStatus;

  role: LocalizedText;
  ownership: LocalizedText;
  contribution: LocalizedList;

  technologies: string[];
  areas: string[];

  features?: ProjectFeatureItem[];

  repositoryUrl?: string;
  repositoryVisibility: RepositoryVisibility;

  demoUrl?: string;
  documentationUrl?: string;
  publicationUrl?: string;
  caseStudyUrl?: string;

  coverImage?: string;
  conceptualDiagramKey?: string;
  gallery?: ProjectVisual[];

  featured: boolean;
  featuredPriority?: number;
  visibility: 'visible' | 'hidden';

  startDate?: string;
  endDate?: string;

  sections: ProjectSection[];
}

export interface ProjectCategory {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  order: number;
}

export interface TechnicalArea {
  id: string;
  name: LocalizedText;
}

export interface SkillCategory {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  order: number;
}

export interface Skill {
  id: string;
  name: string;
  categoryId: string;
  description: LocalizedText;
  familiarity?: LocalizedText;
  evidence?: LocalizedList;
  relatedProjectIds?: string[];
}

export interface Experience {
  id: string;
  organization: LocalizedText;
  role: LocalizedText;
  type: 'research' | 'development' | 'third_party' | 'collaborative';
  period: LocalizedText;
  isCurrent?: boolean;
  description: LocalizedText;
  responsibilities: LocalizedList;
  technologies: string[];
  relatedProjectIds: string[];
  order: number;
}

export interface Education {
  id: string;
  institution: LocalizedText;
  degree: LocalizedText;
  field: LocalizedText;
  period: LocalizedText;
  status: 'in_progress' | 'completed' | 'paused';
  description: LocalizedText;
  highlights?: LocalizedList;
  order: number;
}

export interface ResearchLine {
  id: string;
  title: LocalizedText;
  area: LocalizedText;
  objective: LocalizedText;
  description: LocalizedText;
  methods: string[];
  status: ProjectStatus;
  relatedProjectIds: string[];
  order: number;
}

export interface Publication {
  id: string;
  title: LocalizedText;
  authors: string[];
  venue: LocalizedText;
  date: string;
  type: 'article' | 'conference' | 'workshop' | 'poster' | 'talk' | 'preprint';
  doiOrUrl?: string;
  summary: LocalizedText;
  relatedProjectIds?: string[];
}

export interface ContactLink {
  id: string;
  platform: 'github' | 'linkedin' | 'email' | 'resume' | 'lattes' | 'orcid' | 'website';
  label: LocalizedText;
  value?: string;
  url?: string;
  visible: boolean;
  pendingNote?: LocalizedText;
}

export interface SpokenLanguage {
  name: LocalizedText;
  level: LocalizedText;
}

export interface ProfileConfig {
  displayName: string;
  isNamePending?: boolean;
  avatarUrl?: string;
  roleTitle: LocalizedText;
  institution: LocalizedText;
  degree: LocalizedText;
  location?: LocalizedText;
  positioning: LocalizedText;
  aboutShort: LocalizedText;
  aboutExtended: LocalizedList;
  mindset: LocalizedText;
  goals: LocalizedList;
  interests: LocalizedList;
  spokenLanguages: SpokenLanguage[];
  contacts: ContactLink[];
}
