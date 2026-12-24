import Image from "next/image";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Link } from "@/i18n/navigation";
import { type PageProps, pageMetadata, startPage } from "@/lib/page";

export const generateMetadata = pageMetadata("realisations", "/realisations");

export default async function Realisations(props: PageProps) {
  const t = await startPage(props);
  return (
    <main id="contenu">
      <PageHero title={t("pages.realisations.title")} text={t("pages.realisations.text")} />
      <section className="wrap py-16 lg:py-24">
        <ul className="grid gap-x-6 gap-y-10 lg:grid-cols-3">
          <li className="lg:col-span-2">
            <Link href="/realisations/villa-elk" className="group block">
              <div className="overflow-hidden">
                <Image src="/images/elk-piscine.webp" alt="" width={1600} height={1067} sizes="(max-width: 1023px) 92vw, 60vw" className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t-2 border-ink pt-4">
                <div>
                  <h2 className="text-4xl tracking-tight lg:text-5xl">{t("pages.realisations.elk.name")}</h2>
                  <p className="mt-2 text-stone">{t("pages.realisations.elk.place")} · {t("pages.realisations.elk.type")}</p>
                </div>
                <span className="inline-flex items-center gap-3 py-2 font-semibold underline-offset-8 group-hover:underline">{t("pages.realisations.elk.cta")} <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          </li>
          <li className="flex flex-col justify-end bg-sand p-8 lg:min-h-[28rem]">
            <h2 className="font-display text-3xl leading-tight">{t("pages.realisations.upcoming")}</h2>
            <p className="mt-3 max-w-[36ch] leading-relaxed text-stone">{t("pages.realisations.upcomingText")}</p>
          </li>
        </ul>
      </section>
      <CtaBand />
    </main>
  );
}
