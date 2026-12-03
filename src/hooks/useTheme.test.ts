import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useTheme } from './useTheme';

describe('useTheme', () => {
  let changeListener: ((event: MediaQueryListEvent) => void) | null = null;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    document.head.innerHTML = '<meta name="theme-color" content="#e9edf2" />';
    changeListener = null;

    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation(() => ({
        matches: false,
        addEventListener: (_: string, cb: (event: MediaQueryListEvent) => void) => {
          changeListener = cb;
        },
        removeEventListener: vi.fn(),
      })),
    );
  });

  it('alterna tema, persiste em localStorage e atualiza theme-color', () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.dark).toBe(false);

    act(() => {
      result.current.setDark(true);
    });

    expect(result.current.dark).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('darkMode')).toBe('ativado');
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
      '#020617',
    );
  });

  it('acompanha prefers-color-scheme quando não há preferência salva', () => {
    const { result } = renderHook(() => useTheme());
    expect(changeListener).not.toBeNull();

    act(() => {
      changeListener?.({ matches: true } as MediaQueryListEvent);
    });

    expect(result.current.dark).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('ignora mudança do sistema quando usuário salvou preferência explícita', () => {
    const { result } = renderHook(() => useTheme());

    act(() => {
      result.current.setDark(false);
    });

    act(() => {
      changeListener?.({ matches: true } as MediaQueryListEvent);
    });

    expect(result.current.dark).toBe(false);
  });
});
