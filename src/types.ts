export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullOverview: string;
  category: 'Web App' | 'UI/UX Design' | 'Full Stack' | 'Cyber UI' | 'SaaS Platform' | 'Interactive' | 'Featured';
  techStack: string[];
  features: string[];
  metrics: string[];
  year: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  accentColor: string;
  accentGradient: string;
  interactiveType?: 'valorant-board' | '2d-canvas' | 'audio-mesh' | 'state-machine' | 'ui-inspector' | 'code-preview' | 'canvas-engine' | 'media-platform' | 'workspace-app' | 'logistics-engine' | 'crypto-portal' | string;
  deliverables?: string[];
  client?: string;
  role?: string;
}

export interface StudioService {
  id: string;
  code: string;
  title: string;
  category: 'Web Development' | 'UI/UX Design' | 'Idea to Launch' | 'Performance' | 'Cloud & Systems';
  tagline: string;
  description: string;
  turnaround: string;
  priceStarting: string;
  priceUsd: string;
  popular?: boolean;
  icon: string;
  technologies: string[];
  deliverables: string[];
  benefits: string[];
  accentColor: string;
  accentGradient: string;
}

export interface IdeaToLaunchStep {
  phase: string;
  phaseCode: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  deliverables: string[];
  keyActivities: string[];
  tools: string[];
  accentColor: string;
  metrics: string;
}

export interface DesignShowcaseItem {
  id: string;
  title: string;
  category: string;
  description: string;
  designTokens: {
    label: string;
    value: string;
    previewColor?: string;
  }[];
  deliverables: string[];
  figmaUrl?: string;
  accentColor: string;
}

export interface WebDevHighlight {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  codeSnippet: string;
  techTags: string[];
  metrics: string;
  badge: string;
}

export interface HostingPlanItem {
  id: string;
  name: string;
  tier: string;
  ram: string;
  cpu: string;
  storage: string;
  bandwidth: string;
  ddosProtection: string;
  priceInr: string;
  priceUsd: string;
  popular?: boolean;
  features: string[];
  idealFor: string;
  accentColor: string;
}

export interface VideoProductionItem {
  id: string;
  title: string;
  category: 'Shorts & Reels' | 'YouTube Cinema' | 'Trailers' | 'Gaming FX';
  viewsGenerated: string;
  avgRetention: string;
  description: string;
  deliverables: string[];
  software: string[];
  thumbnailGradient: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  description: string;
  highlights: string[];
  technologies: string[];
  link?: string;
}

export interface SkillCategory {
  name: string;
  description: string;
  skills: {
    name: string;
    level: string;
    percentage: number;
    icon?: string;
    highlight?: boolean;
    tag?: string;
  }[];
}

export interface GuestbookEntry {
  id: string;
  name: string;
  role: string;
  message: string;
  avatarColor: string;
  timestamp: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  serviceType?: string;
  budget?: string;
}

export interface SamplePreviewItem {
  id: string;
  title: string;
  code: string;
  url: string;
  tagline: string;
  description: string;
  category: string;
  status: string;
  techStack: string[];
  highlights: string[];
  accentColor: string;
  accentGradient: string;
  metrics: { label: string; value: string }[];
  features: string[];
  aspects: { name: string; desc: string }[];
}

