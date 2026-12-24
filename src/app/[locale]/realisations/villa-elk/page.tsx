import Image from "next/image";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { MoreLink } from "@/components/sections/MoreLink";
import { type PageProps, pageMetadata, startPage } from "@/lib/page";

export const generateMetadata = pageMetadata("elk", "/realisations/villa-elk");

type Fact = { k: string; v: string };
type Item = { name: string; text: string };
type Group = { name: string; photos: { image: string; alt: string }[] };

export default async function VillaElk(props: PageProps) {
  const t = await startPage(props);
  const p = (k: string) => `pages.elk.${k}`;
  return (
    <main id="contenu">
      <PageHero title={t(p("title"))} text={t(p("text"))} crumbs={[{ href: "/realisations", label: t(p("crumb")) }]} />

      <div className="bg-gold">
        <div className="wrap">
          <Image src="/images/elk-facade.webp" alt={t("hero.alt")} width={1248} height={832} priority sizes="(max-width: 1023px) 92vw, 80rem" className="aspect-[16/9] w-full object-cover lg:aspect-[21/9]" />
        </div>
      </div>

      <section className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-24">
        <div>
          <dl>
            {(t.raw(p("facts")) as Fact[]).map((f) => (
              <div key={f.k} className="grid grid-cols-[7rem_1fr] gap-4 border-t-2 border-ink py-4">
                <dt className="font-semibold">{f.k}</dt>
                <dd className="leading-relaxed">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-gold-deep">{t(p("factsPending"))}</p>
        </div>
        <div>
          <h2 className="title max-w-[16ch]">{t(p("workTitle"))}</h2>
          <ol className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {(t.raw(p("work")) as Item[]).map((w, i) => (
              <li key={w.name} className="border-t-2 border-ink py-5">
                <span className="text-sm font-semibold text-gold-deep">0{i + 1}</span>
                <h3 className="mt-1 text-2xl tracking-tight">{w.name}</h3>
                <p className="mt-2 leading-relaxed text-stone">{w.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-sm text-gold-deep">{t(p("workStatus"))}</p>
        </div>
      </section>

      <section className="bg-sand py-16 lg:py-24">
        <div className="wrap">
          <h2 className="title">{t(p("galleryTitle"))}</h2>
          {(t.raw(p("groups")) as Group[]).map((g) => (
            <div key={g.name} className="mt-12 lg:mt-16">
              <h3 className="border-t-2 border-ink pt-4 text-2xl tracking-tight">{g.name}</h3>
              <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-6 lg:gap-4">
                {g.photos.map((ph, i) => {
                  // Grande photo + deux à côté, puis le reste partage la dernière ligne
                  const big = i === 0;
                  const rest = g.photos.length - 3;
                  const span = big ? "col-span-2 lg:col-span-4 lg:row-span-2" : i < 3 ? "lg:col-span-2" : rest === 1 ? "lg:col-span-6" : rest === 2 ? "lg:col-span-3" : "lg:col-span-2";
                  const lone = !big && i === g.photos.length - 1 && (g.photos.length - 1) % 2 === 1 ? "max-lg:col-span-2" : "";
                  return (
                    <li key={ph.image} className={`${span} ${lone}`}>
                      <Image src={`/images/${ph.image}.webp`} alt={ph.alt} width={1600} height={1067} sizes={big ? "(max-width: 1023px) 92vw, 60vw" : "(max-width: 1023px) 46vw, 30vw"} className={`aspect-[3/2] size-full object-cover ${i >= 3 && rest === 1 ? "lg:aspect-[21/9]" : ""}`} />
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink pt-6">
            <p className="font-display text-2xl">{t(p("next"))}</p>
            <MoreLink href="/realisations">{t(p("back"))}</MoreLink>
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
