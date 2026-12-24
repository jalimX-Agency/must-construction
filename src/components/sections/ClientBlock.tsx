import { useTranslations } from "next-intl";
import { ClientDemo } from "@/components/home/ClientDemo";
import { MoreLink } from "./MoreLink";

/** Bloc encre avec l'aperçu de l'espace client. `link` : renvoi vers la page Espace client. */
export function ClientBlock({ link = false, heading = true }: { link?: boolean; heading?: boolean }) {
  const t = useTranslations();
  return (
    <section className="bg-ink py-20 text-ivory lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          {heading && <h2 className="title">{t("client.title")}</h2>}
          {heading && <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-sand">{t("client.text")}</p>}
          <ul className={`${heading ? "mt-8" : ""} text-lg`}>
            {(t.raw("client.points") as string[]).map((p) => <li key={p} className="border-t border-stone py-3.5">{p}</li>)}
          </ul>
          {link && <MoreLink href="/espace-client" className="mt-4 text-ivory">{t("home.clientCta")}</MoreLink>}
        </div>
        <ClientDemo />
      </div>
    </section>
  );
}
