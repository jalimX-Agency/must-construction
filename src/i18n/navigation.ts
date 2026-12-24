import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Liens et chemin courant qui tiennent compte de la langue (préfixe ajouté seulement si besoin). */
export const { Link, usePathname } = createNavigation(routing);
