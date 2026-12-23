import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { ClientDemo } from "@/components/home/ClientDemo";
import { MobileMenu } from "@/components/home/MobileMenu";
import { ProjectCheck } from "@/components/home/ProjectCheck";
import { Logo } from "@/components/Logo";
import { LogoZoom } from "@/components/v2/LogoZoom";
import { StageWalk } from "@/components/v2/StageWalk";

type Item = { name: string; text: string };
type Answer = { q: string; a: string; p: string };

const gold = "inline-flex min-h-13 items-center justify-center bg-gold px-7 font-semibold text-ink transition-colors hover:bg-ink hover:text-ivory";

/** Deuxième piste : le logo sert de porte, de fenêtres et de sol. Or #b49057 sur ivoire #f6f5f1, comme le logo d'origine. */
export default async function HomeV2({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const { check } = await getMessages();
  const links = [["#etapes", t("nav.stages")], ["#services", t("nav.services")], ["#budget", t("nav.budget")], ["#espace-client", t("nav.client")]];

  return (
    <>
      <main id="contenu">
        <LogoZoom
          alt={t("v2.photoAlt")}
          caption={
            <div className="max-w-xl px-6 py-7 lg:px-12 lg:py-10">
              <p className="font-display text-3xl font-medium leading-tight tracking-tight lg:text-5xl">{t("v2.caption")}</p>
              <p className="mt-3 text-lg leading-relaxed">{t("v2.captionText")}</p>
              <p className="mt-3 text-sm text-stone">{t("hero.note")}</p>
            </div>
          }
        >
          <header className="wrap relative z-20 flex items-center justify-between gap-6 py-5">
            <a href="#etapes" className="sr-only focus:not-sr-only focus:absolute focus:bg-ink focus:p-3 focus:text-ivory">{t("nav.skip")}</a>
            <a href="#" aria-label={t("nav.home")}><Logo variant="horizontal" className="h-11 w-auto text-gold lg:h-14" /></a>
            <nav aria-label={t("nav.label")} className="hidden items-center gap-9 font-medium lg:flex">
              {links.map(([href, text]) => <a key={href} href={href} className="py-3 decoration-gold decoration-2 underline-offset-8 hover:underline">{text}</a>)}
            </nav>
            <MobileMenu label={t("nav.menu")}>
              <nav aria-label={t("nav.label")} className="absolute inset-x-5 top-full grid bg-gold p-2 text-lg">
                {links.map(([href, text]) => <a key={href} href={href} className="px-4 py-3.5">{text}</a>)}
              </nav>
            </MobileMenu>
          </header>
          <div className="wrap lg:flex lg:h-[calc(100svh-6rem)] lg:flex-col lg:justify-end lg:pb-[9svh]">
            <h1 className="pt-3 text-[clamp(2.4rem,min(5.6vw,10.5svh),6.25rem)] leading-[0.98] tracking-[-0.035em] lg:max-w-[11ch]">{t("v2.title")}</h1>
            <p className="mt-4 max-w-[40ch] text-lg leading-relaxed lg:mt-7 lg:max-w-[min(40ch,42vw)] lg:text-xl lg:leading-relaxed">{t("v2.text")}</p>
            <a href="#devis" className={`${gold} mt-7 self-start text-lg max-lg:hidden`}>{t("nav.quote")}</a>
          </div>
        </LogoZoom>

        <StageWalk title={t("stages.title")} items={t.raw("stages.items") as Item[]} alts={t.raw("v2.stageAlts") as string[]} />

        {/* Trois marches, comme un escalier vu de profil */}
        <section id="services" className="wrap py-20 lg:py-32">
          <h2 className="title max-w-[14ch]">{t("services.title")}</h2>
          <div className="mt-12 grid gap-y-12 lg:-mt-10 lg:grid-cols-3">
            {(t.raw("services.items") as Item[]).map((s, i) => (
              <div key={s.name} className={`border-t-[0.9rem] border-gold pt-6 lg:pe-10 ${["lg:mt-60 lg:border-e-0", "lg:mt-30 lg:border-s-[0.9rem] lg:ps-8", "lg:border-s-[0.9rem] lg:ps-8"][i]}`}>
                <h3 className="text-4xl tracking-tight lg:text-5xl">{s.name}</h3>
                <p className="mt-4 max-w-[38ch] text-lg leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-14 max-w-[44ch] font-display text-2xl leading-snug lg:mt-20 lg:text-3xl">{t("services.types")}</p>
        </section>

        <section id="budget" className="wrap grid gap-10 pb-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:pb-32">
          <h2 className="title">{t("budget.title")}</h2>
          <div className="border-b-2 border-gold">
            {(t.raw("budget.items") as Answer[]).map((item, i) => (
              <details key={item.q} name="budget" open={i === 0} className="group border-t-2 border-gold">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-2xl font-medium leading-tight tracking-tight lg:text-4xl [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden="true" className="relative size-6 shrink-0 before:absolute before:inset-x-0 before:top-[0.6rem] before:h-1 before:bg-gold after:absolute after:inset-y-0 after:left-[0.6rem] after:w-1 after:bg-gold group-open:after:hidden" />
                </summary>
                <p className="max-w-[54ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{item.a}</p>
                <p className="pb-8 pt-3 text-gold-deep"><strong className="font-semibold">{t("budget.pending")}</strong> {item.p}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="espace-client" className="wrap grid items-center gap-12 pb-20 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:pb-32">
          <div>
            <h2 className="title">{t("client.title")}</h2>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed">{t("client.text")}</p>
            <ul className="mt-8 text-lg">
              {(t.raw("client.points") as string[]).map((p) => <li key={p} className="border-t-2 border-gold py-3.5">{p}</li>)}
            </ul>
          </div>
          <div className="border-[0.9rem] border-gold"><ClientDemo /></div>
        </section>

        <section className="wrap grid items-center gap-10 pb-20 lg:grid-cols-[auto_1fr] lg:gap-20 lg:pb-32">
          <div className="flex size-64 items-center justify-center rounded-full border-[0.9rem] border-gold p-8 text-center text-stone lg:size-96">{t("founder.photo")}</div>
          <div>
            <h2 className="text-2xl">{t("founder.title")}</h2>
            <blockquote className="mt-5 max-w-[27ch] font-display text-[clamp(1.9rem,3.4vw,3.25rem)] font-medium leading-[1.12] tracking-tight">{t("founder.quote")}</blockquote>
            <p className="mt-6 text-gold-deep">{t("founder.status")}</p>
          </div>
        </section>

        <section id="devis" className="wrap">
          <div className="grid gap-12 border-t-[0.9rem] border-gold py-16 lg:min-h-[32rem] lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-24">
            <div>
              <h2 className="title">{t("check.title")}</h2>
              <p className="mt-6 max-w-[36ch] text-lg leading-relaxed">{t("check.text")}</p>
            </div>
            <NextIntlClientProvider messages={{ check }}><ProjectCheck /></NextIntlClientProvider>
          </div>
        </section>
      </main>

      <footer id="contact" className="wrap border-t border-sand pb-28 pt-16 text-center lg:pb-16 lg:pt-24">
        <Logo className="mx-auto h-72 w-auto text-gold lg:h-[26rem]" />
        <div className="mt-14 flex flex-wrap justify-center gap-x-12 gap-y-1.5 text-stone">
          <p>{t("footer.pending")}</p>
          <p>{t("footer.zone")}</p>
          <p>{t("footer.legal")}</p>
        </div>
      </footer>

      <nav aria-label={t("nav.quick")} className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 bg-gold font-semibold lg:hidden">
        <a href="#contact" className="flex min-h-13 items-center justify-center border-e border-ivory">{t("nav.whatsapp")}</a>
        <a href="#devis" className="flex min-h-13 items-center justify-center">{t("nav.quote")}</a>
      </nav>
    </>
  );
}
