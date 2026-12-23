"use client";

import { useEffect, useRef, type ReactNode } from "react";
import logo from "../../../brand/logo-geometry.json";

// Repères du logo (unités du tracé) : cercle du C, puis point de zoom, sous la pointe du M.
const CIRCLE = { x: 517.7, y: 463, r: 121 };
const AIM = { x: 517.7, y: 541, clear: 38 };
const BOX = { x: 329, y: 192, w: 366 };
const PHOTO_START = 0.58;

/** Le logo tel quel, or sur ivoire. En défilant, on passe par le cercle du C pour entrer dans la photo. */
export function LogoZoom({ children, caption, alt }: { children: ReactNode; caption: ReactNode; alt: string }) {
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const group = useRef<SVGGElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = root.current, box = svg.current, g = group.current, img = photo.current;
    if (!el || !box || !g || !img) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const W = el.clientWidth, H = window.innerHeight;
      const outer = el.getBoundingClientRect();
      const t = calm.matches ? 0 : Math.min(1, Math.max(0, -outer.top / (outer.height - H)));
      const zoom = Math.min(1, t / 0.72);
      const stage = box.parentElement!.getBoundingClientRect(), r = box.getBoundingClientRect();
      const unit = r.width / BOX.w, left = r.left - stage.left, top = r.top - stage.top;

      const scale = Math.exp(zoom * zoom * (3 - 2 * zoom) * Math.log((Math.hypot(W, H) / 2 / (AIM.clear * unit)) * 1.05));
      const move = Math.min(1, zoom * 1.5), e = move * move * (3 - 2 * move);
      const px = AIM.x + e * ((W / 2 - left) / unit + BOX.x - AIM.x);
      const py = AIM.y + e * ((H / 2 - top) / unit + BOX.y - AIM.y);
      g.setAttribute("transform", `translate(${px} ${py}) scale(${scale}) translate(${-AIM.x} ${-AIM.y})`);
      box.style.visibility = zoom >= 1 ? "hidden" : "visible";

      // La photo grandit avec le logo jusqu'à remplir l'écran.
      const k = Math.min(1, PHOTO_START * scale), full = (k - PHOTO_START) / (1 - PHOTO_START);
      const cx = left + (px + (CIRCLE.x - AIM.x) * scale - BOX.x) * unit;
      const cy = top + (py + (CIRCLE.y - AIM.y) * scale - BOX.y) * unit;
      img.style.transform = `translate(${(1 - full) * (cx - (W * k) / 2)}px, ${(1 - full) * (cy - H * k * 0.47)}px) scale(${k})`;

      el.style.setProperty("--intro", Math.max(0, 1 - zoom * 4).toFixed(3));
      el.style.setProperty("--caption", Math.min(1, Math.max(0, (t - 0.68) / 0.12)).toFixed(3));
      el.dataset.inside = String(zoom > 0.25);
    };
    const ask = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  return (
    <section ref={root} data-inside="false" className="group relative h-[300svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-hidden bg-ivory">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={photo} src="/images/riad-2000.webp" srcSet="/images/riad-1200.webp 1200w, /images/riad-2000.webp 2000w" sizes="(max-width: 640px) 150vw, 100vw" alt={alt} fetchPriority="high" className="absolute inset-0 size-full origin-top-left object-cover" />
        <svg ref={svg} viewBox="329 192 366 421" aria-hidden="true" className="absolute bottom-[4.5svh] left-1/2 h-[43svh] -translate-x-1/2 overflow-visible max-lg:bottom-[calc(3.25rem+3svh)] lg:bottom-[9svh] lg:left-auto lg:right-[max(4vw,calc(50vw-40rem))] lg:h-[min(74svh,50vw)] lg:translate-x-0">
          <g ref={group}>
            <path fillRule="evenodd" fill="var(--color-ivory)" d={`M-9000-9000H9000V9000H-9000ZM${CIRCLE.x - CIRCLE.r} ${CIRCLE.y}a${CIRCLE.r} ${CIRCLE.r} 0 1 0 ${CIRCLE.r * 2} 0a${CIRCLE.r} ${CIRCLE.r} 0 1 0 ${-CIRCLE.r * 2} 0Z`} />
            <path fillRule="evenodd" fill="var(--color-gold)" d={logo.paths.mark} />
          </g>
        </svg>
        <div className="absolute inset-0 opacity-(--intro,1) group-data-[inside=true]:invisible">{children}</div>
        <div className="absolute bottom-0 start-0 bg-ivory opacity-(--caption,0) max-lg:inset-x-0 max-lg:pb-13">{caption}</div>
      </div>
    </section>
  );
}
