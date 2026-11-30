// Destinos externos (WhatsApp comercial e o App WL). A fonte real agora é a
// tabela `site_settings` no Supabase (ver src/lib/cms.ts#getSiteLinks) —
// estas constantes são só o fallback usado quando o banco está indisponível
// (env vars ausentes, projeto pausado, erro de rede) e o valor inicial dos
// componentes antes do server fetch, para que testes possam renderizar cada
// componente isoladamente sem precisar mockar o Supabase.
export const DEFAULT_CONTACT_LINK = 'https://wa.me/5511944774353';
export const DEFAULT_APP_LINK = 'https://app.aurumooh.com.br';

// Links externos nunca devem substituir a landing page — sempre nova aba.
export const EXTERNAL_LINK_PROPS = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;

// VEI-SUP-64: enquanto o cadastro de locais e peças é revisado, os botões de
// anunciar levam ao formulário de cadastro do App (aprovação posterior) e não
// mais ao mapa, que é a página inicial do App.
export const SIGNUP_PATH = '/cadastre-se';

export function signupLink(appLink: string = DEFAULT_APP_LINK): string {
  try {
    return new URL(SIGNUP_PATH, appLink).toString();
  } catch {
    return new URL(SIGNUP_PATH, DEFAULT_APP_LINK).toString();
  }
}
