export type ThemeMode = 'dark' | 'light' | 'midnight' | 'luxe';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tags: string[];
  image: string;
  github: string;
  demo?: string;
  role: string;
  impact: string[];
  challenges: string[];
  keyFeatures: string[];
  dates: string;
  category: 'React/Next.js' | 'Full Stack' | 'AI Integrated';
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  tools: string[];
  bulletPoints: string[];
  type: 'work' | 'education';
  badge?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend & DB' | 'Tools & CS' | 'Languages';
  level: number;
  icon: string; // Lucide icon name or SVG representation
  description: string;
  codeSnippet?: string;
  masteryTag: string;
  color: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  skillsLearned: string[];
  credentialUrl?: string;
}

export interface Achievement {
  id: string;
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
