import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { enUS } from './en-US';
import { LanguageProvider, useLanguage } from './index';
import { ptBR } from './pt-BR';

function TestConsumer() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <span data-testid="title">{t('hero.title')}</span>
      <button type="button" onClick={() => setLanguage('en-US')}>
        EN
      </button>
    </div>
  );
}

describe('i18n', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('mantém paridade exata de chaves não vazias entre pt-BR e en-US', () => {
    const ptKeys = Object.keys(ptBR).sort();
    const enKeys = Object.keys(enUS).sort();
    expect(enKeys).toEqual(ptKeys);

    for (const key of ptKeys) {
      expect(ptBR[key as keyof typeof ptBR].trim().length).toBeGreaterThan(0);
      expect(enUS[key as keyof typeof enUS].trim().length).toBeGreaterThan(0);
    }
  });

  it('alterna idioma e persiste no localStorage', () => {
    render(
      <LanguageProvider>
        <TestConsumer />
      </LanguageProvider>,
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('pt-BR');
    expect(screen.getByTestId('title')).toHaveTextContent('Olá, eu sou o Yuri Cardoso');

    fireEvent.click(screen.getByRole('button', { name: 'EN' }));

    expect(screen.getByTestId('lang')).toHaveTextContent('en-US');
    expect(screen.getByTestId('title')).toHaveTextContent("Hi, I'm Yuri Cardoso");
    expect(localStorage.getItem('language')).toBe('en-US');
  });
});
