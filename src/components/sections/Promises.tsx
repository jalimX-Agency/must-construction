import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type Pledge = { name: string; text: string; href: string };

/** Les quatre engagements, chacun relié à la page qui l'explique. */
export function Promises() {
  const t = useTranslations("promises");
  return (
    <section aria-label={t("label")} className="wrap pt-14 lg:pt-20">
      <ol className="grid grid-cols-2 gap-x-5 sm:gap-x-10 lg:grid-cols-4">
        {(t.raw("items") as Pledge[]).map((p, i) => (
          <li key={p.name} className="border-t-2 border-ink py-4 lg:py-5">
            <Link href={p.href} className="group block">
              <span className="text-sm font-semibold text-gold-deep">0{i + 1}</span>
              <h2 className="mt-1.5 font-display text-xl font-medium leading-tight tracking-tight group-hover:underline group-hover:underline-offset-6 lg:mt-2 lg:text-2xl">{p.name}</h2>
              <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-stone lg:text-base">{p.text}</p>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
