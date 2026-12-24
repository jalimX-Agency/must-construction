import { useTranslations } from "next-intl";
import { Logo } from "@/components/Logo";
import { Link } from "@/i18n/navigation";
import { footerLinks } from "./links";

export function SiteFooter() {
  const t = useTranslations();
  return (
    <>
      <footer className="bg-ivory pt-16 pb-28 lg:pb-10">
        <div className="wrap grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label={t("nav.home")} className="inline-block"><Logo className="h-36 w-auto text-gold lg:h-44" /></Link>
            <p className="mt-6 max-w-[34ch] text-stone">{t("footer.about")}</p>
          </div>
          <nav aria-label={t("footer.navLabel")}>
            <p className="font-display text-xl font-medium">{t("footer.nav")}</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 lg:grid-cols-1">
              {footerLinks.map(([href, key]) => (
                <li key={href}><Link href={href} className="inline-block py-1.5 text-stone underline-offset-6 hover:text-ink hover:underline">{t(`nav.${key}`)}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-display text-xl font-medium">{t("footer.contact")}</p>
            <div className="mt-4 grid gap-2 text-stone">
              <p>{t("footer.pending")}</p>
              <p>{t("footer.zone")}</p>
            </div>
            <Link href="/devis" className="btn mt-6">{t("nav.quote")}</Link>
          </div>
        </div>
        <div className="wrap mt-14 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-sand pt-6 text-sm text-stone">
          <p>© {new Date().getFullYear()} Must Construction</p>
          <Link href="/mentions-legales" className="underline-offset-6 hover:text-ink hover:underline">{t("pages.legal.title")}</Link>
        </div>
      </footer>

      {/* Bouton WhatsApp fixe : ouvrira wa.me dès que le numéro sera fourni (en attendant, la page contact). */}
      <Link href="/contact" aria-label={t("nav.whatsapp")} title={t("nav.whatsapp")} className="wa-float">
        <svg viewBox="0 0 32 32" aria-hidden="true" className="size-[58%] fill-current">
          <path d="M16.004 3C8.82 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.004 29C23.18 29 29 23.18 29 16S23.18 3 16.004 3Zm0 23.68c-1.96 0-3.88-.53-5.56-1.52l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.63 10.63 0 0 1 5.32 16c0-5.89 4.79-10.68 10.68-10.68S26.68 10.11 26.68 16 21.89 26.68 16.004 26.68Zm5.86-8c-.32-.16-1.9-.94-2.2-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </Link>
      <Link href="/devis" className="fixed inset-x-0 bottom-0 z-30 flex min-h-13 items-center justify-center gap-3 border-t border-stone bg-ink pb-[env(safe-area-inset-bottom)] font-semibold text-ivory lg:hidden">
        {t("nav.quote")} <span aria-hidden="true">→</span>
      </Link>
    </>
  );
}
