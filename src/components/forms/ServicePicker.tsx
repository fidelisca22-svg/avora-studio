"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { formatPrice, packages, type PackageCategory } from "@/data/pricing";

const CATS: PackageCategory[] = ["business", "branding", "website", "marketing", "bundle"];

/**
 * Multi-select service cards for the quote form. Options come from
 * src/data/pricing.ts; `defaultSelected` lets ?package=<id> pre-fill it.
 */
export function ServicePicker({ name = "packages", defaultSelected = [] as string[] }) {
  const t = useTranslations("ui");
  const locale = useLocale() as Locale;
  const [selected, setSelected] = useState<string[]>(defaultSelected);
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <fieldset>
      <legend className="font-extrabold">{t("form.services")}</legend>
      <p className="mt-1 text-small text-ink-soft">{t("form.servicesHint")}</p>
      <div className="mt-5 space-y-6">
        {CATS.map((c) => (
          <div key={c}>
            <p className="mb-2 text-small font-extrabold text-ink-soft">{t(`pricing.${c}`)}</p>
            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {packages.filter((p) => p.category === c).map((p) => {
                const on = selected.includes(p.id);
                return (
                  <label
                    key={p.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-field)] border-2 px-4 py-3 transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
                      on ? "border-ink bg-pink text-ink" : "border-ink/25 hover:border-ink"
                    }`}
                  >
                    <input type="checkbox" name={name} value={p.id} checked={on} onChange={() => toggle(p.id)} className="sr-only" />
                    <span className="min-w-0 font-bold">{p.name[locale]}</span>
                    <span className={`shrink-0 text-small font-extrabold ${on ? "text-ink" : "text-ink-soft"}`}>{formatPrice(p, locale)}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
