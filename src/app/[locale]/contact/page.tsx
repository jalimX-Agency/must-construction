import { PageHero } from "@/components/site/PageHero";
import { Link } from "@/i18n/navigation";
import { type PageProps, pageMetadata, startPage } from "@/lib/page";

export const generateMetadata = pageMetadata("contact", "/contact");

type Item = { name: string; text: string };

export default async function Contact(props: PageProps) {
  const t = await startPage(props);
  const p = (k: string) => `pages.contact.${k}`;
  return (
    <main id="contenu">
      <PageHero title={t(p("title"))} text={t(p("text"))} />
      <section className="wrap py-16 lg:py-24">
        {/* Les liens wa.me, tel: et mailto: seront ajoutés dès que les coordonnées seront fournies. */}
        <ul className="grid gap-x-8 lg:grid-cols-3">
          {(t.raw(p("channels")) as Item[]).map((c) => (
            <li key={c.name} className="border-t-2 border-ink py-6">
              <h2 className="text-3xl tracking-tight lg:text-4xl">{c.name}</h2>
              <p className="mt-2 text-lg leading-relaxed text-stone">{c.text}</p>
              <p className="mt-5 inline-block bg-sand px-3 py-1.5 font-semibold text-gold-deep">{t(p("pending"))}</p>
            </li>
          ))}
        </ul>
        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-2 lg:gap-20">
          <div className="border-t-2 border-ink pt-6">
            <h2 className="text-3xl tracking-tight">{t(p("zoneTitle"))}</h2>
            <p className="mt-3 max-w-[44ch] text-lg leading-relaxed">{t(p("zoneText"))}</p>
          </div>
          <div className="bg-gold p-8 lg:p-10">
            <h2 className="text-3xl tracking-tight">{t(p("quoteTitle"))}</h2>
            <p className="mt-3 max-w-[44ch] text-lg leading-relaxed">{t(p("quoteText"))}</p>
            <Link href="/devis" className="btn mt-6">{t("nav.quote")}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
