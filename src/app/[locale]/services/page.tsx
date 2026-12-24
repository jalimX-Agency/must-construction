import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { type PageProps, pageMetadata, startPage } from "@/lib/page";

export const generateMetadata = pageMetadata("services", "/services");

type Item = { name: string; text: string };
type Chapter = { when: string; text: string; get: string };

export default async function Services(props: PageProps) {
  const t = await startPage(props);
  const p = (k: string) => `pages.services.${k}`;
  const names = (t.raw("services.items") as Item[]).map((it) => it.name);
  const ids = t.raw(p("ids")) as string[];
  const details = t.raw(p("details")) as string[][];
  const chapters = t.raw(p("chapters")) as Chapter[];
  return (
    <main id="contenu">
      <PageHero title={t(p("title"))} text={t(p("text"))} />

      {/* Les trois métiers en détail : un chapitre par service */}
      <nav aria-label={t(p("jump"))} className="sticky top-[calc(var(--header-h)-1.5rem)] z-30 border-b border-ink/15 bg-ivory/90 backdrop-blur">
        <ul className="wrap flex gap-6 overflow-x-auto py-3 font-medium">
          {names.map((n, i) => (
            <li key={n}><a href={`#${ids[i]}`} className="whitespace-nowrap hover:underline"><span className="text-gold-deep">0{i + 1}</span> {n}</a></li>
          ))}
        </ul>
      </nav>
      {chapters.map((c, i) => (
        <section key={ids[i]} id={ids[i]} className={`${i % 2 ? "bg-sand" : ""} py-20 lg:py-28`}>
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <div className="lg:sticky lg:top-40 lg:self-start">
              <span className="font-display text-7xl font-medium leading-none text-gold lg:text-8xl">0{i + 1}</span>
              <h2 className="title mt-4">{names[i]}</h2>
              <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-gold-deep">{t(p("whenLabel"))}</p>
              <p className="mt-1 max-w-[30ch] text-lg">{c.when}</p>
            </div>
            <div>
              <p className="font-display text-2xl leading-snug tracking-tight lg:text-3xl">{c.text}</p>
              <h3 className="mt-10 text-lg font-semibold">{t(p("includes"))}</h3>
              <ul className="mt-3">
                {details[i].map((d) => (
                  <li key={d} className="flex gap-4 border-t border-ink/25 py-3 text-lg"><span aria-hidden="true" className="text-gold-deep">—</span>{d}</li>
                ))}
              </ul>
              <p className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-l-4 border-gold bg-ivory/70 px-5 py-4 text-lg">
                <span className="text-sm font-semibold uppercase tracking-wider text-gold-deep">{t(p("getLabel"))}</span>{c.get}
              </p>
            </div>
          </div>
        </section>
      ))}

      <section className="wrap py-20 lg:py-28">
        <h2 className="title">{t(p("typesTitle"))}</h2>
        <ul className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {(t.raw(p("types")) as Item[]).map((it) => (
            <li key={it.name} className="border-t-2 border-ink py-5">
              <h3 className="text-3xl tracking-tight">{it.name}</h3>
              <p className="mt-2 leading-relaxed text-stone">{it.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-12 lg:mt-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="title">{t(p("profilesTitle"))}</h2>
          <ul>
            {(t.raw(p("profiles")) as Item[]).map((it) => (
              <li key={it.name} className="grid gap-2 border-t-2 border-ink py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <h3 className="text-2xl tracking-tight">{it.name}</h3>
                <p className="text-lg leading-relaxed text-stone">{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sand py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 className="title">{t(p("lotsTitle"))}</h2>
            <p className="mt-6 max-w-[40ch] text-lg leading-relaxed">{t(p("lotsText"))}</p>
          </div>
          <ul className="grid grid-cols-2 gap-x-8 self-end sm:grid-cols-3">
            {(t.raw(p("lots")) as string[]).map((l, i) => (
              <li key={l} className="flex items-baseline gap-3 border-t border-ink/40 py-3 text-lg">
                <span className="w-6 text-sm tabular-nums text-gold-deep">{String(i + 1).padStart(2, "0")}</span>{l}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
