"use client";

import { useEffect, useRef, useState } from "react";
import { Villa } from "./Villa";

type Props = { label: string; items: { name: string; text: string }[] };

/** Le dessin reste fixe pendant que la liste défile : l'étape lue commande la construction. */
export function Stages({ label, items }: Props) {
  const list = useRef<HTMLOListElement>(null);
  const [stage, setStage] = useState(items.length); // villa terminée sans JavaScript

  useEffect(() => {
    const rows = [...(list.current?.children ?? [])];
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * (window.innerWidth < 1024 ? 0.78 : 0.62);
      setStage(Math.max(1, rows.filter((r) => r.getBoundingClientRect().top < line).length));
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="lg:grid lg:grid-cols-[1.6fr_1fr] lg:gap-16">
      <div className="sticky top-0 z-10 -mx-5 bg-ivory px-5 py-3 lg:mx-0 lg:flex lg:h-dvh lg:flex-col lg:justify-center lg:px-0">
        <Villa stage={stage} label={label} className="mx-auto h-[34svh] w-full lg:h-auto lg:max-h-[72dvh]" />
        {/* Repère : où en est-on dans les neuf étapes */}
        <div aria-hidden="true" className="mt-3 flex items-center gap-4 lg:mt-6">
          <span className="shrink-0 font-display text-sm font-semibold tabular-nums lg:text-base">{String(stage).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
          <span className="flex flex-1 gap-1">
            {items.map((item, i) => <span key={item.name} className={`h-1.5 flex-1 transition-colors duration-500 ${i < stage ? "bg-gold" : "bg-sand"}`} />)}
          </span>
          <span className="hidden shrink-0 font-semibold lg:block">{items[stage - 1]?.name}</span>
        </div>
      </div>
      <ol ref={list} className="pb-[10vh] pt-6 lg:pb-[22vh] lg:pt-[30vh]">
        {items.map((item, i) => {
          const on = i + 1 === stage;
          return (
            <li key={item.name} aria-current={on ? "step" : undefined} className={`flex min-h-[34svh] flex-col justify-start border-t-2 pt-5 transition-colors duration-500 lg:min-h-[38vh] ${on ? "border-ink text-ink" : "border-sand text-stone"}`}>
              <h3 className="flex items-baseline gap-4 text-[1.75rem] leading-tight tracking-tight lg:text-4xl">
                <span className="w-6 shrink-0 text-xl tabular-nums text-gold-deep">{i + 1}</span>
                {item.name}
              </h3>
              <p className="mt-3 max-w-[38ch] ps-10 text-lg leading-relaxed">{item.text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
