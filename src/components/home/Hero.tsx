import type { ReactNode } from "react";
import { HeroReveal } from "./HeroReveal";

const layer = "absolute inset-0 size-full";
const sizes = "(max-width: 1023px) 170vw, 100vw";
const set = (name: string) => ({ src: `/images/${name}-2000.webp`, srcSet: `/images/${name}-1200.webp 1200w, /images/${name}-2000.webp 2000w`, sizes, width: 2000, height: 844 });

/** Le dessin et la photo viennent de la même image : la photo monte du sol pendant le défilement.
 *  Sur grand écran le texte descend vers le centre et passe devant le haut de l'image (halo or pour la lecture). */
export function Hero({ alt, children }: { alt: string; children: ReactNode }) {
  return (
    <HeroReveal className="relative overflow-hidden bg-gold">
      <div className="wrap relative z-10 pt-[calc(var(--header-h)+2.5rem)] sm:pt-[calc(var(--header-h)+3.5rem)] lg:pt-[calc(var(--header-h)+10vh)]">{children}</div>
      <div data-figure className="relative -left-[35%] mt-2 aspect-[2000/844] w-[170%] sm:-left-[25%] sm:w-[150%] lg:left-0 lg:-mt-[10vw] lg:w-full">
        {/* Images déjà en WebP et aux bonnes tailles : pas d'optimiseur. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...set("villa-elk-dessin")} alt={alt} fetchPriority="high" className={layer} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...set("villa-elk")} alt="" className={`${layer} hero-photo`} />
        <span aria-hidden="true" className="hero-line absolute inset-x-0 h-0.5 bg-ink" />
      </div>
    </HeroReveal>
  );
}
