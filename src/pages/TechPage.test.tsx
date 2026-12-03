import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { techPages } from '../data/techPages';
import { LanguageProvider } from '../i18n';
import { TechPage } from './TechPage';

describe('TechPage', () => {
  const htmlCssData = techPages.find((tech) => tech.slug === 'html-css')!;

  it('filtra projetos por tag mantendo aria-pressed atualizado', () => {
    render(
      <LanguageProvider>
        <TechPage data={htmlCssData} onViewAllTechnologies={vi.fn()} />
      </LanguageProvider>,
    );

    const allButton = screen.getByRole('button', { name: 'Todos' });
    const scssButton = screen.getByRole('button', { name: 'SCSS' });

    expect(allButton).toHaveAttribute('aria-pressed', 'true');
    expect(scssButton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getAllByRole('article')).toHaveLength(htmlCssData.projects.length);

    fireEvent.click(scssButton);

    expect(scssButton).toHaveAttribute('aria-pressed', 'true');
    expect(allButton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getAllByRole('article')).toHaveLength(1);
  });

  it('exibe navegação acessível entre tecnologias e labels contextuais nos links', () => {
    render(
      <LanguageProvider>
        <TechPage data={htmlCssData} onViewAllTechnologies={vi.fn()} />
      </LanguageProvider>,
    );

    expect(screen.getByRole('navigation', { name: 'Navegação entre tecnologias' })).toBeVisible();
    expect(screen.getByRole('link', { name: /Próxima → \(JavaScript\)/ })).toHaveAttribute(
      'href',
      '#/tecnologia/javascript',
    );
    expect(
      screen.getByRole('link', { name: 'Landing page Pocket Script - Testar no navegador' }),
    ).toBeVisible();
  });
});
