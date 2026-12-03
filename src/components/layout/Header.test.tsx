import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LanguageProvider } from '../../i18n';
import { Header } from './Header';

describe('Header', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );
  });

  function renderHeader(dark = false, setDark = vi.fn(), onNavigateSection = vi.fn()) {
    return render(
      <LanguageProvider>
        <Header
          dark={dark}
          setDark={setDark}
          onNavigateSection={onNavigateSection}
          currentPage="home"
          currentSection="home"
        />
      </LanguageProvider>,
    );
  }

  it('renderiza skip link e links semânticos de navegação', () => {
    renderHeader();

    const skipLink = screen.getByRole('link', { name: 'Pular para o conteúdo principal' });
    expect(skipLink).toHaveAttribute('href', '#main-content');

    const projectsLink = screen.getByRole('link', { name: 'Projetos' });
    expect(projectsLink).toHaveAttribute('href', '#projetos');
  });

  it('abre e fecha o menu mobile via botão, tecla Escape e clique externo', () => {
    renderHeader();

    const menuButton = screen.getByRole('button', { name: 'Abrir menu' });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton).toHaveFocus();

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    fireEvent.pointerDown(document.body);
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('alterna tema e idioma com aria-pressed correto', () => {
    const setDark = vi.fn();
    renderHeader(false, setDark);

    fireEvent.click(screen.getByRole('button', { name: 'Ativar modo escuro' }));
    expect(setDark).toHaveBeenCalledWith(true);

    const ptButton = screen.getByRole('button', { name: 'Português (Brasil)' });
    const enButton = screen.getByRole('button', { name: 'English (US)' });

    expect(ptButton).toHaveAttribute('aria-pressed', 'true');
    expect(enButton).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(enButton);
    expect(enButton).toHaveAttribute('aria-pressed', 'true');
    expect(ptButton).toHaveAttribute('aria-pressed', 'false');
  });
});
