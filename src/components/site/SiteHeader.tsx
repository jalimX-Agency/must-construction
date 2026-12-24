import { useTranslations } from "next-intl";
import { HeaderBar } from "./HeaderBar";
import { mainLinks } from "./links";

/** Prépare les libellés côté serveur pour l'en-tête (composant client). */
export function SiteHeader() {
  const t = useTranslations();
  const item = ([href, key]: readonly [string, string]) => ({ href, label: t(`nav.${key}`) });
  return (
    <HeaderBar
      links={mainLinks.map(item)}
      extra={[["/questions", "questions"] as const, ["/contact", "contact"] as const].map(item)}
      labels={{
        home: t("nav.home"),
        skip: t("nav.skip"),
        nav: t("nav.label"),
        menu: t("nav.menu"),
        close: t("nav.close"),
        quote: t("nav.quote"),
        contactLine: t("footer.pending"),
      }}
    />
  );
}
