"use client";

/** Menu natif <details>, refermé après le choix d'un lien ou avec Échap. */
export function MobileMenu({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <details
      className="group lg:hidden"
      onClick={(e) => { if ((e.target as HTMLElement).closest("a")) e.currentTarget.open = false; }}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.currentTarget.open = false;
        e.currentTarget.querySelector("summary")?.focus();
      }}
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center border-2 border-ink px-4 font-semibold group-open:bg-ink group-open:text-ivory [&::-webkit-details-marker]:hidden">{label}</summary>
      {children}
    </details>
  );
}
