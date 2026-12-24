import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Logo } from "@/components/Logo";
import { type PageProps, pageMetadata, startPage } from "@/lib/page";

export const generateMetadata = pageMetadata("about", "/a-propos");

type Item = { name: string; text: string };

export default async function About(props: PageProps) {
  const t = await startPage(props);
  const p = (k: string) => `pages.about.${k}`;
  return (
    <main id="contenu">
      <PageHero title={t(p("title"))} text={t(p("text"))} />
      <section className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-28">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="title">{t(p("storyTitle"))}</h2>
          <div className="mt-8 grid aspect-[4/5] max-w-sm place-items-center bg-sand p-10 text-center text-stone">
            <div><Logo variant="mark" className="mx-auto h-16 w-auto text-gold" /><p className="mt-4 text-sm">{t(p("photo"))}</p></div>
          </div>
        </div>
        <div className="space-y-6 border-t-2 border-ink pt-8 text-xl leading-relaxed lg:text-2xl">
          {(t.raw(p("story")) as string[]).map((para) => <p key={para}>{para}</p>)}
          <p className="text-base text-gold-deep">{t(p("status"))}</p>
        </div>
      </section>
      <section className="bg-sand py-20 lg:py-28">
        <div className="wrap">
          <h2 className="title">{t(p("whyTitle"))}</h2>
          <ul className="mt-12 grid gap-x-10 lg:mt-16 lg:grid-cols-3">
            {(t.raw(p("why")) as Item[]).map((it, i) => (
              <li key={it.name} className="border-t-2 border-ink py-6">
                <span className="text-sm font-semibold text-gold-deep">0{i + 1}</span>
                <h3 className="mt-2 text-3xl tracking-tight">{it.name}</h3>
                <p className="mt-3 text-lg leading-relaxed text-stone">{it.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-gold-deep">{t(p("status"))}</p>
        </div>
      </section>
      <section className="wrap grid gap-6 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-28">
        <h2 className="title">{t(p("zonesTitle"))}</h2>
        <div className="border-t-2 border-ink pt-6">
          <p className="font-display text-2xl leading-snug lg:text-3xl">{t(p("zonesText"))}</p>
          <p className="mt-4 text-gold-deep">{t(p("zonesPending"))}</p>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
