"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Props = { title: string; items: { name: string; text: string }[]; alts: string[] };

// Les trois formes du logo : jambage gauche du M, cercle du C, jambage droit.
const SHAPES = ["aspect-[4/5] rounded-tr-full", "aspect-square rounded-full", "aspect-[4/5] rounded-tl-full"];

/** Sur grand écran, le défilement vertical fait avancer la rue ; ailleurs, on la fait glisser au doigt. */
export function StageWalk({ title, items, alts }: Props) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current, row = track.current;
    if (!el || !row) return;
    const wide = window.matchMedia("(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!wide.matches) { row.style.transform = ""; return; }
      const run = row.scrollWidth - el.clientWidth;
      const t = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / run));
      row.style.transform = `translateX(${-t * run}px)`;
      row.style.setProperty("--walk", t.toFixed(4));
    };
    const layout = () => {
      el.dataset.walk = String(wide.matches);
      el.style.height = wide.matches ? `${row.scrollWidth - el.clientWidth + window.innerHeight}px` : "";
      update();
    };
    const ask = () => { frame ||= requestAnimationFrame(update); };
    layout();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", layout);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", layout);
    };
  }, []);

  return (
    <section id="etapes" ref={root} className="group relative [--h:46svh] [@media(max-height:780px)]:[--h:42svh]">
      <div className="py-20 group-data-[walk=true]:sticky group-data-[walk=true]:top-0 group-data-[walk=true]:flex group-data-[walk=true]:h-svh group-data-[walk=true]:flex-col group-data-[walk=true]:justify-center group-data-[walk=true]:overflow-hidden group-data-[walk=true]:py-6">
        <h2 className="wrap title group-data-[walk=true]:[@media(max-height:780px)]:max-w-none group-data-[walk=true]:[@media(max-height:780px)]:text-4xl">{title}</h2>
        <div tabIndex={0} role="group" aria-label={title} className="mt-10 snap-x snap-mandatory overflow-x-auto [scrollbar-width:thin] group-data-[walk=true]:mt-[4svh] group-data-[walk=true]:overflow-visible">
          <div ref={track} className="relative w-max">
            <ol className="flex gap-6 px-[clamp(1.25rem,4vw,4rem)] lg:gap-[5vw]">
              {items.map((item, i) => (
                <li key={item.name} className="w-[72vw] max-w-[22rem] snap-center lg:w-[max(17rem,calc(var(--h)*0.8))] lg:max-w-none">
                  <div className="flex h-[90vw] max-h-[27.5rem] items-end lg:h-[var(--h)] lg:max-h-none">
                    <Image src={`/images/etape-${i + 1}.webp`} alt={alts[i]} width={800} height={1000} sizes="(max-width: 1023px) 72vw, 26rem" className={`w-full lg:w-[calc(var(--h)*0.8)] border-[0.9rem] border-gold object-cover ${SHAPES[i % 3]}`} />
                  </div>
                  <div className="pt-9">
                    <h3 className="flex items-baseline gap-3 text-3xl tracking-tight"><span className="text-xl tabular-nums text-gold-deep">{i + 1}</span>{item.name}</h3>
                    <p className="mt-2 max-w-[34ch] text-lg leading-relaxed text-stone">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            {/* Le sol : il se remplit d'or à mesure que le chantier avance. */}
            <div aria-hidden="true" className="absolute inset-x-0 top-[min(90vw,27.5rem)] h-[0.9rem] bg-sand lg:top-[var(--h)]"><div className="h-full origin-left scale-x-(--walk,1) bg-gold" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
