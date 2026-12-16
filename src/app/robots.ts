import type { MetadataRoute } from "next";
import { ROBOS_PERMITIDOS, SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Buscadores e assistentes de IA liberados por nome (VEI-RD-187b).
      { userAgent: [...ROBOS_PERMITIDOS], allow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
