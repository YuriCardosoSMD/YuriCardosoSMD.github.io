import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile';
import type { HomeAnchor } from '../../hooks/useHashRoute';
import { supportedLanguages, useLanguage } from '../../i18n';

interface HeaderProps {
  dark: boolean;
  setDark: (dark: boolean) => void;
  onNavigateSection: (section: HomeAnchor) => void;
}

const MAIN_NAV_ID = 'main-navigation';

export function Header({ dark, setDark, onNavigateSection }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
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

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navigate = (target: HomeAnchor) => {
    setMenuOpen(false);
    onNavigateSection(target);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-300/70 bg-page/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="cursor-pointer rounded-lg text-xl font-black tracking-tight text-slate-900 transition hover:text-slate-600 focus-visible:outline focus-visible:outline-2 dark:text-white dark:hover:text-slate-300"
        >
          {profile.name}
        </button>

        <nav
          id={MAIN_NAV_ID}
          aria-label={t('nav.main')}
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } absolute left-0 top-full w-full flex-col gap-2 border-b border-slate-300 bg-page p-6 md:static md:flex md:w-auto md:flex-row md:border-0 md:bg-transparent md:p-0 dark:border-slate-800 dark:bg-slate-950 md:dark:bg-transparent`}
        >
          {links.map(([target, label]) => (
            <button
              key={target}
              type="button"
              onClick={() => navigate(target)}
              className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={dark ? t('theme.light') : t('theme.dark')}
            onClick={() => setDark(!dark)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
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
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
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
                aria-label={option === 'pt-BR' ? t('language.pt') : t('language.en')}
                aria-pressed={language === option}
                onClick={() => setLanguage(option)}
                className={`rounded-md px-2 py-1 text-xs font-bold transition ${
                  language === option
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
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
