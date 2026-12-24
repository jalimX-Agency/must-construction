import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** Bandeau de fin de page : renvoie vers le devis et le contact. */
export function CtaBand() {
  const t = useTranslations("cta");
  return (
    <section className="bg-ink py-16 text-ivory lg:py-24">
      <div className="wrap grid items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <h2 className="title">{t("title")}</h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-sand">{t("text")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 lg:justify-end">
          <Link href="/devis" className="inline-flex min-h-13 items-center justify-center bg-gold px-7 font-semibold text-ink transition-colors hover:bg-ivory">{t("primary")}</Link>
          <Link href="/contact" className="py-3 font-semibold underline underline-offset-8">{t("secondary")}</Link>
        </div>
      </div>
    </section>
  );
}
