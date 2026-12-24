import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { ClientDemo } from "@/components/home/ClientDemo";
import { Hero } from "@/components/home/Hero";
import { Header } from "@/components/home/Header";
import { Intro } from "@/components/home/Intro";
import { ProjectCheck } from "@/components/home/ProjectCheck";
import { Stages } from "@/components/home/Stages";
import { Logo } from "@/components/Logo";

type Item = { name: string; text: string };
type Service = Item & { image: string; alt: string };
type Answer = { q: string; a: string; p: string };
type Photo = { image: string; name: string; alt: string };

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const { check } = await getMessages();

  return (
    <>
      <Intro />
      <div className="-mb-px bg-gold pb-px">
        <Header />
      </div>

      <main id="contenu">
        <Hero alt={t("hero.alt")}>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.75fr_1fr]">
            <h1 className="hero-halo text-[clamp(2.6rem,5.3vw,5.75rem)] leading-none tracking-[-0.035em]">{t("hero.title")}</h1>
            <div className="hero-halo">
              <p className="max-w-[44ch] text-lg leading-relaxed">{t("hero.text")}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
                <a href="#devis" className="btn">{t("nav.quote")}</a>
                <a href="#etapes" className="py-3 font-semibold underline underline-offset-8">{t("hero.link")}</a>
              </div>
            </div>
          </div>
        </Hero>

        <section id="realisations" className="wrap pt-20 lg:pt-28">
          <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.4fr_1fr]">
            <h2 className="title max-w-[16ch]">{t("work.title")}</h2>
            <p className="max-w-[44ch] text-lg leading-relaxed">{t("work.text")}</p>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-3 lg:mt-16 lg:grid-cols-4 lg:gap-4">
            {(t.raw("work.photos") as Photo[]).map((p, i) => (
              <li key={p.image} className={`relative ${i === 0 ? "col-span-2 lg:row-span-2" : ""}`}>
                <Image src={`/images/${p.image}.webp`} alt={p.alt} width={i === 0 ? 1600 : 1080} height={i === 0 ? 1067 : 720} sizes={i === 0 ? "(max-width: 1023px) 92vw, 50vw" : "(max-width: 1023px) 46vw, 24vw"} className={`aspect-[3/2] size-full object-cover ${i === 0 ? "lg:aspect-auto" : ""}`} />
                <span className="absolute bottom-2 start-2 bg-ink px-2.5 py-1 text-sm text-ivory">{p.name}</span>
              </li>
            ))}
            <li className="col-span-2 flex flex-col justify-end bg-sand p-6">
              <p className="font-display text-2xl leading-snug">{t("work.next")}</p>
              <p className="mt-2 text-stone">{t("work.nextText")}</p>
            </li>
          </ul>
        </section>

        <section id="budget" className="wrap pt-20 lg:pt-28">
          <h2 className="title">{t("budget.title")}</h2>
          <div className="mt-12 grid gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-2 lg:gap-y-16">
            {(t.raw("budget.items") as Answer[]).map((item, i) => (
              <div key={item.q} className={`border-t-2 border-ink pt-6 ${i === 0 ? "gap-x-16 lg:col-span-2 lg:grid lg:grid-cols-2" : ""}`}>
                <h3 className={`leading-tight tracking-tight ${i === 0 ? "text-4xl lg:text-6xl" : "text-3xl lg:text-4xl"}`}>{item.q}</h3>
                <div className={i === 0 ? "mt-4 lg:mt-1" : "mt-4"}>
                  <p className="max-w-[50ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{item.a}</p>
                  <p className="mt-4 text-gold-deep"><strong className="font-semibold">{t("budget.pending")}</strong> {item.p}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="etapes" className="wrap pt-20 lg:pt-28">
          <h2 className="title max-w-[18ch]">{t("stages.title")}</h2>
          <Stages label={t("stages.figure")} items={t.raw("stages.items") as Item[]} />
        </section>

        <section id="services" className="bg-sand py-20 lg:py-28">
          <div className="wrap">
            <h2 className="title">{t("services.title")}</h2>
            <dl className="mt-12 lg:mt-16">
              {(t.raw("services.items") as Service[]).map((s) => (
                <div key={s.name} className="grid items-start gap-x-12 gap-y-4 border-t-2 border-ink py-8 lg:grid-cols-[1.1fr_1fr_20rem]">
                  <dt className="font-display text-4xl font-medium tracking-tight lg:text-[3.4rem] lg:leading-none">{s.name}</dt>
                  <dd className="max-w-[52ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{s.text}</dd>
                  <dd><Image src={`/images/${s.image}.webp`} alt={s.alt} width={1080} height={720} sizes="(max-width: 1023px) 92vw, 20rem" className="aspect-[3/2] w-full object-cover" /></dd>
                </div>
              ))}
            </dl>
            <div className="border-t-2 border-ink pt-8"><p className="max-w-[44ch] font-display text-2xl leading-snug lg:text-3xl">{t("services.types")}</p><p className="mt-4 text-stone">{t("services.note")}</p></div>
          </div>
        </section>

        <section id="espace-client" className="bg-ink py-20 text-ivory lg:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
            <div className="lg:sticky lg:top-16 lg:self-start">
              <h2 className="title">{t("client.title")}</h2>
              <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-sand">{t("client.text")}</p>
              <ul className="mt-8 text-lg">
                {(t.raw("client.points") as string[]).map((p) => <li key={p} className="border-t border-stone py-3.5">{p}</li>)}
              </ul>
            </div>
            <ClientDemo />
          </div>
        </section>

        <section className="wrap grid items-center gap-10 py-20 lg:grid-cols-[1fr_1.9fr] lg:gap-20 lg:py-28">
          <div className="flex aspect-[4/5] max-w-sm flex-col items-center justify-center gap-6 bg-sand p-8 text-center max-lg:aspect-[5/4]">
            <Logo variant="mark" className="h-24 w-auto text-gold" />
            <p className="text-stone">{t("founder.photo")}</p>
          </div>
          <div>
            <h2 className="text-2xl">{t("founder.title")}</h2>
            <blockquote className="mt-5 max-w-[27ch] font-display text-[clamp(2rem,3.9vw,3.75rem)] font-medium leading-[1.1] tracking-tight">{t("founder.quote")}</blockquote>
            <p className="mt-6 text-gold-deep">{t("founder.status")}</p>
          </div>
        </section>

        <section id="devis" className="bg-gold py-20 lg:py-28">
          <div className="wrap grid gap-12 lg:min-h-[34rem] lg:grid-cols-[1fr_1.25fr] lg:gap-20">
            <div>
              <h2 className="title">{t("check.title")}</h2>
              <p className="mt-6 max-w-[36ch] text-lg leading-relaxed">{t("check.text")}</p>
            </div>
            <NextIntlClientProvider messages={{ check }}><ProjectCheck /></NextIntlClientProvider>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-ivory pt-14 pb-28 lg:pb-14">
        <div className="wrap flex flex-wrap items-end justify-between gap-10">
          <Logo className="h-44 w-auto text-gold" />
          <div className="grid gap-1.5 text-stone sm:text-end">
            <p className="font-display text-xl font-medium text-ink">{t("footer.contact")}</p>
            <p>{t("footer.pending")}</p>
            <p>{t("footer.zone")}</p>
            <p>{t("footer.legal")}</p>
          </div>
        </div>
      </footer>

      {/* Le lien WhatsApp ouvrira wa.me dès que le numéro sera fourni. */}
      <nav aria-label={t("nav.quick")} className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-stone bg-ink text-ivory lg:hidden">
        <a href="#contact" className="flex min-h-13 items-center justify-center border-e border-stone font-semibold">{t("nav.whatsapp")}</a>
        <a href="#devis" className="flex min-h-13 items-center justify-center font-semibold">{t("nav.quote")}</a>
      </nav>
    </>
  );
}
