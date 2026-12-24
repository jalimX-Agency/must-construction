import { Link } from "@/i18n/navigation";

/** Lien « voir plus » vers une page intérieure. */
export function MoreLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 py-3 font-semibold underline-offset-8 hover:underline ${className}`}>
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}
