import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { profile } from '../../data/profile';
import type { HomeAnchor } from '../../hooks/useHashRoute';
import { supportedLanguages, useLanguage } from '../../i18n';
import type { Page } from '../../types';

interface HeaderProps {
  dark: boolean;
  setDark: (dark: boolean) => void;
  onNavigateSection: (section: HomeAnchor) => void;
  currentPage?: Page;
  currentSection?: HomeAnchor;
}

const MAIN_NAV_ID = 'main-navigation';

export function Header({
  dark,
  setDark,
  onNavigateSection,
  currentPage,
  currentSection,
}: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const links = [
    ['home', t('nav.home')],
    ['resumo', t('nav.about')],
    ['projetos', t('nav.projects')],
    ['linguagens', t('nav.technologies')],
  ] as const;

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return;
    }

    const desktopMedia = window.matchMedia('(min-width: 768px)');
    const onMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    desktopMedia.addEventListener('change', onMediaChange);
    return () => desktopMedia.removeEventListener('change', onMediaChange);
  }, []);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, target: HomeAnchor) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      setMenuOpen(false);
      return;
    }

    event.preventDefault();
    setMenuOpen(false);
    onNavigateSection(target);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-slate-300/70 bg-page/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white dark:focus:bg-white dark:focus:text-slate-900"
      >
        {t('skip.content')}
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, 'home')}
          className="cursor-pointer rounded-lg text-xl font-black tracking-tight text-slate-900 transition hover:text-slate-600 dark:text-white dark:hover:text-slate-300"
        >
          {profile.name}
        </a>

        <nav
          id={MAIN_NAV_ID}
          aria-label={t('nav.main')}
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } absolute left-0 top-full w-full flex-col gap-2 border-b border-slate-300 bg-page p-6 md:static md:flex md:w-auto md:flex-row md:border-0 md:bg-transparent md:p-0 dark:border-slate-800 dark:bg-slate-950 md:dark:bg-transparent`}
        >
          {links.map(([target, label]) => {
            const isCurrent =
              currentPage === 'home' &&
              (currentSection === target || (!currentSection && target === 'home'));

            return (
              <a
                key={target}
                href={`#${target}`}
                aria-current={isCurrent ? 'location' : undefined}
                onClick={(event) => handleNavClick(event, target)}
                className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={dark ? t('theme.light') : t('theme.dark')}
            onClick={() => setDark(!dark)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls={MAIN_NAV_ID}
            aria-label={menuOpen ? t('menu.close') : t('menu.open')}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>

          <div
            role="group"
            aria-label={t('language.selector')}
            className="flex items-center rounded-lg border border-slate-300 p-1 dark:border-slate-700"
          >
            {supportedLanguages.map((option) => (
              <button
                key={option}
                type="button"
                aria-label={option === 'pt-BR' ? t('language.ptFull') : t('language.enFull')}
                aria-pressed={language === option}
                onClick={() => setLanguage(option)}
                className={`rounded-md px-2 py-1 text-xs font-bold transition ${
                  language === option
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {option === 'pt-BR' ? t('language.pt') : t('language.en')}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
