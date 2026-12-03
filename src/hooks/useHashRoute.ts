import { useCallback, useEffect, useRef, useState } from 'react';
import { techPages } from '../data/techPages';
import type { Page } from '../types';

export const homeAnchors = ['home', 'resumo', 'projetos', 'linguagens'] as const;
export type HomeAnchor = (typeof homeAnchors)[number];

export interface RouteState {
  page: Page;
  section?: HomeAnchor;
  slug?: string;
}

export interface ParsedRoute {
  route: RouteState;
  replaceUrl?: string;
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

export function parseHashRoute(hash: string, fallbackUrl = '/'): ParsedRoute {
  const rawHash = hash.replace(/^#/, '');

  if (rawHash === 'sobre') {
    return { route: { page: 'about' }, replaceUrl: '#/sobre' };
  }

  if (rawHash === 'projetos-html-css') {
    return {
      route: { page: 'technology', slug: 'html-css' },
      replaceUrl: '#/tecnologia/html-css',
    };
  }

  if (rawHash.startsWith('tecnologia/')) {
    const slug = normalizeTechSlug(rawHash.slice('tecnologia/'.length));
    if (isValidTechSlug(slug)) {
      return {
        route: { page: 'technology', slug },
        replaceUrl: `#/tecnologia/${slug}`,
      };
    }
    return { route: { page: 'home' }, replaceUrl: fallbackUrl };
  }

  if (rawHash === '/sobre') {
    return { route: { page: 'about' } };
  }

  if (rawHash.startsWith('/tecnologia/')) {
    const rawSlug = rawHash.slice('/tecnologia/'.length);
    const slug = normalizeTechSlug(rawSlug);
    if (isValidTechSlug(slug)) {
      return {
        route: { page: 'technology', slug },
        replaceUrl: slug !== rawSlug ? `#/tecnologia/${slug}` : undefined,
      };
    }
    return { route: { page: 'home' }, replaceUrl: fallbackUrl };
  }

  if (rawHash.startsWith('/')) {
    return { route: { page: 'home' }, replaceUrl: fallbackUrl };
  }

  if (isHomeAnchor(rawHash)) {
    return { route: { page: 'home', section: rawHash } };
  }

  return { route: { page: 'home' } };
}

function getCurrentFallbackUrl(): string {
  return window.location.pathname + window.location.search;
}

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

export function useHashRoute() {
  const [parsed, setParsed] = useState<ParsedRoute>(() =>
    parseHashRoute(window.location.hash, getCurrentFallbackUrl()),
  );
  const { route, replaceUrl } = parsed;
  const previousPageRef = useRef<Page>(route.page);

  useEffect(() => {
    if (replaceUrl) {
      window.history.replaceState(null, '', replaceUrl);
    }
  }, [replaceUrl]);

  useEffect(() => {
    const onHashChange = () => {
      setParsed(parseHashRoute(window.location.hash, getCurrentFallbackUrl()));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const previousPage = previousPageRef.current;
    previousPageRef.current = route.page;

    if (route.page !== 'home') {
      window.scrollTo({ top: 0 });
      return;
    }

    if (!route.section) {
      if (previousPage !== 'home') {
        window.scrollTo({ top: 0 });
      }
      return;
    }

    const sectionId = route.section;
    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: getScrollBehavior() });
    });
  }, [route.page, route.section, route.slug]);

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
