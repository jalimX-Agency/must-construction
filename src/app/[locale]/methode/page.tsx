import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Stages } from "@/components/home/Stages";
import { type PageProps, pageMetadata, startPage } from "@/lib/page";

export const generateMetadata = pageMetadata("methode", "/methode");

type Item = { name: string; text: string };

export default async function Methode(props: PageProps) {
  const t = await startPage(props);
  const p = (k: string) => `pages.methode.${k}`;
  return (
    <main id="contenu">
      <PageHero title={t(p("title"))} text={t(p("text"))} />

      <section className="wrap py-20 lg:py-28">
        <h2 className="title max-w-[18ch]">{t(p("beforeTitle"))}</h2>
        <ol className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {(t.raw(p("before")) as Item[]).map((it, i) => (
            <li key={it.name} className="border-t-2 border-ink py-5">
              <span className="font-display text-5xl font-medium text-gold">{i + 1}</span>
              <h3 className="mt-3 text-2xl tracking-tight">{it.name}</h3>
              <p className="mt-2 leading-relaxed text-stone">{it.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 border-s-4 border-gold ps-4 text-lg font-semibold">{t(p("beforeNote"))}</p>
      </section>

      <section id="etapes" className="wrap scroll-mt-20">
        <h2 className="title max-w-[18ch]">{t("stages.title")}</h2>
        <Stages label={t("stages.figure")} items={t.raw("stages.items") as Item[]} />
      </section>

      <section className="bg-sand py-20 lg:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="title">{t(p("payTitle"))}</h2>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{t(p("payText"))}</p>
            <p className="mt-4 text-gold-deep">{t(p("payPending"))}</p>
          </div>
          <div>
            <h2 className="title">{t(p("permitsTitle"))}</h2>
            <ul className="mt-8">
              {(t.raw(p("permits")) as Item[]).map((it) => (
                <li key={it.name} className="border-t-2 border-ink py-4">
                  <h3 className="text-xl font-semibold">{it.name}</h3>
                  <p className="mt-1 leading-relaxed text-stone">{it.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-gold-deep">{t(p("permitsPending"))}</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
