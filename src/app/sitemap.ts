import type { MetadataRoute } from "next";

const pages = ["", "/realisations", "/realisations/villa-elk", "/services", "/methode", "/espace-client", "/a-propos", "/questions", "/devis", "/contact", "/mentions-legales"];

/** Plan du site pour les moteurs de recherche (français sans préfixe). */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
