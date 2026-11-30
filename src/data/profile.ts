import { Github, Linkedin, Mail } from 'lucide-react';
import type { SocialLink } from '../types';

export const profile = {
  name: 'Yuri Cardoso',
  email: 'yu.cardoso10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yuri-da-silva-cardoso-515886215/',
  github: 'https://github.com/YuriCardosoSMD?tab=repositories',
  city: 'Fortaleza, CE',
  resumeUrl: '/curriculo-yuri-cardoso.pdf',
  demosRepoBase: 'https://github.com/YuriCardosoSMD/YuriCardosoSMD.github.io/tree/main/public/demos',
} as const;

export const socialLinks: SocialLink[] = [
  {
    id: 'linkedin',
    label: { text: 'LinkedIn' },
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    id: 'github',
    label: { text: 'GitHub' },
    href: profile.github,
    icon: Github,
  },
  {
    id: 'email',
    label: { key: 'social.email' },
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
];
