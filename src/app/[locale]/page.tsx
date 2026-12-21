import { getTranslations, setRequestLocale } from "next-intl/server";
import { Logo } from "@/components/Logo";

// Page d'attente : remplacée par l'accueil après validation des maquettes
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("soon");
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-10 p-6">
      <h1>
        <Logo className="h-64 w-auto text-gold" />
      </h1>
      <p>{t("text")}</p>
    </main>
  );
}
