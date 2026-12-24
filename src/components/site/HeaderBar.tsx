"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { Link, usePathname } from "@/i18n/navigation";

type Item = { href: string; label: string };
type Labels = { home: string; skip: string; nav: string; menu: string; close: string; quote: string; contactLine: string };

/**
 * En-tête fixe : transparent sur l'aplat or au chargement (logo encre), puis verre ivoire au défilement
 * (logo or, barre plus fine, fine ligne de progression). Sur mobile, menu plein écran.
 */
export function HeaderBar({ links, extra, labels }: { links: Item[]; extra: Item[]; labels: Labels }) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const isOn = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

  useEffect(() => {
    let frame = 0;
    const update = () => { frame = 0; setScrolled(window.scrollY > 24); };
    const ask = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", ask, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", ask); };
  }, []);

  // Menu mobile : se ferme au changement de page, bloque le défilement, Échap pour fermer
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    window.addEventListener("keydown", key);
    return () => { root.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [open]);

  const state = open ? "open" : scrolled ? "scrolled" : "top";

  return (
    <div data-state={state} className="site-header fixed inset-x-0 top-0 z-40">
      <header className="wrap relative z-10 flex items-center justify-between gap-6">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:bg-ink focus:p-3 focus:text-ivory">{labels.skip}</a>
        <Link href="/" data-logo aria-label={labels.home} className="header-logo shrink-0">
          <Logo variant="horizontal" className="h-full w-auto" />
        </Link>

        <nav aria-label={labels.nav} className="hidden items-center gap-1 whitespace-nowrap font-medium lg:flex xl:gap-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isOn(l.href) ? "page" : undefined} className="nav-link relative px-2.5 py-3">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/devis" className="header-cta group hidden min-h-12 items-center gap-3 px-6 font-semibold lg:inline-flex">
            {labels.quote}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((o) => !o)}
            className="header-toggle flex min-h-12 items-center gap-3 border-2 px-4 font-semibold lg:hidden"
          >
            {open ? labels.close : labels.menu}
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span className={`absolute inset-x-0 top-0 h-0.5 bg-current transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-current transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
        <span aria-hidden="true" className="header-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold" />
      </header>

      {/* Menu plein écran (mobile et tablette) */}
      <div id="menu-mobile" hidden={!open} className="fixed inset-0 z-0 overflow-y-auto bg-ink pt-24 text-ivory lg:hidden">
        <nav aria-label={labels.nav} className="wrap flex min-h-full flex-col pb-10">
          <ol className="mt-4">
            {[...links, ...extra].map((l, i) => (
              <li key={l.href} className="menu-item border-b border-stone" style={{ animationDelay: `${i * 45}ms` }}>
                <Link href={l.href} aria-current={isOn(l.href) ? "page" : undefined} className="flex items-baseline gap-4 py-4 font-display text-3xl font-medium tracking-tight aria-[current=page]:text-gold">
                  <span className="w-7 text-sm tabular-nums text-gold">{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ol>
          <Link href="/devis" className="mt-8 flex min-h-14 items-center justify-between bg-gold px-6 text-lg font-semibold text-ink">
            {labels.quote} <span aria-hidden="true">→</span>
          </Link>
          <p className="mt-6 text-sand">{labels.contactLine}</p>
        </nav>
      </div>
    </div>
  );
}
