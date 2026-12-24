import { useTranslations } from "next-intl";
import { Logo } from "@/components/Logo";
import { MoreLink } from "./MoreLink";

/** Le mot d'Amine (photo à fournir). */
export function Founder({ link = false }: { link?: boolean }) {
  const t = useTranslations();
  return (
    <section className="wrap grid items-center gap-10 py-20 lg:grid-cols-[1fr_1.9fr] lg:gap-20 lg:py-28">
      <div className="flex aspect-[4/5] max-w-sm flex-col items-center justify-center gap-6 bg-sand p-8 text-center max-lg:aspect-[5/4]">
        <Logo variant="mark" className="h-24 w-auto text-gold" />
        <p className="text-stone">{t("founder.photo")}</p>
      </div>
      <div>
        <h2 className="text-2xl">{t("founder.title")}</h2>
        <blockquote className="mt-5 max-w-[27ch] font-display text-[clamp(2rem,3.9vw,3.75rem)] font-medium leading-[1.1] tracking-tight">{t("founder.quote")}</blockquote>
        <p className="mt-6 text-gold-deep">{t("founder.status")}</p>
        {link && <MoreLink href="/a-propos" className="mt-2">{t("home.founderCta")}</MoreLink>}
      </div>
    </section>
  );
}
