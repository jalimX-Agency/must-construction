"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

type Answer = boolean | null;

function Question({ name, legend, value, onChange }: { name: string; legend: string; value: Answer; onChange: (v: boolean) => void }) {
  const t = useTranslations("check");
  return (
    <fieldset>
      <legend className="font-display text-2xl font-medium leading-snug lg:text-3xl">{legend}</legend>
      <div className="mt-5 flex gap-3">
        {[true, false].map((v) => (
          <label key={String(v)} className="flex min-h-14 flex-1 cursor-pointer items-center justify-center border-2 border-ink px-6 text-lg font-semibold transition-colors hover:bg-ink/10 has-checked:bg-ink has-checked:text-ivory has-focus-visible:outline-3 has-focus-visible:outline-offset-3 sm:flex-none sm:px-10">
            <input type="radio" name={name} className="sr-only" checked={value === v} onChange={() => onChange(v)} />
            {t(v ? "yes" : "no")}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Filtre du cahier des charges : terrain acquis, puis architecte. */
export function ProjectCheck() {
  const t = useTranslations("check");
  const [land, setLand] = useState<Answer>(null);
  const [architect, setArchitect] = useState<Answer>(null);
  const result = land === false ? "noLand" : land && architect !== null ? (architect ? "architect" : "noArchitect") : null;

  return (
    <div className="grid gap-10">
      <Question name="land" legend={t("q1")} value={land} onChange={setLand} />
      {land && <Question name="architect" legend={t("q2")} value={architect} onChange={setArchitect} />}
      <div aria-live="polite">
        {result && (
          <div className="border-t-2 border-ink pt-6">
            <h3 className="text-2xl lg:text-3xl">{t(`${result}.title`)}</h3>
            <p className="mt-3 max-w-[52ch] text-lg leading-relaxed">{t(`${result}.text`)}</p>
            {result !== "noLand" && (
              <>
                <button type="button" disabled className="btn mt-6 cursor-not-allowed">{t("cta")}</button>
                <p className="mt-3 text-sm">{t("soon")}</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
