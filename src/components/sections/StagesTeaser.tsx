import { useTranslations } from "next-intl";
import { MoreLink } from "./MoreLink";

type Item = { name: string; text: string };

/** Version courte des neuf étapes pour l'accueil : la frise complète est sur /methode. */
export function StagesTeaser() {
  const t = useTranslations();
  const items = t.raw("stages.items") as Item[];
  return (
    <section className="wrap py-20 lg:py-28">
      <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.4fr_1fr]">
        <h2 className="title max-w-[16ch]">{t("home.stagesTitle")}</h2>
        <div>
          <p className="max-w-[44ch] text-lg leading-relaxed">{t("home.stagesText")}</p>
          <MoreLink href="/methode" className="mt-3">{t("home.stagesCta")}</MoreLink>
        </div>
      </div>
      <ol className="mt-12 grid grid-cols-1 gap-x-8 sm:grid-cols-3 lg:mt-16">
        {items.map((s, i) => (
          <li key={s.name} className="flex items-baseline gap-4 border-t-2 border-ink py-4">
            <span className="w-6 shrink-0 font-display text-lg tabular-nums text-gold-deep">{i + 1}</span>
            <span className="font-display text-xl font-medium tracking-tight lg:text-2xl">{s.name}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
