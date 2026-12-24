import { useTranslations } from "next-intl";
import Image from "next/image";
import { MoreLink } from "./MoreLink";

type Service = { name: string; text: string; image: string; alt: string };

/** Les trois services. `detailed` : page Services (ancres + liste de ce qui est compris). */
export function ServicesList({ detailed = false }: { detailed?: boolean }) {
  const t = useTranslations();
  const ids = t.raw("pages.services.ids") as string[];
  const details = t.raw("pages.services.details") as string[][];
  const Title = detailed ? "h2" : "h3";
  return (
    <section className="bg-sand py-20 lg:py-28">
      <div className="wrap">
        {!detailed && <h2 className="title">{t("services.title")}</h2>}
        <div className={detailed ? "" : "mt-12 lg:mt-16"}>
          {(t.raw("services.items") as Service[]).map((s, i) => (
            <article key={s.name} id={detailed ? ids[i] : undefined} className="grid scroll-mt-24 items-start gap-x-12 gap-y-4 border-t-2 border-ink py-8 lg:grid-cols-[1.1fr_1fr_20rem]">
              <Title className="font-display text-4xl font-medium tracking-tight lg:text-[3.4rem] lg:leading-none">{s.name}</Title>
              <div>
                <p className="max-w-[52ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{s.text}</p>
                {detailed && (
                  <>
                    <h3 className="mt-6 text-lg font-semibold">{t("pages.services.includes")}</h3>
                    <ul className="mt-2">
                      {details[i].map((d) => <li key={d} className="flex gap-3 border-t border-ink/25 py-2.5 leading-relaxed"><span aria-hidden="true" className="text-gold-deep">—</span>{d}</li>)}
                    </ul>
                  </>
                )}
              </div>
              <Image src={`/images/${s.image}.webp`} alt={s.alt} width={1080} height={720} sizes="(max-width: 1023px) 92vw, 20rem" className="aspect-[3/2] w-full object-cover" />
            </article>
          ))}
        </div>
        <div className="border-t-2 border-ink pt-8">
          <p className="max-w-[44ch] font-display text-2xl leading-snug lg:text-3xl">{t("services.types")}</p>
          <p className="mt-4 text-stone">{t("services.note")}</p>
          {!detailed && <MoreLink href="/services" className="mt-4">{t("home.servicesCta")}</MoreLink>}
        </div>
      </div>
    </section>
  );
}
