import { MessageCircle } from 'lucide-react';
import { DEFAULT_CONTACT_LINK, EXTERNAL_LINK_PROPS } from '@/lib/site-links';

type WhatsAppButtonProps = { contactLink?: string };

// VEI-SUP-64: atalho fixo para o WhatsApp comercial, visível em toda a página.
export function WhatsAppButton({ contactLink = DEFAULT_CONTACT_LINK }: WhatsAppButtonProps) {
  return (
    <a
      href={contactLink}
      {...EXTERNAL_LINK_PROPS}
      aria-label="Fale conosco pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_6px_24px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:scale-110"
    >
      <MessageCircle size={28} />
    </a>
  );
}
