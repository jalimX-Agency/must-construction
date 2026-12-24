"use client";

import { useEffect, useRef } from "react";
import logo from "../../../brand/logo-geometry.json";

// Intro (≈ 2,6 s) : comme le hero (dessin puis construit). Des lignes de plan se tracent sur l'ivoire,
// le monogramme est dessiné à l'encre puis rempli d'or, le texte monte du trait de sol comme un mur,
// puis le logo rejoint l'en-tête.
const LOCK = logo.lockups.horizontal;
const TEXT = LOCK.parts[1].transform; // même transformation pour MUST et CONSTRUCTION
const MARK = logo.paths.mark.split(/(?=M)/);
const TOP = 192, GROUND = 626, LEFT = 353.5, RIGHT = 695;
const EASE = "cubic-bezier(0.6,0,0.2,1)";

export function IntroBuild({ open }: { open: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const stage = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const s = stage.current;
    if (!s) return;
    const all = (sel: string) => Array.from(s.querySelectorAll(sel));
    const run: Animation[] = [];
    const go = (el: Element, frames: Keyframe[], o: KeyframeAnimationOptions) =>
      run.push(el.animate(frames, { easing: EASE, fill: "both", ...o }));

    // 1. Lignes de plan : elles partent du logo et filent jusqu'aux bords de l'écran
    all(".b-guide").forEach((line, i) =>
      go(line, [{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: 700, delay: i * 60 }));
    // 2. Le monogramme est dessiné à l'encre, toutes ses pièces ensemble
    all(".b-outline").forEach((p) =>
      go(p, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 800, delay: 200 }));
    // 3. Rempli d'or, l'encre s'efface
    all(".b-fill").forEach((p) => go(p, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: 900 }));
    all(".b-outline").forEach((p) => go(p, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 1150, easing: "linear" }));
    // 4. Le texte monte du sol d'un seul bloc (caché sous le trait de sol au départ)
    all(".b-rise").forEach((t) =>
      go(t, [{ transform: "translateY(330px)" }, { transform: "translateY(0)" }], { duration: 700, delay: 850, easing: "cubic-bezier(0.2,0.8,0.2,1)" }));
    // 5. Le plan s'efface
    all(".b-plan").forEach((g) => go(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 1450, easing: "linear" }));
    return () => run.forEach((a) => a.cancel());
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!open || !el || !bg.current) return;
    // Le logo rejoint celui de l'en-tête (même taille, même place), le fond ivoire s'efface derrière lui.
    const logoEl = document.querySelector<SVGSVGElement>("header [data-logo] svg");
    const target = logoEl?.getBoundingClientRect();
    const from = el.getBoundingClientRect();
    if (logoEl) logoEl.style.visibility = "hidden"; // un seul logo pendant le trajet
    const run = [bg.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 550, delay: 200, fill: "forwards", easing: "ease-out" })];
    if (target) {
      const to = `translate(${target.left - from.left}px, ${target.top - from.top}px) scale(${target.width / from.width})`;
      run.push(el.animate([{ transform: "none", color: "var(--color-gold)" }, { transform: to, color: "var(--color-ink)" }], { duration: 800, easing: "cubic-bezier(0.7,0,0.2,1)", fill: "forwards" }));
    }
    return () => { run.forEach((a) => a.cancel()); if (logoEl) logoEl.style.visibility = ""; };
  }, [open]);

  // Lignes de plan : horizontales (haut et sol) et verticales (bords du monogramme), très longues
  const guides = [
    { x1: -3000, y1: GROUND, x2: 5000, y2: GROUND, o: "517px 0" },
    { x1: -3000, y1: TOP, x2: 5000, y2: TOP, o: "517px 0" },
    { x1: LEFT, y1: -3000, x2: LEFT, y2: 4000, o: `0 ${GROUND}px` },
    { x1: RIGHT, y1: -3000, x2: RIGHT, y2: 4000, o: `0 ${GROUND}px` },
  ];

  return (
    <>
      <div ref={bg} className="absolute inset-0 bg-ivory" />
      <div className="absolute inset-0 grid place-items-center px-6">
        <div ref={box} className="w-[min(78vw,40rem)] origin-top-left text-gold">
          <svg ref={stage} viewBox={LOCK.viewBox} aria-hidden="true" className="block h-auto w-full overflow-visible" fill="currentColor" fillRule="evenodd">
            <defs>
              <clipPath id="b-ground-clip" clipPathUnits="userSpaceOnUse"><rect x="-3000" y="-3000" width="8000" height={3000 + GROUND - 4} /></clipPath>
            </defs>

            <g className="b-plan" fill="none" stroke="var(--color-ink)" strokeWidth="1" vectorEffect="non-scaling-stroke">
              {guides.map((g, i) => (
                <line key={i} className="b-guide" {...g} opacity={i === 0 ? 0.7 : 0.22} vectorEffect="non-scaling-stroke" style={{ transformOrigin: g.o }} />
              ))}
            </g>

            <path className="b-fill" d={logo.paths.mark} />
            {MARK.map((d, i) => (
              <path key={`o${i}`} className="b-outline" d={d} fill="none" stroke="var(--color-ink)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" />
            ))}

            <g clipPath="url(#b-ground-clip)">
              <g className="b-rise">
                <path d={logo.paths.must} transform={TEXT} />
                <path d={logo.paths.construction} transform={TEXT} />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
