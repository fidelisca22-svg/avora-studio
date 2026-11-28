"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { TextInput, TextArea, Select, Checkbox } from "./Field";
import { ServicePicker } from "./ServicePicker";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { submitNetlifyForm, SENSITIVE_NUMBER } from "@/lib/netlifyForm";


/**
 * Contact / quote form. Sends to Netlify Forms once the site is live on
 * Netlify (see src/lib/netlifyForm.ts). Locally it shows the error message.
 */
export function ContactForm({ defaultPackages = [] as string[], locale }: { defaultPackages?: string[]; locale: "en" | "pt" | "es" }) {
  const t = useTranslations("contactPage");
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
  const budget = t.raw("budgetOptions") as string[];
  const methods = (t.raw("methodOptions") as string[]).filter((m) => m !== "WhatsApp" || site.whatsapp);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    // "message" is optional on purpose: people can reach out before they know exactly what they need.
    for (const k of ["name", "email", "budget", "method"]) if (!String(data.get(k) ?? "").trim()) next[k] = f("errorRequired");
    const email = String(data.get("email") ?? "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = f("errorEmail");
    if (SENSITIVE_NUMBER.test(String(data.get("message") ?? ""))) next.message = t("sensitiveError");
    if (!data.get("consent")) next.consent = f("errorRequired");
    setErrors(next);
    if (Object.keys(next).length) return;
    setState("sending");
    setState((await submitNetlifyForm("contact", form)) ? "sent" : "error");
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
    <form noValidate onSubmit={onSubmit} className="grid gap-6 md:grid-cols-2" aria-describedby="form-status">
      <TextInput label={f("name")} name="name" required autoComplete="name" error={errors.name} />
      <TextInput label={f("email")} name="email" type="email" required autoComplete="email" error={errors.email} />
      <TextInput label={f("phone")} name="phone" type="tel" autoComplete="tel" optionalLabel={f("optional")} />
      <TextInput label={f("business")} name="business" autoComplete="organization" optionalLabel={f("optional")} />
      <div className="md:col-span-2"><ServicePicker defaultSelected={defaultPackages} /></div>
      <div className="md:col-span-2">
        <TextArea label={f("message")} name="message" optionalLabel={f("optional")} placeholder={f("messagePlaceholder")} hint={`${f("messageHelp")} ${f("noSensitive")}`} error={errors.message} />
      </div>
      <Select label={t("budget")} name="budget" required error={errors.budget} defaultValue=""
        options={[{ value: "", label: t("choose") }, ...budget.map((b) => ({ value: b, label: b }))]} />
      <Select label={t("method")} name="method" required error={errors.method} defaultValue=""
        options={[{ value: "", label: t("choose") }, ...methods.map((m) => ({ value: m, label: m }))]} />
      <Select label={f("language")} name="language" required defaultValue={locale}
        options={[{ value: "en", label: "English" }, { value: "pt", label: "Português" }, { value: "es", label: "Español" }]} />
      <div className="md:col-span-2">
        <Checkbox label={f("consent")} name="consent" value="yes" />
        {errors.consent && <p className="mt-2 text-small font-bold text-berry" role="alert">{errors.consent}</p>}
      </div>
      {/* Honeypot: hidden from people, filled by bots */}
      <div aria-hidden="true" className="hidden"><label>Leave empty<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="flex flex-wrap items-center gap-4 md:col-span-2">
        <Button type="submit" size="lg" disabled={state === "sending"}>{state === "sending" ? "…" : f("submit")}</Button>
      </div>
      <p id="form-status" role="status" aria-live="polite" className={state === "error" ? "md:col-span-2 border-l-4 border-berry bg-paper p-5 font-bold text-berry" : "sr-only"}>{state === "error" ? t("error") : ""}</p>
    </form>
  );
}
