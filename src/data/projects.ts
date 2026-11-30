import { Code2, Database, Globe, Palette } from 'lucide-react';
import estoqueImg from '../assets/projeto-estoque.png';
import mandacaruImg from '../assets/projeto-mandacaru.png';
import siteEventoImg from '../assets/site-evento.png';
import siteJogoImg from '../assets/site-jogo.png';
import siteQuizImg from '../assets/site-quiz.png';
import type { ProjectItem } from '../types';
import { profile } from './profile';

export const demoUrl = (folder: string) => `/demos/${folder}/index.html`;
export const demoRepo = (folder: string) => `${profile.demosRepoBase}/${folder}`;

export const mainProjects: ProjectItem[] = [
  {
    key: 'stock',
    status: 'active',
    title: 'project.stock.title',
    description: 'project.stock.description',
    technologies: ['tag.js', 'tag.nodejs', 'tag.database'],
    icon: Database,
    image: estoqueImg,
    alt: 'alt.stock',
    repo: 'https://github.com/Equipe-Simplificando/sistema-de-estoque.git',
    featured: true,
  },
  {
    key: 'mandacaru',
    status: 'active',
    title: 'project.mandacaru.title',
    description: 'project.mandacaru.description',
    technologies: ['tag.html', 'tag.css', 'tag.js'],
    icon: Globe,
    image: mandacaruImg,
    alt: 'alt.mandacaru',
    repo: 'https://github.com/YuriCardosoSMD/DIGinterfacecompleta.git',
  },
  {
    key: 'memoryGame',
    status: 'active',
    title: 'project.memoryGame.title',
    description: 'project.memoryGame.description',
    technologies: ['tag.html', 'tag.css', 'tag.js'],
    icon: Code2,
    image: siteJogoImg,
    alt: 'project.memoryGame.alt',
    repo: demoRepo('site-jogo'),
    demoUrl: demoUrl('site-jogo'),
  },
  {
    key: 'quiz',
    status: 'active',
    title: 'project.quiz.title',
    description: 'project.quiz.description',
    technologies: ['tag.html', 'tag.css', 'tag.js'],
    icon: Palette,
    image: siteQuizImg,
    alt: 'project.quiz.alt',
    repo: demoRepo('site-quiz'),
    demoUrl: demoUrl('site-quiz'),
  },
  {
    key: 'event',
    status: 'active',
    title: 'project.event.title',
    description: 'project.event.description',
    technologies: ['tag.html', 'tag.css', 'tag.js'],
    icon: Globe,
    image: siteEventoImg,
    alt: 'project.event.alt',
    repo: demoRepo('site-evento'),
    demoUrl: demoUrl('site-evento'),
  },
];
