"use client";

import { useEffect, useRef, useState } from "react";
import { IntroBuild } from "./IntroBuild";

// Intro « du plan au bâti » : jouée une fois par session, au chargement, puis la page reste telle quelle.
// ?intro rejoue l'intro, ?intro=0 la saute. Jamais avec « réduire les animations ».
const OPEN_AT = 1750;
const DURATION = 2600;
const SEEN = "must-intro-vue";

export function Intro() {
  const [on, setOn] = useState(false);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("intro");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || q === "0") return;
    if (q === null && sessionStorage.getItem(SEEN)) return;
    sessionStorage.setItem(SEEN, "1");
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = "hidden";
    setOn(true);
  }, []);

  useEffect(() => {
    if (!on) return;
    const end = () => { document.documentElement.style.overflow = ""; setOn(false); };
    const timers = [setTimeout(() => setOpen(true), OPEN_AT), setTimeout(end, DURATION)];
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") end(); };
    root.current?.addEventListener("click", end);
    window.addEventListener("keydown", key);
    return () => { timers.forEach(clearTimeout); window.removeEventListener("keydown", key); document.documentElement.style.overflow = ""; };
  }, [on]);

  if (!on) return null;
  return (
    <div ref={root} aria-hidden="true" className="fixed inset-0 z-50 cursor-pointer">
      <IntroBuild open={open} />
    </div>
  );
}
