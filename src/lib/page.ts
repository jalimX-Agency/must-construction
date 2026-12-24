import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

export type PageProps = { params: Promise<{ locale: string }> };

/** Titre, description et adresse canonique d'une page à partir de pages.<ns>.meta. */
export function pageMetadata(ns: string, path: string) {
  return async ({ params }: PageProps): Promise<Metadata> => {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: `pages.${ns}.meta` });
    return { title: t("title"), description: t("description"), alternates: { canonical: path }, openGraph: { title: t("title"), description: t("description"), url: path } };
  };
}

/** À appeler en tête de chaque page : fixe la langue pour le rendu statique. */
export async function startPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return getTranslations();
}
