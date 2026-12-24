import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { type PageProps, pageMetadata, startPage } from "@/lib/page";

export const generateMetadata = pageMetadata("espace", "/espace-client");

type Item = { name: string; text: string };
type Visit = Item & { time: string };

export default async function EspaceClient(props: PageProps) {
  const t = await startPage(props);
  const p = (k: string) => `pages.espace.${k}`;
  return (
    <main id="contenu">
      <PageHero title={t(p("title"))} text={t(p("text"))} />

      {/* Une journée de visite, jusqu'à la notification du client */}
      <section className="bg-ink py-20 text-ivory lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h2 className="title">{t(p("visitTitle"))}</h2>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-sand">{t(p("visitText"))}</p>
            <ol className="mt-12">
              {(t.raw(p("visit")) as Visit[]).map((v) => (
                <li key={v.time} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-stone py-5 sm:grid-cols-[7rem_1fr]">
                  <span className="font-display text-xl tabular-nums text-gold">{v.time}</span>
                  <div>
                    <h3 className="text-xl font-semibold">{v.name}</h3>
                    <p className="mt-1 leading-relaxed text-sand">{v.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:self-end">
            <div role="img" aria-label={t(p("notif.text"))} className="rounded-2xl bg-ivory/95 p-5 text-ink shadow-2xl">
              <div className="flex items-center gap-3 text-sm">
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-gold font-display font-semibold text-ink">M</span>
                <span className="font-semibold">{t(p("notif.app"))}</span>
                <span className="ml-auto text-stone">{t(p("notif.when"))}</span>
              </div>
              <p className="mt-3 leading-relaxed">{t(p("notif.text"))}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="title">{t(p("howTitle"))}</h2>
        <ol className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {(t.raw(p("how")) as string[]).map((s, i) => (
            <li key={s} className="border-t-2 border-ink py-5">
              <span className="font-display text-5xl font-medium text-gold">{i + 1}</span>
              <p className="mt-3 text-lg leading-relaxed">{s}</p>
            </li>
          ))}
        </ol>

        <h2 className="title mt-20 lg:mt-28">{t(p("sectionsTitle"))}</h2>
        <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {(t.raw(p("sections")) as Item[]).map((it) => (
            <li key={it.name} className="border-t-2 border-ink py-5">
              <h3 className="text-2xl tracking-tight">{it.name}</h3>
              <p className="mt-2 leading-relaxed text-stone">{it.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 bg-sand p-8 lg:mt-28 lg:p-12">
          <h2 className="text-3xl tracking-tight lg:text-4xl">{t(p("dataTitle"))}</h2>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">{t(p("dataText"))}</p>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
