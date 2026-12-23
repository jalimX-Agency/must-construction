"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Écrit --cut : part de la photo encore cachée, du haut vers le bas. */
export function HeroReveal({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    const figure = el?.querySelector<HTMLElement>("[data-figure]");
    if (!el || !figure) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (calm.matches) { el.style.setProperty("--cut", "0.45"); return; }
      const vh = window.innerHeight;
      const box = figure.getBoundingClientRect();
      const top = box.top + window.scrollY;
      const start = Math.min(top + box.height * 0.72, vh * 0.86);
      const end = Math.max(vh * 0.3, top + box.height - vh * 0.8);
      const t = Math.min(1, Math.max(0, window.scrollY / end));
      el.style.setProperty("--cut", Math.max(0, ((start - top) * (1 - t)) / box.height).toFixed(4));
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

  return <section ref={root} className={className}>{children}</section>;
}
