import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import { CIDADES_ATENDIDAS, FORMATOS, LOCAL_BUSINESS_JSON_LD, TITLE } from "./seo";

describe("SEO da landing (VEI-RD-187)", () => {
  it("JSON-LD é JSON válido do tipo AdvertisingAgency", () => {
    const parsed = JSON.parse(JSON.stringify(LOCAL_BUSINESS_JSON_LD));
    expect(parsed["@context"]).toBe("https://schema.org");
    expect(parsed["@type"]).toBe("AdvertisingAgency");
  });

  it("JSON-LD lista as cidades do mapa e os formatos da página", () => {
    expect(LOCAL_BUSINESS_JSON_LD.areaServed.map((c) => c.name)).toEqual([...CIDADES_ATENDIDAS]);
    expect(LOCAL_BUSINESS_JSON_LD.hasOfferCatalog.itemListElement.map((o) => o.itemOffered.name)).toEqual([...FORMATOS]);
  });

  it("título cita outdoor e a região, e cabe no limite de busca", () => {
    expect(TITLE).toMatch(/outdoor/i);
    expect(TITLE).toMatch(/vale do paraíba/i);
    expect(TITLE.length).toBeLessThanOrEqual(70);
  });

  it("robots libera robôs de IA por nome e mantém o sitemap", () => {
    const r = robots();
    const regras = Array.isArray(r.rules) ? r.rules : [r.rules];
    const nomes = regras.flatMap((x) => (Array.isArray(x.userAgent) ? x.userAgent : [x.userAgent]));
    for (const bot of ["GPTBot", "PerplexityBot", "ClaudeBot", "Google-Extended", "Bingbot"]) expect(nomes).toContain(bot);
    expect(regras.every((x) => x.allow === "/" && !x.disallow)).toBe(true);
    expect(r.sitemap).toBe("https://aurumooh.com.br/sitemap.xml");
  });
});
