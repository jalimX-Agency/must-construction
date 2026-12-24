import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type Crumb = { href: string; label: string };

/** En-tête des pages intérieures : même aplat or que l'accueil, fil d'Ariane, titre et chapeau. */
export function PageHero({ title, text, crumbs = [], children }: { title: string; text?: string; crumbs?: Crumb[]; children?: ReactNode }) {
  const t = useTranslations("nav");
  return (
    <section className="bg-gold pb-14 pt-[calc(var(--header-h)+2.5rem)] lg:pb-20 lg:pt-[calc(var(--header-h)+4rem)]">
      <div className="wrap">
        <nav aria-label={t("crumb")}>
          <ol className="flex flex-wrap gap-x-2 text-sm font-medium">
            {[{ href: "/", label: t("homeLink") }, ...crumbs].map((c) => (
              <li key={c.href} className="after:ms-2 after:content-['/']"><Link href={c.href} className="underline-offset-4 hover:underline">{c.label}</Link></li>
            ))}
            <li aria-current="page" className="text-ink/70">{title}</li>
          </ol>
        </nav>
        <div className="mt-8 grid items-end gap-x-16 gap-y-6 lg:mt-12 lg:grid-cols-[1.5fr_1fr]">
          <h1 className="text-[clamp(2.6rem,6vw,6rem)] leading-[0.98] tracking-[-0.035em]">{title}</h1>
          {text && <p className="max-w-[46ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{text}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
