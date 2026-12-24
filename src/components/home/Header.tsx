import { useTranslations } from "next-intl";
import { Logo } from "@/components/Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const t = useTranslations("nav");
  const links = [["#realisations", t("work")], ["#budget", t("budget")], ["#etapes", t("stages")], ["#services", t("services")], ["#espace-client", t("client")]];
  return (
    <header className="wrap relative z-20 flex items-center justify-between gap-6 py-5">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:bg-ink focus:p-3 focus:text-ivory">{t("skip")}</a>
      <a href="#" aria-label={t("home")}><Logo variant="horizontal" className="h-11 w-auto lg:h-14" /></a>
      <nav aria-label={t("label")} className="hidden items-center gap-5 whitespace-nowrap font-medium lg:flex xl:gap-9">
        {links.map(([href, text]) => <a key={href} href={href} className="py-3 underline-offset-8 hover:underline">{text}</a>)}
        <a href="#devis" className="btn">{t("quote")}</a>
      </nav>
      <MobileMenu label={t("menu")}>
        <nav aria-label={t("label")} className="absolute inset-x-5 top-full grid bg-ink p-2 text-lg text-ivory">
          {[...links, ["#devis", t("quote")]].map(([href, text]) => <a key={href} href={href} className="px-4 py-3.5">{text}</a>)}
        </nav>
      </MobileMenu>
    </header>
  );
}
