import type { ReactNode } from "react";
import { HeroReveal } from "./HeroReveal";

const layer = "absolute inset-0 size-full";
const sizes = "(max-width: 1023px) 210vw, 100vw";
const set = (name: string) => ({ src: `/images/${name}-2000.webp`, srcSet: `/images/${name}-1200.webp 1200w, /images/${name}-2000.webp 2000w`, sizes, width: 2000, height: 844 });

/** Le dessin et la photo viennent de la même image : la photo monte du sol pendant le défilement. */
export function Hero({ alt, note, children }: { alt: string; note: string; children: ReactNode }) {
  return (
    <HeroReveal className="relative overflow-hidden bg-gold">
      <div className="wrap relative z-10 pt-6 lg:pt-10">{children}</div>
      <div data-figure className="relative -left-[8%] mt-2 aspect-[2000/844] w-[210%] sm:w-[150%] lg:left-0 lg:mt-6 lg:w-full">
        {/* Images déjà en WebP et aux bonnes tailles : pas d'optimiseur. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...set("villa-dessin")} alt={alt} fetchPriority="high" className={layer} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...set("villa")} alt="" className={`${layer} hero-photo`} />
        <span aria-hidden="true" className="hero-line absolute inset-x-0 h-0.5 bg-ink" />
      </div>
      <p className="absolute bottom-3 end-4 bg-ink px-2.5 py-1 text-sm text-ivory">{note}</p>
    </HeroReveal>
  );
}
