import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectImage } from './ProjectImage';

describe('ProjectImage', () => {
  it('renderiza imagem com lazy loading e recupera ao trocar src após falha', () => {
    const { rerender } = render(
      <ProjectImage src="/broken.png" alt="Tela de teste" className="h-48 w-full" />,
    );

    const img = screen.getByRole('img', { name: 'Tela de teste' });
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute('decoding', 'async');

    fireEvent.error(img);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText('Tela de teste')).toBeInTheDocument();

    rerender(<ProjectImage src="/valid.webp" alt="Tela de teste" className="h-48 w-full" />);
    const recoveredImg = screen.getByRole('img', { name: 'Tela de teste' });
    expect(recoveredImg).toHaveAttribute('src', '/valid.webp');
  });
});
