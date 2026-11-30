
export type ThemeId =
  | 'cosmic-violet'
  | 'nebula-blue'
  | 'cyber-galaxy'
  | 'aurora-light';

export type HijabStyle =
  | 'none'
  | 'chiffon-drape'
  | 'tech-structured'
  | 'silk-cyber';

export type MaskStyle =
  | 'none'
  | 'minimal-stealth'
  | 'cyber-respirator'
  | 'holo-visor';

export type AvatarOutfit =
  | 'ai-research-blazer'
  | 'cybersec-tactical'
  | 'quantum-lab-coat'
  | 'nebula-commander';

export type AvatarExpression =
  | 'confident'
  | 'friendly'
  | 'analytical'
  | 'determined';

export type AvatarPose =
  | 'three-quarter'
  | 'front-command'
  | 'holo-gesture'
  | 'architect-crossed';

export interface AvatarConfig {
  mode: 'parametric' | 'cloud-image';
  cloudImageUrl?: string;
  referencePhotoUrl?: string;
  skinTone: string;
  eyeColor: string;
  hairColor: string;
  hairStyle: 'long-wave' | 'sleek-bob' | 'high-ponytail';
  hijabStyle: HijabStyle;
  hijabColor: string;
  maskStyle: MaskStyle;
  outfit: AvatarOutfit;
  expression: AvatarExpression;
  pose: AvatarPose;
  glasses: boolean;
  auraSeed: number;
}

export type SkillCategory =
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Agentic AI'
  | 'Programming'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Mobile Development'
  | 'Databases'
  | 'Development Tools'
  | 'Creative Design';

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Artificial Intelligence',
  'Machine Learning',
  'Agentic AI',
  'Programming',
  'Frontend Development',
  'Backend Development',
  'Mobile Development',
  'Databases',
  'Development Tools',
  'Creative Design',
];

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  contextBadge: string;
  summary: string;
  ecosystem: string[];
}

export type ProjectCategory =
  | 'AI & Intelligent Systems'
  | 'Web Applications'
  | 'Mobile Applications'
  | 'Other Projects';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'AI & Intelligent Systems',
  'Web Applications',
  'Mobile Applications',
  'Other Projects',
];

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  image: string;
  description: string;
  problemStatement: string;
  proposedSolution: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveDemoUrl: string;
  year: string;
  status: 'Completed' | 'Deployed' | 'Open Source' | 'Research Prototype';
  isSamplePlaceholder?: boolean;
}

export type AchievementType =
  | 'Hackathon'
  | 'Award'
  | 'Certificate'
  | 'Internship';

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  type: AchievementType;
  location: string;
  description: string;
  highlights: string[];
  certificateId?: string;
}

export type EducationType =
  | 'University'
  | 'Workshop'
  | 'Milestone';

export interface EducationItem {
  id: string;
  institution: string;
  degreeOrTitle: string;
  period: string;
  type: EducationType;
  location: string;
  honors?: string;
  description: string;
  courseworkOrTopics: string[];
  certificateId?: string;
}

export interface CertificateAsset {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  domain: 'Achievement' | 'Education' | 'AI/ML';
  credentialCode?: string;
  fileDataUrl: string;
  mimeType: string;
}

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
  huggingface: string;
  scholar: string;
}

export interface PersonalProfile {
  name: string;
  role: string;
  headline: string;
  shortIntro: string;
  location: string;
  availability: string;
  aboutLead: string;
  aboutStory: string[];
  researchPillars: Array<{
    title: string;
    description: string;
  }>;
  profilePhotoUrl?: string;
  resumeFileName?: string;
  resumeDataUrl?: string;
}

export interface PortfolioData {
  profile: PersonalProfile;
  avatar: AvatarConfig;
  savedAvatars: Array<{
    id: string;
    label: string;
    createdAt: string;
    config: AvatarConfig;
    previewPng?: string;
  }>;
  skills: SkillItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  education: EducationItem[];
  certificates: CertificateAsset[];
  socials: SocialLinks;
  defaultTheme: ThemeId;
}
