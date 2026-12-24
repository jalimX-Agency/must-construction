import { CtaBand } from "@/components/site/CtaBand";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { ClientBlock } from "@/components/sections/ClientBlock";
import { Founder } from "@/components/sections/Founder";
import { Promises } from "@/components/sections/Promises";
import { ServicesList } from "@/components/sections/ServicesList";
import { StagesTeaser } from "@/components/sections/StagesTeaser";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { Link } from "@/i18n/navigation";
import { type PageProps, startPage } from "@/lib/page";

export default async function Home(props: PageProps) {
  const t = await startPage(props);
  return (
    <>
      <Intro />
      <main id="contenu">
        <Hero alt={t("hero.alt")}>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.75fr_1fr]">
            <h1 className="hero-halo text-[clamp(2.6rem,5.3vw,5.75rem)] leading-none tracking-[-0.035em]">{t("hero.title")}</h1>
            <div className="hero-halo">
              <p className="max-w-[44ch] text-lg leading-relaxed">{t("hero.text")}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
                <Link href="/devis" className="btn">{t("nav.quote")}</Link>
                <Link href="/methode" className="py-3 font-semibold underline underline-offset-8">{t("hero.link")}</Link>
              </div>
            </div>
          </div>
        </Hero>
        <Promises />
        <WorkGallery />
        <StagesTeaser />
        <ServicesList />
        <ClientBlock link />
        <Founder link />
        <CtaBand />
      </main>
    </>
  );
}
