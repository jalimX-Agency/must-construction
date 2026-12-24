import { PageHero } from "@/components/site/PageHero";
import { type PageProps, pageMetadata, startPage } from "@/lib/page";

export const generateMetadata = pageMetadata("legal", "/mentions-legales");

type Item = { name: string; text: string };

export default async function Legal(props: PageProps) {
  const t = await startPage(props);
  return (
    <main id="contenu">
      <PageHero title={t("pages.legal.title")} />
      <section className="wrap max-w-4xl py-16 lg:py-24">
        <p className="border-s-4 border-gold ps-4 font-semibold text-gold-deep">{t("pages.legal.status")}</p>
        {(t.raw("pages.legal.sections") as Item[]).map((s) => (
          <div key={s.name} id={s.name === "Données collectées" ? "donnees" : undefined} className="mt-10 border-t-2 border-ink pt-5">
            <h2 className="text-2xl tracking-tight lg:text-3xl">{s.name}</h2>
            <p className="mt-3 max-w-[68ch] text-lg leading-relaxed">{s.text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
