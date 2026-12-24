/** Pages du menu principal (clé de traduction dans « nav »). */
export const mainLinks = [
  ["/realisations", "work"],
  ["/services", "services"],
  ["/methode", "methode"],
  ["/espace-client", "client"],
  ["/a-propos", "about"],
] as const;

/** Pages listées dans le pied de page. */
export const footerLinks = [
  ["/", "homeLink"],
  ...mainLinks,
  ["/questions", "questions"],
  ["/devis", "quote"],
  ["/contact", "contact"],
] as const;
