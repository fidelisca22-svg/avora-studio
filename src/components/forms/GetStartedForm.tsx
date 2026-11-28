"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { TextInput, TextArea, Select, Checkbox } from "./Field";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { submitNetlifyForm, SENSITIVE_NUMBER } from "@/lib/netlifyForm";

export type Topics = { website: boolean; marketing: boolean; ads: boolean; llc: boolean; ein: boolean; itin: boolean; cards: boolean; email: boolean; local: boolean; social: boolean };
export type Summary = {
  packageId: string;
  packageName: string;
  payment: "deposit" | "monthly" | "full";
  price: string;
  dueNow: string;
  dueLater?: string;
  fees: { label: string; note: string }[];
  showLegal: boolean;
};

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="grid gap-6 border-t-2 border-ink pt-6 md:grid-cols-2">
      <legend className="float-left mb-2 w-full font-display text-[1.5rem] font-extrabold uppercase tracking-[-0.03em] md:col-span-2">{title}</legend>
      {children}
    </fieldset>
  );
}

function CheckboxGroup({ legend, name, options }: { legend: string; name: string; options: string[] }) {
  return (
    <fieldset className="md:col-span-2">
      <legend className="mb-3 font-extrabold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer rounded-full border-2 border-ink/25 px-4 py-2 font-bold transition-colors has-[:checked]:border-ink has-[:checked]:bg-pink has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink hover:border-ink">
            <input type="checkbox" name={name} value={o} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Get Started onboarding form. Questions change with what the package
 * contains. The order is sent to Camila (Netlify Forms) and she replies
 * with next steps.
 */
export function GetStartedForm({ topics, summary, locale }: { topics: Topics; summary: Summary; locale: "en" | "pt" | "es" }) {
  const t = useTranslations("getStarted");
  const f = useTranslations("ui.form");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const doneRef = useRef<HTMLDivElement>(null);
  // Bring the confirmation into view (under the sticky header) and move focus to it.
  useEffect(() => {
    if (state !== "sent" || !doneRef.current) return;
    doneRef.current.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    doneRef.current.focus({ preventScroll: true });
  }, [state]);
  const opt = (key: string) => (t.raw(key) as string[]).map((v) => ({ value: v, label: v }));
  const choose = { value: "", label: { en: "Choose one", pt: "Escolha uma opção", es: "Elige una opción" }[locale] };
  const methods = (t.raw("methods") as string[]).filter((m) => m !== "WhatsApp" || site.whatsapp);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    for (const k of ["name", "email", "method"]) if (!String(data.get(k) ?? "").trim()) next[k] = t("required");
    const email = String(data.get("email") ?? "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = t("emailError");
    for (const [k, v] of data.entries()) if (typeof v === "string" && SENSITIVE_NUMBER.test(v)) next[k] = t("sensitive");
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>("[aria-invalid=true], [data-error]")?.focus();
      return;
    }
    setState("sending");
    setState((await submitNetlifyForm("get-started", form)) ? "sent" : "error");
  }

  if (state === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="scroll-mt-28 self-start border-l-4 border-pink bg-butter p-8">
        <p className="font-display text-h2 font-extrabold uppercase leading-[0.95] tracking-[-0.04em]">{t("successTitle")}</p>
        <p className="mt-4 max-w-[52ch] text-[1.1875rem]">{t("successBody")}</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-12" aria-describedby="order-status">
      <input type="hidden" name="package" value={summary.packageId} />
      <input type="hidden" name="package_name" value={summary.packageName} />
      <input type="hidden" name="payment" value={summary.payment} />
      <input type="hidden" name="price" value={summary.price} />
      <div aria-hidden="true" className="hidden"><label>Leave empty<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></div>

      <Group title={t("contactTitle")}>
        <TextInput label={f("name")} name="name" required autoComplete="name" error={errors.name} />
        <TextInput label={f("email")} name="email" type="email" required autoComplete="email" error={errors.email} />
        <TextInput label={f("phone")} name="phone" type="tel" autoComplete="tel" optionalLabel={f("optional")} error={errors.phone} />
        <TextInput label={f("business")} name="business" autoComplete="organization" optionalLabel={f("optional")} error={errors.business} />
        <Select label={t("contactMethod")} name="method" required defaultValue="" error={errors.method} options={[choose, ...methods.map((m) => ({ value: m, label: m }))]} />
        <Select label={f("language")} name="language" required defaultValue={locale} options={[{ value: "en", label: "English" }, { value: "pt", label: "Português" }, { value: "es", label: "Español" }]} />
      </Group>

      {topics.website && (
        <Group title={t("websiteTitle")}>
          <TextInput label={t("currentSite")} name="current_site" type="url" placeholder="https://" optionalLabel={f("optional")} />
          <Select label={t("domain")} name="domain" defaultValue="" optionalLabel={f("optional")} options={[choose, ...opt("yesNo")]} />
          <CheckboxGroup legend={t("ready")} name="ready" options={t.raw("readyOptions") as string[]} />
          <div className="md:col-span-2"><TextArea label={t("goal")} name="goal" hint={t("goalHint")} rows={3} optionalLabel={f("optional")} error={errors.goal} /></div>
          <TextInput label={t("launch")} name="launch_date" type="date" optionalLabel={f("optional")} />
        </Group>
      )}

      {topics.cards && (
        <Group title={t("cardsTitle")}>
          <TextInput label={t("cardName")} name="card_name" optionalLabel={f("optional")} error={errors.card_name} />
          <Select label={t("hasLogo")} name="has_logo" defaultValue="" optionalLabel={f("optional")} options={[choose, ...opt("yesNo")]} />
          <div className="md:col-span-2"><TextArea label={t("cardDetails")} name="card_details" hint={t("cardDetailsHint")} rows={3} optionalLabel={f("optional")} error={errors.card_details} /></div>
          <Select label={t("delivery")} name="card_delivery" defaultValue="" optionalLabel={f("optional")} options={[choose, ...opt("deliveryOptions")]} />
          <p className="self-end text-small text-ink-soft">{t("deliveryNote")}</p>
        </Group>
      )}

      {topics.email && (
        <Group title={t("emailTitle")}>
          <Select label={t("domain")} name="domain" defaultValue="" optionalLabel={f("optional")} options={[choose, ...opt("yesNo")]} />
          <Select label={t("emailProvider")} name="email_provider" defaultValue="" optionalLabel={f("optional")} options={[choose, ...opt("emailProviderOptions")]} />
          <TextInput label={t("mailboxes")} name="mailboxes" type="number" min={1} optionalLabel={f("optional")} />
        </Group>
      )}

      {topics.local && (
        <Group title={t("localTitle")}>
          <Select label={t("hasGbp")} name="has_gbp" defaultValue="" optionalLabel={f("optional")} options={[choose, ...opt("yesNo")]} />
          <TextInput label={t("serviceArea")} name="service_area" hint={t("serviceAreaHint")} optionalLabel={f("optional")} error={errors.service_area} />
          <div className="md:col-span-2"><TextArea label={t("mainServices")} name="main_services" rows={3} optionalLabel={f("optional")} error={errors.main_services} /></div>
        </Group>
      )}

      {topics.social && !topics.marketing && (
        <Group title={t("socialTitle")}>
          <CheckboxGroup legend={t("platforms")} name="platforms" options={(t.raw("platformOptions") as string[]).slice(0, 4)} />
          <div className="md:col-span-2"><TextInput label={t("profiles")} name="profiles" optionalLabel={f("optional")} /></div>
        </Group>
      )}

      {topics.marketing && (
        <Group title={t("marketingTitle")}>
          <CheckboxGroup legend={t("platforms")} name="platforms" options={t.raw("platformOptions") as string[]} />
          <div className="md:col-span-2"><TextInput label={t("profiles")} name="profiles" optionalLabel={f("optional")} /></div>
          <div className="md:col-span-2"><TextArea label={t("marketingGoal")} name="marketing_goal" rows={3} optionalLabel={f("optional")} error={errors.marketing_goal} /></div>
          {topics.ads && <Select label={t("adBudget")} name="ad_budget" defaultValue="" optionalLabel={f("optional")} options={[choose, ...opt("adBudgetOptions")]} />}
        </Group>
      )}

      {(topics.llc || topics.ein) && (
        <Group title={t("businessTitle")}>
          {topics.llc && (
            <>
              <TextInput label={t("state")} name="state" defaultValue="Florida" optionalLabel={f("optional")} />
              <TextInput label={t("owners")} name="owners" type="number" min={1} optionalLabel={f("optional")} />
              <div className="md:col-span-2"><TextInput label={t("names")} name="names" optionalLabel={f("optional")} error={errors.names} /></div>
              <div className="md:col-span-2"><TextArea label={t("describe")} name="describe" rows={3} optionalLabel={f("optional")} error={errors.describe} /></div>
            </>
          )}
          {topics.ein && (
            <>
              <Select label={t("entity")} name="entity" defaultValue="" optionalLabel={f("optional")} options={[choose, ...opt("entityOptions")]} />
              {!topics.llc && <Select label={t("llcFormed")} name="llc_formed" defaultValue="" optionalLabel={f("optional")} options={[choose, ...opt("yesNo")]} />}
            </>
          )}
        </Group>
      )}

      {topics.itin && (
        <Group title={t("itinTitle")}>
          <Select label={t("itinReturn")} name="itin_return" defaultValue="" optionalLabel={f("optional")} options={[choose, ...opt("yesNo")]} />
          <p className="self-end text-small text-ink-soft">{t("itinNote")}</p>
        </Group>
      )}

      <Group title={t("notesTitle")}>
        <div className="md:col-span-2"><TextArea label={t("notes")} name="notes" rows={3} hint={f("noSensitive")} optionalLabel={f("optional")} error={errors.notes} /></div>
      </Group>

      {summary.showLegal && <p className="border-l-4 border-pink bg-butter p-4 text-small">{t("legal")}</p>}

      <div>
        <Button type="submit" size="lg" disabled={state === "sending"}>{state === "sending" ? t("sending") : t("submit")}</Button>
        <p id="order-status" role="status" aria-live="polite" className={state === "error" ? "mt-6 border-l-4 border-berry bg-paper p-4 font-bold text-berry" : "sr-only"}>
          {state === "error" ? t("error") : ""}
        </p>
      </div>
    </form>
  );
}
