import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WhatsAppButton } from './WhatsAppButton';

describe('WhatsAppButton', () => {
  it('abre o contact_link (wa.me) em nova aba', () => {
    render(<WhatsAppButton contactLink="https://wa.me/5511999999999" />);
    const link = screen.getByRole('link', { name: /whatsapp/i });
    expect(link).toHaveAttribute('href', 'https://wa.me/5511999999999');
    expect(link).toHaveAttribute('target', '_blank');
  });
});
