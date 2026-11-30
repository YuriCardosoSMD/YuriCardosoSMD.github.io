import type { LucideIcon } from 'lucide-react';
import type { TranslationKey } from '../i18n';

export type Page = 'home' | 'about' | 'technology';

export type TranslatableText = { key: TranslationKey } | { text: string };

export interface SocialLink {
  id: string;
  label: TranslatableText;
  href: string;
  icon: LucideIcon;
}

export interface ProjectItem {
  key: string;
  status: 'active' | 'pending';
  title: TranslationKey;
  description?: TranslationKey;
  technologies?: TranslationKey[];
  icon: LucideIcon;
  image?: string;
  alt?: TranslationKey;
  repo?: string;
  demoUrl?: string;
  featured?: boolean;
}

export type CertificateGroup = 'database' | 'networks' | 'ai' | 'support';

export interface Certificate {
  key: string;
  group?: CertificateGroup;
  name: TranslationKey;
  provider: TranslatableText;
  url?: string;
}

export interface TechProject {
  key: string;
  title: TranslationKey;
  summary: TranslationKey;
  highlights: TranslationKey[];
  tags: TranslationKey[];
  status: 'completed' | 'in-progress';
  image?: string;
  imageMobile?: string;
  liveUrl?: string;
  repoUrl: string;
}

export interface TechPageData {
  slug: string;
  name: string;
  icon: string;
  intro?: TranslationKey;
  skills: TranslationKey[];
  projects: TechProject[];
  status: 'completed' | 'coming-soon';
  repoUrl?: string;
}

export type ExperienceKey = 'assistant' | 'helpdesk' | 'apprentice';

export interface Experience {
  key: ExperienceKey;
  company: string;
}

export type EducationKey = 'degree' | 'technical';

export interface Education {
  key: EducationKey;
  institution: string;
}
