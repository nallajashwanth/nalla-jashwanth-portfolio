export type ProjectCategory = 'All' | 'Data Analytics' | 'AI & Data Science' | 'Web Development';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Data Analytics' | 'AI & Data Science' | 'Web Development';
  description: string;
  fullDescription: string;
  architecture: string[];
  techStack: string[];
  highlights: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  image: string;
  featured: boolean;
  metrics?: string;
}

export type SkillCategory = 'Data Analytics' | 'Data Science & AI' | 'Programming & Web';

export interface Skill {
  name: string;
  category: SkillCategory;
  level: number; // 0-100
  iconName: string;
  description?: string;
  featured?: boolean;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
  skillsCovered: string[];
  badgeColor: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  timeline: string;
  grade: string;
  location: string;
  coursework: string[];
  achievements: string[];
}
