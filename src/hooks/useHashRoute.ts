import { useCallback, useEffect, useState } from 'react';
import { techPages } from '../data/techPages';
import type { Page } from '../types';

export const homeAnchors = ['home', 'resumo', 'projetos', 'linguagens'] as const;
export type HomeAnchor = (typeof homeAnchors)[number];

interface RouteState {
  page: Page;
  section?: HomeAnchor;
  slug?: string;
}

const LEGACY_TECH_SLUGS: Record<string, string> = {
  'typescript-javascript': 'javascript',
};

function isHomeAnchor(value: string): value is HomeAnchor {
  return (homeAnchors as readonly string[]).includes(value);
}

function isValidTechSlug(slug: string): boolean {
  return techPages.some((tech) => tech.slug === slug);
}

function normalizeTechSlug(slug: string): string {
  return LEGACY_TECH_SLUGS[slug] ?? slug;
}

function resolveHashRoute(): RouteState {
  const rawHash = window.location.hash.replace(/^#/, '');

  if (rawHash === 'sobre') {
    window.history.replaceState(null, '', '#/sobre');
    return { page: 'about' };
  }

  if (rawHash === 'projetos-html-css') {
    window.history.replaceState(null, '', '#/tecnologia/html-css');
    return { page: 'technology', slug: 'html-css' };
  }

  if (rawHash.startsWith('tecnologia/')) {
    const slug = normalizeTechSlug(rawHash.slice('tecnologia/'.length));
    if (isValidTechSlug(slug)) {
      window.history.replaceState(null, '', `#/tecnologia/${slug}`);
      return { page: 'technology', slug };
    }
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    return { page: 'home' };
  }

  if (rawHash === '/sobre') {
    return { page: 'about' };
  }

  if (rawHash.startsWith('/tecnologia/')) {
    const rawSlug = rawHash.slice('/tecnologia/'.length);
    const slug = normalizeTechSlug(rawSlug);
    if (isValidTechSlug(slug)) {
      if (slug !== rawSlug) {
        window.history.replaceState(null, '', `#/tecnologia/${slug}`);
      }
      return { page: 'technology', slug };
    }
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    return { page: 'home' };
  }

  if (rawHash.startsWith('/')) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    return { page: 'home' };
  }

  if (isHomeAnchor(rawHash)) {
    return { page: 'home', section: rawHash };
  }

  return { page: 'home' };
}

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteState>(() => resolveHashRoute());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(resolveHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.page !== 'home') {
      window.scrollTo({ top: 0 });
      return;
    }

    if (!route.section) {
      return;
    }

    const sectionId = route.section;
    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: getScrollBehavior() });
    });
  }, [route.page, route.section]);

  const goToSection = useCallback((id: HomeAnchor) => {
    if (window.location.hash === `#${id}`) {
      document.getElementById(id)?.scrollIntoView({ behavior: getScrollBehavior() });
      return;
    }
    window.location.hash = id;
  }, []);

  return {
    page: route.page,
    section: route.section,
    slug: route.slug,
    goToSection,
  };
}
