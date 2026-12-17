// Dados de SEO da landing (VEI-RD-187). Tudo aqui já aparece na página:
// cidades do mapa (Coverage), formatos (Formats), contato (Footer) e números
// do Hero. Não inventar dado novo: o que a Aurum não confirmou fica de fora
// (horário, coordenadas, redes sociais).

export const SITE_URL = "https://aurumooh.com.br";

export const CIDADES_ATENDIDAS = [
  "Mogi das Cruzes",
  "Suzano",
  "Poá",
  "Jacareí",
  "São José dos Campos",
  "Caçapava",
  "Taubaté",
  "São Sebastião",
  "Bertioga",
] as const;

export const FORMATOS = [
  "Outdoor",
  "Painéis Digitais (LED)",
  "Busdoor e Mídia Móvel",
  "Relógio de Rua",
  "Totem e Mobiliário Urbano",
  "Front Light",
] as const;

export const TITLE = "Outdoor e Mídia OOH no Vale do Paraíba e Litoral Norte | Aurum OOH";

export const DESCRIPTION =
  "Outdoor, painel de LED, front light e mídia Out of Home em Mogi das Cruzes, São José dos Campos, Taubaté, Jacareí e Litoral Norte de SP. Mais de 200 pontos e 31 anos de experiência.";

export const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "AdvertisingAgency",
  name: "Aurum OOH",
  description: DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/image-1.png`,
  image: `${SITE_URL}/opengraph-image`,
  telephone: "+55-11-94477-4353",
  email: "comercial@aurumooh.com.br",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Francelino Rodrigues, 178 - Vl São Sebastião",
    addressLocality: "Mogi das Cruzes",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  areaServed: CIDADES_ATENDIDAS.map((name) => ({
    "@type": "City",
    name,
    containedInPlace: { "@type": "State", name: "São Paulo" },
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Formatos de mídia OOH",
    itemListElement: FORMATOS.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
} as const;

// Robôs de busca e de IA liberados explicitamente (VEI-RD-187b).
export const ROBOS_PERMITIDOS = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
] as const;
