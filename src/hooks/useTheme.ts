import { useCallback, useEffect, useState } from 'react';

function hasExplicitThemePreference(): boolean {
  try {
    const stored = localStorage.getItem('darkMode');
    return stored === 'ativado' || stored === 'desativado';
  } catch {
    return false;
  }
}

export function useTheme() {
  const [dark, setDarkState] = useState(() =>
    document.documentElement.classList.contains('dark'),
  );

  const setDark = useCallback((nextDark: boolean) => {
    setDarkState(nextDark);
    try {
      localStorage.setItem('darkMode', nextDark ? 'ativado' : 'desativado');
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', dark ? '#020617' : '#e9edf2');
  }, [dark]);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      if (!hasExplicitThemePreference()) {
        setDarkState(event.matches);
      }
    };

    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return { dark, setDark };
}
