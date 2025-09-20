export interface Team {
  name: string;
  role: string;
  lead: boolean;
}

export interface Initiative {
  name: string;
  result: string;
}

export interface Module {
  summary: string;
  tags: string[];
}

export interface Modules {
  [key: string]: Module;
}

export interface Project {
  id: string;
  title: string;
  overview: string;
  launchDate?: string;
  tools: string[];
  metrics: {
    [key: string]: any;
  } | null;
  initiatives: Initiative[];
  guestFeedback: number[];
  modules: Modules;
  team: Team[];
  imageUrl?: string;
  documentLinks?: string[];
}

export interface Experience {
  id: string;
  property: string;
  propertyType: 'business' | 'heritage' | 'resort';
  isFlagship: boolean;
  role: string;
  location: string;
  duration: string;
  projects: Project[];
}

export interface MatchData {
  category: string;
  requirement: string;
  criticality: 'Must-Have' | 'Nice-to-Have';
  matchQuality: 'Strong' | 'Partial' | 'Missing';
}

export interface SAPProject {
  project: string;
  client: string;
  duration: number;
  role: string;
}

export interface TechnicalSkill {
  category: string;
  objectName: string;
  jdRequiredLevel: 'Expert' | 'Advanced' | 'Intermediate';
  resumeLevel: 'Expert' | 'Advanced' | 'Intermediate';
}

export interface AdditionalRequirement {
  requirement: string;
  matchQuality: 'Strong' | 'Missing';
  jdRequirement: string;
}