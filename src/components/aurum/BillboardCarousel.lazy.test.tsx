import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { BillboardCarousel } from './BillboardCarousel';
import type { Banner } from '@/lib/cms';

const SLIDES: Banner[] = [1, 2, 3, 4].map(n => ({ id: String(n), image_url: `https://example.com/b${n}.jpg`, destino: null }));

const imagens = (c: HTMLElement) =>
  Array.from(c.querySelectorAll<HTMLElement>('a[aria-label="Ver oferta"] > div')).map(d => d.style.backgroundImage);

describe('VEI-RD-187d: carrossel baixa só o slide atual e o próximo', () => {
  it('no início carrega o 1º e o 2º banner', () => {
    const { container } = render(<BillboardCarousel slides={SLIDES} />);
    const bg = imagens(container);
    expect(bg[0]).toContain('b1.jpg');
    expect(bg[1]).toContain('b2.jpg');
    expect(bg[2]).toBe('');
    expect(bg[3]).toBe('');
  });

  it('ao avançar, mantém os já vistos e pré-carrega o seguinte', async () => {
    const { container } = render(<BillboardCarousel slides={SLIDES} />);
    await userEvent.setup().click(screen.getByLabelText('Próximo'));
    const bg = imagens(container);
    expect(bg[0]).toContain('b1.jpg');
    expect(bg[2]).toContain('b3.jpg');
    expect(bg[3]).toBe('');
  });
});
