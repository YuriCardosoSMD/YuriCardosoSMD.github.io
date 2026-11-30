import { useCallback, useEffect, useState } from 'react';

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
  }, [dark]);

  return { dark, setDark };
}
