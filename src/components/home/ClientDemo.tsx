import { useTranslations } from "next-intl";
import Image from "next/image";

const PHOTOS = ["fondations", "structure", "maconnerie"];

/** Aperçu de l'espace client avec des données d'exemple. */
export function ClientDemo() {
  const t = useTranslations("client.demo");
  const dates = t.raw("dates") as string[];
  const alts = t.raw("photoAlts") as string[];
  const rows = t.raw("rows") as { k: string; v: string }[];
  return (
    <div className="bg-ivory text-ink">
      <div className="flex items-center justify-between gap-4 border-b border-sand px-5 py-4 sm:px-8">
        <p className="font-display text-xl font-medium">{t("project")}</p>
        <p className="border border-stone px-2.5 py-1 text-sm text-stone">{t("tag")}</p>
      </div>
      <div className="px-5 py-7 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="text-stone">{t("progressLabel")}</p>
            <p className="font-display text-7xl font-medium leading-none tracking-tight sm:text-8xl">{t("progress")}</p>
          </div>
          <div className="text-stone sm:text-end">
            <p className="font-semibold text-ink">{t("stage")}</p>
            <p>{t("updated")}</p>
            <p>{t("next")}</p>
          </div>
        </div>
        <div className="mt-6 flex gap-1" aria-hidden="true">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <span key={n} className="relative h-3 flex-1 bg-sand"><span className={`absolute inset-y-0 start-0 bg-gold ${n < 5 ? "w-full" : n === 5 ? "w-1/2" : "w-0"}`} /></span>
          ))}
        </div>
        <p className="mt-9 font-display text-xl font-medium">{t("photos")}</p>
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
          {dates.map((d, i) => (
            <li key={d}>
              <Image src={`/images/chantier-${PHOTOS[i]}.webp`} alt={alts[i]} width={1080} height={720} sizes="(max-width: 1023px) 30vw, 15rem" className="aspect-[4/5] w-full object-cover sm:aspect-[4/3]" />
              <p className="mt-1.5 text-sm text-stone">{d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-9 font-display text-xl font-medium">{t("report")}</p>
        <dl className="mt-3">
          {rows.map((r) => (
            <div key={r.k} className="grid gap-x-6 border-t border-sand py-3 sm:grid-cols-[9rem_1fr]">
              <dt className="text-stone">{r.k}</dt>
              <dd>{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
