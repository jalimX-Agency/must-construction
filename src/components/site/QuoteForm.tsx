"use client";

import { useTranslations } from "next-intl";
import { type FormEvent, type ReactNode, useId, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";

type YesNo = boolean | null;

const field = "mt-2 block min-h-13 w-full border-2 border-ink/70 bg-white px-4 text-lg outline-none transition-colors focus:border-ink focus-visible:outline-3 focus-visible:outline-offset-2";

function Field({ label, hint, optional, children }: { label: string; hint?: string; optional?: string; children: (id: string, hintId?: string) => ReactNode }) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label} {optional && <span className="font-normal text-stone">({optional})</span>}
      </label>
      {children(id, hintId)}
      {hint && <p id={hintId} className="mt-1.5 text-sm text-stone">{hint}</p>}
    </div>
  );
}

function Choice({ name, legend, options, value, onChange }: { name: string; legend: string; options: string[]; value: string | null; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="font-semibold">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="flex min-h-12 cursor-pointer items-center border-2 border-ink/70 px-5 font-medium transition-colors hover:bg-ink/5 has-checked:border-ink has-checked:bg-ink has-checked:text-ivory has-focus-visible:outline-3 has-focus-visible:outline-offset-2">
            <input type="radio" name={name} value={o} required checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t-2 border-ink pt-6">
      <legend className="sr-only">{title}</legend>
      <h2 aria-hidden="true" className="flex items-baseline gap-4 text-3xl tracking-tight">
        <span className="text-xl tabular-nums text-gold-deep">{n}</span>{title}
      </h2>
      <div className="mt-6 grid gap-6">{children}</div>
    </fieldset>
  );
}

/** Formulaire de devis du cahier des charges, avec le filtre terrain / architecte. Maquette : rien n'est envoyé. */
export function QuoteForm() {
  const t = useTranslations("form");
  const list = (k: string) => t.raw(k) as string[];
  const [profile, setProfile] = useState<string | null>(null);
  const [type, setType] = useState<string | null>(null);
  const [land, setLand] = useState<YesNo>(null);
  const [architect, setArchitect] = useState<YesNo>(null);
  const [size, setSize] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const done = useRef<HTMLDivElement>(null);
  const yesNo = [t("yes"), t("no")];
  const asBool = (v: string) => v === t("yes");
  const fromBool = (v: YesNo) => (v === null ? null : v ? t("yes") : t("no"));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    requestAnimationFrame(() => done.current?.focus());
  };

  if (sent)
    return (
      <div ref={done} tabIndex={-1} role="status" className="border-t-2 border-ink pt-6 outline-none">
        <h2 className="text-4xl tracking-tight">{t("sentTitle")}</h2>
        <p className="mt-4 max-w-[52ch] text-lg leading-relaxed">{t("sentText")}</p>
        <p className="mt-4 text-gold-deep">{t("mockup")}</p>
      </div>
    );

  return (
    <form onSubmit={submit} className="grid gap-12">
      <Step n={1} title={t("contactTitle")}>
        <Field label={t("name")}>{(id) => <input id={id} name="name" autoComplete="name" required className={field} />}</Field>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label={t("email")}>{(id) => <input id={id} name="email" type="email" autoComplete="email" required className={field} />}</Field>
          <Field label={t("phone")} hint={t("phoneHint")}>{(id, h) => <input id={id} name="phone" type="tel" autoComplete="tel" required aria-describedby={h} className={field} />}</Field>
        </div>
        <Field label={t("country")}>
          {(id) => (
            <select id={id} name="country" required defaultValue="" className={field}>
              <option value="" disabled>{t("countryPick")}</option>
              {list("countries").map((c) => <option key={c}>{c}</option>)}
            </select>
          )}
        </Field>
        <Choice name="profile" legend={t("profile")} options={list("profiles")} value={profile} onChange={setProfile} />
      </Step>

      <Step n={2} title={t("projectTitle")}>
        <Choice name="type" legend={t("type")} options={list("types")} value={type} onChange={setType} />
        <Field label={t("city")}>{(id) => <input id={id} name="city" autoComplete="address-level2" required className={field} />}</Field>
        <Choice name="land" legend={t("land")} options={yesNo} value={fromBool(land)} onChange={(v) => { setLand(asBool(v)); setArchitect(null); }} />

        <div aria-live="polite">
          {land === false && (
            <div className="border-s-4 border-gold bg-sand p-6">
              <h3 className="text-2xl tracking-tight">{t("noLandTitle")}</h3>
              <p className="mt-2 max-w-[52ch] leading-relaxed">{t("noLandText")}</p>
            </div>
          )}
        </div>

        {land && <Choice name="architect" legend={t("architect")} options={yesNo} value={fromBool(architect)} onChange={(v) => setArchitect(asBool(v))} />}

        {land && architect === true && (
          <Field label={t("plans")} hint={t("plansHint")}>
            {(id, h) => <input id={id} name="plans" type="file" accept="application/pdf" required aria-describedby={h} className="mt-2 block w-full border-2 border-dashed border-ink/70 bg-white p-4 file:me-4 file:border-0 file:bg-ink file:px-4 file:py-2 file:font-semibold file:text-ivory" />}
          </Field>
        )}

        {land && architect === false && (
          <fieldset>
            <legend className="font-semibold">{t("program")}</legend>
            <p className="mt-1 text-sm text-stone">{t("programHint")}</p>
            <div className="mt-4"><Choice name="size" legend={t("size")} options={list("sizes")} value={size} onChange={setSize} /></div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {list("rooms").map((r) => (
                <label key={r} className="flex items-center justify-between gap-4 border-b border-ink/30 py-2">
                  <span>{r}</span>
                  <span className="flex items-center gap-2">
                    <input name={`surface-${r}`} type="number" min={0} inputMode="numeric" className="min-h-11 w-24 border-2 border-ink/70 bg-white px-3 text-end" />
                    <span className="text-stone">{t("m2")}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </Step>

      {land && architect !== null && (
        <Step n={3} title={t("detailsTitle")}>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label={t("surface")} optional={t("optional")}>{(id) => <input id={id} name="surface" type="number" min={0} inputMode="numeric" className={field} />}</Field>
            <Field label={t("budget")} optional={t("optional")}>
              {(id) => (
                <select id={id} name="budget" defaultValue="" className={field}>
                  <option value="">{t("budgetPick")}</option>
                  {list("budgets").map((b) => <option key={b}>{b}</option>)}
                </select>
              )}
            </Field>
          </div>
          <Field label={t("description")} hint={t("descriptionHint")}>{(id, h) => <textarea id={id} name="description" rows={5} required aria-describedby={h} className={`${field} py-3`} />}</Field>
          <label className="flex cursor-pointer items-start gap-3 leading-relaxed">
            <input type="checkbox" name="consent" required className="mt-1 size-5 shrink-0 accent-ink" />
            <span>{t("consent")} <Link href="/mentions-legales" className="font-semibold underline underline-offset-4">{t("consentLink")}</Link></span>
          </label>
          <div>
            <button type="submit" className="btn">{t("submit")}</button>
            <p className="mt-3 text-sm text-stone">{t("mockup")}</p>
          </div>
        </Step>
      )}
    </form>
  );
}
