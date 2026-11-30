import { useEffect } from 'react';
import { profile } from '../data/profile';
import { useLanguage } from '../i18n';
import type { Page, TechPageData } from '../types';

export function useDocumentMeta(page: Page, techPage?: TechPageData) {
  const { language, t } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    const title = techPage
      ? `${techPage.name} | ${profile.name}`
      : page === 'about'
        ? `${t('about.title')} | Portfólio`
        : `${profile.name} | Portfólio`;
    const description = techPage
      ? `${t('tech.whatPracticed')} ${techPage.name}.`
      : page === 'about'
        ? t('about.profileText')
        : t('hero.description');

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', description);
  }, [language, page, techPage, t]);
}
