import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { MoreLink } from "@/components/sections/MoreLink";
import { type PageProps, pageMetadata, startPage } from "@/lib/page";

export const generateMetadata = pageMetadata("questions", "/questions");

type QA = { q: string; a: string; p?: string };
type Group = { name: string; items: QA[] };

export default async function Questions(props: PageProps) {
  const t = await startPage(props);
  const groups = t.raw("pages.questions.groups") as Group[];
  // Données structurées FAQ pour les moteurs de recherche (réponses validées seulement)
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) => g.items.filter((i) => !i.p).map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } }))),
  };
  return (
    <main id="contenu">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <PageHero title={t("pages.questions.title")} text={t("pages.questions.text")} />
      <section className="wrap py-16 lg:py-24">
        {groups.map((g) => (
          <div key={g.name} className="grid gap-6 pb-14 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:pb-20">
            <h2 className="text-3xl tracking-tight lg:sticky lg:top-28 lg:self-start lg:text-4xl">{g.name}</h2>
            <div>
              {g.items.map((it) => (
                <details key={it.q} className="group border-t-2 border-ink">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-xl font-medium tracking-tight lg:text-2xl [&::-webkit-details-marker]:hidden">
                    {it.q}
                    <span aria-hidden="true" className="text-2xl text-gold-deep transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="pb-6">
                    <p className="max-w-[60ch] text-lg leading-relaxed">{it.a}</p>
                    {it.p && <p className="mt-3 text-gold-deep"><strong className="font-semibold">{t("budget.pending")}</strong> {it.p}</p>}
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink pt-6">
          <p className="font-display text-2xl">{t("pages.questions.more")}</p>
          <MoreLink href="/contact">{t("nav.contact")}</MoreLink>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
