import landingPageImg from '../assets/atividade-landingpage.webp';
import profileCardImg from '../assets/Cartao_de_Perfil_Responsivo.webp';
import htmlCssIcon from '../assets/HTMLCSSIcon.png';
import jsTsIcon from '../assets/JsTsIcon.png';
import nodeIcon from '../assets/Node.js.png';
import postgresIcon from '../assets/PostgreSQL.png';
import estoqueImg from '../assets/projeto-estoque.webp';
import pythonIcon from '../assets/PythonIcon.png';
import reactIcon from '../assets/React.png';
import blogImg from '../assets/site-blog.webp';
import googleCloneImg from '../assets/site-clonedesite.webp';
import photographyImg from '../assets/site-fotografia.webp';
import type { TechPageData } from '../types';
import { demoRepo, demoUrl } from './projects';

export interface StudyingTechnology {
  slug: string;
  name: string;
  icon: string;
}

export const techPages: TechPageData[] = [
  {
    slug: 'html-css',
    name: 'HTML + CSS',
    icon: htmlCssIcon,
    intro: 'tech.html.intro',
    skills: [
      'tech.html.skill.semantic',
      'tech.html.skill.flex',
      'tech.html.skill.media',
      'tech.html.skill.responsive',
    ],
    status: 'completed',
    projects: [
      {
        key: 'profileCard',
        title: 'project.profileCard.title',
        summary: 'tech.html.project.summary',
        highlights: [
          'tech.html.highlight.flex',
          'tech.html.highlight.media',
          'tech.html.highlight.semantic',
        ],
        tags: ['tag.flex', 'tag.responsive', 'tag.semantic'],
        status: 'completed',
        image: profileCardImg,
        repoUrl: 'https://github.com/YuriCardosoSMD/Cartao_de_Perfil_Responsivo_Treino-HTML_CSS',
      },
      {
        key: 'landingpage',
        title: 'project.landingpage.title',
        summary: 'project.landingpage.description',
        highlights: [
          'project.landingpage.highlight.1',
          'project.landingpage.highlight.2',
          'project.landingpage.highlight.3',
        ],
        tags: ['tag.scss', 'tag.animations', 'tag.responsive'],
        status: 'completed',
        image: landingPageImg,
        liveUrl: demoUrl('atividade-landingpage'),
        repoUrl: demoRepo('atividade-landingpage'),
      },
      {
        key: 'googleClone',
        title: 'project.googleClone.title',
        summary: 'project.googleClone.description',
        highlights: [
          'project.googleClone.highlight.1',
          'project.googleClone.highlight.2',
          'project.googleClone.highlight.3',
        ],
        tags: ['tag.dom', 'tag.events', 'tag.responsive'],
        status: 'completed',
        image: googleCloneImg,
        liveUrl: demoUrl('site-clonedesite'),
        repoUrl: demoRepo('site-clonedesite'),
      },
      {
        key: 'photography',
        title: 'project.photography.title',
        summary: 'project.photography.description',
        highlights: [
          'project.photography.highlight.1',
          'project.photography.highlight.2',
          'project.photography.highlight.3',
        ],
        tags: ['tag.html', 'tag.css', 'tag.responsive'],
        status: 'completed',
        image: photographyImg,
        liveUrl: demoUrl('site-fotografia'),
        repoUrl: demoRepo('site-fotografia'),
      },
      {
        key: 'blog',
        title: 'project.blog.title',
        summary: 'project.blog.description',
        highlights: [
          'project.blog.highlight.1',
          'project.blog.highlight.2',
          'project.blog.highlight.3',
        ],
        tags: ['tag.html', 'tag.css', 'tag.darkMode'],
        status: 'completed',
        image: blogImg,
        liveUrl: demoUrl('site-blog'),
        repoUrl: demoRepo('site-blog'),
      },
    ],
  },
  {
    slug: 'javascript',
    name: 'JavaScript',
    icon: jsTsIcon,
    intro: 'tech.js.intro',
    skills: [
      'tech.ts.skill.dom',
      'tech.ts.skill.events',
      'tech.ts.skill.api',
      'tech.ts.skill.storage',
    ],
    status: 'completed',
    projects: [
      {
        key: 'stock',
        title: 'project.stock.title',
        summary: 'project.stock.description',
        highlights: [
          'project.stock.highlight.1',
          'project.stock.highlight.2',
          'project.stock.highlight.3',
        ],
        tags: ['tag.js', 'tag.firebase', 'tag.qrcode'],
        status: 'completed',
        image: estoqueImg,
        repoUrl: 'https://github.com/Equipe-Simplificando/sistema-de-estoque',
      },
      {
        key: 'currency',
        title: 'project.currency.title',
        summary: 'project.currency.description',
        highlights: [
          'project.currency.highlight.1',
          'project.currency.highlight.2',
          'project.currency.highlight.3',
        ],
        tags: ['tag.dom', 'tag.api', 'tag.async'],
        status: 'completed',
        // TODO(yuri): adicionar imagem conversor-de-moedas.png em src/assets/ e importar aqui
        liveUrl: demoUrl('conversor-de-moedas'),
        repoUrl: demoRepo('conversor-de-moedas'),
      },
      {
        key: 'weather',
        title: 'project.weather.title',
        summary: 'project.weather.description',
        highlights: [
          'project.weather.highlight.1',
          'project.weather.highlight.2',
          'project.weather.highlight.3',
        ],
        tags: ['tag.api', 'tag.async', 'tag.dom'],
        status: 'completed',
        // TODO(yuri): adicionar imagem site-climetempoapi.png em src/assets/ e importar aqui
        liveUrl: demoUrl('site-climetempoapi'),
        repoUrl: demoRepo('site-climetempoapi'),
      },
      {
        key: 'dashboard',
        title: 'project.dashboard.title',
        summary: 'project.dashboard.description',
        highlights: [
          'project.dashboard.highlight.1',
          'project.dashboard.highlight.2',
          'project.dashboard.highlight.3',
        ],
        tags: ['tag.dom', 'tag.responsive', 'tag.js'],
        status: 'completed',
        // TODO(yuri): adicionar imagem site-dashboard.png em src/assets/ e importar aqui
        liveUrl: demoUrl('site-dashboard'),
        repoUrl: demoRepo('site-dashboard'),
      },
    ],
  },
  {
    slug: 'react',
    name: 'React',
    icon: reactIcon,
    intro: 'tech.react.intro',
    skills: [
      'tech.react.skill.components',
      'tech.react.skill.hooks',
      'tech.react.skill.typescript',
      'tech.react.skill.tailwind',
    ],
    status: 'completed',
    projects: [
      {
        key: 'portfolio',
        title: 'project.portfolio.title',
        summary: 'project.portfolio.description',
        highlights: [
          'project.portfolio.highlight.1',
          'project.portfolio.highlight.2',
          'project.portfolio.highlight.3',
        ],
        tags: ['tag.react', 'tag.typescript', 'tag.tailwind'],
        status: 'completed',
        // TODO(yuri): adicionar captura de tela do portfólio em src/assets/ e importar aqui
        liveUrl: 'https://yuricardososmd.github.io',
        repoUrl: 'https://github.com/YuriCardosoSMD/YuriCardosoSMD.github.io',
      },
    ],
  },
];

export const studyingTechnologies: StudyingTechnology[] = [
  { slug: 'nodejs', name: 'Node.js', icon: nodeIcon },
  { slug: 'python', name: 'Python', icon: pythonIcon },
  { slug: 'sql-postgresql', name: 'SQL / PostgreSQL', icon: postgresIcon },
];
