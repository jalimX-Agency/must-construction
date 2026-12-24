import { useTranslations } from "next-intl";
import Image from "next/image";
import { MoreLink } from "./MoreLink";

type Photo = { image: string; name: string; alt: string };

/** Galerie Villa ELK de l'accueil (photo principale + six vignettes) et lien vers la page du projet. */
export function WorkGallery() {
  const t = useTranslations();
  return (
    <section className="wrap pt-20 lg:pt-28">
      <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.4fr_1fr]">
        <h2 className="title max-w-[16ch]">{t("work.title")}</h2>
        <div>
          <p className="max-w-[44ch] text-lg leading-relaxed">{t("work.text")}</p>
          <MoreLink href="/realisations/villa-elk" className="mt-3">{t("home.workCta")}</MoreLink>
        </div>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-3 lg:mt-16 lg:grid-cols-4 lg:gap-4">
        {(t.raw("work.photos") as Photo[]).map((p, i) => (
          <li key={p.image} className={`relative ${i === 0 ? "col-span-2 lg:row-span-2" : ""}`}>
            <Image src={`/images/${p.image}.webp`} alt={p.alt} width={i === 0 ? 1600 : 1080} height={i === 0 ? 1067 : 720} sizes={i === 0 ? "(max-width: 1023px) 92vw, 50vw" : "(max-width: 1023px) 46vw, 24vw"} className={`aspect-[3/2] size-full object-cover ${i === 0 ? "lg:aspect-auto" : ""}`} />
            <span className="absolute bottom-2 start-2 bg-ink px-2.5 py-1 text-sm text-ivory">{p.name}</span>
          </li>
        ))}
        <li className="col-span-2 flex flex-col justify-end bg-sand p-6">
          <p className="font-display text-2xl leading-snug">{t("work.next")}</p>
          <p className="mt-2 text-stone">{t("work.nextText")}</p>
        </li>
      </ul>
    </section>
  );
}
