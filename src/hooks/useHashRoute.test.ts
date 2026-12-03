import { renderHook, act } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { parseHashRoute, useHashRoute } from './useHashRoute';

describe('parseHashRoute', () => {
  it('resolve hash vazio para home sem seção', () => {
    expect(parseHashRoute('')).toEqual({ route: { page: 'home' } });
  });

  it('resolve âncoras válidas da home', () => {
    expect(parseHashRoute('#projetos')).toEqual({
      route: { page: 'home', section: 'projetos' },
    });
    expect(parseHashRoute('#linguagens')).toEqual({
      route: { page: 'home', section: 'linguagens' },
    });
  });

  it('resolve #/sobre e normaliza rota legada #sobre', () => {
    expect(parseHashRoute('#/sobre')).toEqual({ route: { page: 'about' } });
    expect(parseHashRoute('#sobre')).toEqual({
      route: { page: 'about' },
      replaceUrl: '#/sobre',
    });
  });

  it('resolve rotas de tecnologia e normaliza slugs legados', () => {
    expect(parseHashRoute('#/tecnologia/html-css')).toEqual({
      route: { page: 'technology', slug: 'html-css' },
      replaceUrl: undefined,
    });
    expect(parseHashRoute('#projetos-html-css')).toEqual({
      route: { page: 'technology', slug: 'html-css' },
      replaceUrl: '#/tecnologia/html-css',
    });
    expect(parseHashRoute('#/tecnologia/typescript-javascript')).toEqual({
      route: { page: 'technology', slug: 'javascript' },
      replaceUrl: '#/tecnologia/javascript',
    });
  });

  it('redireciona slug inválido ou desconhecido para home', () => {
    expect(parseHashRoute('#/tecnologia/inexistente', '/index.html')).toEqual({
      route: { page: 'home' },
      replaceUrl: '/index.html',
    });
    expect(parseHashRoute('#/desconhecida', '/')).toEqual({
      route: { page: 'home' },
      replaceUrl: '/',
    });
  });
});

describe('useHashRoute', () => {
  beforeEach(() => {
    window.location.hash = '';
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
    vi.stubGlobal('scrollTo', vi.fn());
  });

  it('rola ao topo ao trocar de uma tecnologia para outra', () => {
    window.location.hash = '#/tecnologia/html-css';
    const { result } = renderHook(() => useHashRoute());

    expect(result.current.page).toBe('technology');
    expect(result.current.slug).toBe('html-css');

    vi.mocked(window.scrollTo).mockClear();

    act(() => {
      window.location.hash = '#/tecnologia/javascript';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(result.current.slug).toBe('javascript');
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0 });
  });
});
