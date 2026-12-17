import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Analytics } from './Analytics';
import { CHAVE_CONSENTIMENTO, eventoDoLink } from '@/lib/track';

const IDS = { ga4: 'G-TESTE', clarity: '', metaPixel: '' };

describe('VEI-RD-187c: medição com consentimento', () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => {
    delete (window as { gtag?: unknown }).gtag;
    document.body.innerHTML = '';
  });

  it('sem nenhum ID configurado não mostra aviso', () => {
    const { container } = render(<Analytics ids={{ ga4: '', clarity: '', metaPixel: '' }} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('com ID e sem decisão mostra o aviso de cookies', async () => {
    render(<Analytics ids={IDS} />);
    expect(await screen.findByRole('dialog', { name: 'Aviso de cookies' })).toBeInTheDocument();
  });

  it('recusar grava a decisão e esconde o aviso', async () => {
    const user = userEvent.setup();
    render(<Analytics ids={IDS} />);
    await user.click(await screen.findByText('Recusar'));
    expect(window.localStorage.getItem(CHAVE_CONSENTIMENTO)).toBe('recusado');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('com aceite, clique no WhatsApp dispara o evento no GA4', async () => {
    window.localStorage.setItem(CHAVE_CONSENTIMENTO, 'aceito');
    const gtag = vi.fn();
    (window as { gtag?: unknown }).gtag = gtag;
    render(
      <>
        <section id="contato"><a href="https://wa.me/5511944774353" onClick={e => e.preventDefault()}>Zap</a></section>
        <Analytics ids={IDS} />
      </>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.setup().click(screen.getByText('Zap'));
    expect(gtag).toHaveBeenCalledWith('event', 'whatsapp_click', { local: 'contato' });
  });

  it('sem aceite, o clique não dispara evento', async () => {
    window.localStorage.setItem(CHAVE_CONSENTIMENTO, 'recusado');
    const gtag = vi.fn();
    (window as { gtag?: unknown }).gtag = gtag;
    render(
      <>
        <a href="https://wa.me/5511944774353" onClick={e => e.preventDefault()}>Zap</a>
        <Analytics ids={IDS} />
      </>,
    );
    await userEvent.setup().click(screen.getByText('Zap'));
    expect(gtag).not.toHaveBeenCalled();
  });
});

describe('eventoDoLink classifica o destino', () => {
  it.each([
    ['https://wa.me/5511944774353', 'whatsapp_click'],
    ['https://api.whatsapp.com/send?phone=55', 'whatsapp_click'],
    ['https://app.aurumooh.com.br/cadastre-se', 'cadastro_app_click'],
    ['#sobre', null],
    ['https://app.aurumooh.com.br/', null],
    [null, null],
  ])('%s → %s', (href, esperado) => {
    expect(eventoDoLink(href)).toBe(esperado);
  });
});
