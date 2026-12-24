import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { PageHero } from "@/components/site/PageHero";
import { QuoteForm } from "@/components/site/QuoteForm";
import { type PageProps, pageMetadata, startPage } from "@/lib/page";

export const generateMetadata = pageMetadata("devis", "/devis");

export default async function Devis(props: PageProps) {
  const t = await startPage(props);
  const { form } = await getMessages();
  return (
    <main id="contenu">
      <PageHero title={t("pages.devis.title")} text={t("pages.devis.text")} />
      <section className="wrap grid gap-14 py-16 lg:grid-cols-[1.6fr_1fr] lg:gap-20 lg:py-24">
        <NextIntlClientProvider messages={{ form }}><QuoteForm /></NextIntlClientProvider>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="bg-sand p-7 lg:p-9">
            <h2 className="text-2xl tracking-tight">{t("form.asideTitle")}</h2>
            <ol className="mt-4">
              {(t.raw("check.next") as string[]).map((step, i) => (
                <li key={step} className="grid grid-cols-[2rem_1fr] border-t border-ink/30 py-3.5 leading-relaxed">
                  <span className="font-display font-semibold text-gold-deep">{i + 1}</span>{step}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </section>
    </main>
  );
}
