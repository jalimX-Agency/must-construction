import { defineRouting } from "next-intl/routing";

/** Français au lancement. Pour ouvrir une langue : ajouter son code ici et son fichier dans messages/. */
export const routing = defineRouting({
  locales: ["fr"],
  defaultLocale: "fr",
  localePrefix: "as-needed",
});

export const dirOf = (locale: string) => (locale === "ar" ? "rtl" : "ltr");
