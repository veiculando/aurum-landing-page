// VEI-RD-187c: medição da landing. Um helper único dispara o evento no GA4
// (gtag), no Meta Pixel (fbq) e no Clarity, se cada um estiver carregado.
// Nenhum deles carrega sem aceite de cookies (ver Analytics.tsx).

export const ANALYTICS_IDS = {
  ga4: process.env.NEXT_PUBLIC_GA4_ID ?? '',
  clarity: process.env.NEXT_PUBLIC_CLARITY_ID ?? '',
  metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '',
};

export function analyticsConfigurado(ids = ANALYTICS_IDS): boolean {
  return Boolean(ids.ga4 || ids.clarity || ids.metaPixel);
}

export type EventoConversao = 'whatsapp_click' | 'cadastro_app_click';

type JanelaComMedicao = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  clarity?: (...args: unknown[]) => void;
};

// Eventos do Meta Pixel equivalentes: WhatsApp = Contact; cadastro = Lead.
const EVENTO_PIXEL: Record<EventoConversao, string> = {
  whatsapp_click: 'Contact',
  cadastro_app_click: 'Lead',
};

export function track(evento: EventoConversao, local: string): void {
  if (typeof window === 'undefined') return;
  const w = window as JanelaComMedicao;
  w.gtag?.('event', evento, { local });
  w.fbq?.('track', EVENTO_PIXEL[evento], { local });
  w.clarity?.('event', evento);
}

// Classifica o link clicado pelo destino, para não precisar instrumentar
// cada botão (Header, Footer, CTA, botão flutuante).
export function eventoDoLink(href: string | null): EventoConversao | null {
  if (!href) return null;
  let url: URL;
  try {
    url = new URL(href, 'https://aurumooh.com.br');
  } catch {
    return null;
  }
  if (url.hostname === 'wa.me' || url.hostname.endsWith('whatsapp.com')) return 'whatsapp_click';
  if (url.pathname.replace(/\/$/, '').endsWith('/cadastre-se')) return 'cadastro_app_click';
  return null;
}

export const CHAVE_CONSENTIMENTO = 'aurum-consentimento-cookies';
export type Consentimento = 'aceito' | 'recusado';

export function lerConsentimento(): Consentimento | null {
  try {
    const v = window.localStorage.getItem(CHAVE_CONSENTIMENTO);
    return v === 'aceito' || v === 'recusado' ? v : null;
  } catch {
    return null;
  }
}

export function gravarConsentimento(v: Consentimento): void {
  try {
    window.localStorage.setItem(CHAVE_CONSENTIMENTO, v);
  } catch {
    // navegação privada sem storage: vale só para esta visita
  }
}
