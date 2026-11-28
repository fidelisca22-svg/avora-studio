"use client";

import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { comparison, formatPrice, packagesBy, type CompareValue, type PackageCategory } from "@/data/pricing";

function Cell({ v, labels }: { v: CompareValue | undefined; labels: { yes: string; no: string } }) {
  const locale = useLocale() as Locale;
  if (v === true)
    return (
      <>
        <svg viewBox="0 0 16 16" className="mx-auto size-5 text-berry" aria-hidden="true">
          <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="sr-only">{labels.yes}</span>
      </>
    );
  if (!v)
    return (
      <>
        <span aria-hidden="true" className="text-ink-soft">—</span>
        <span className="sr-only">{labels.no}</span>
      </>
    );
  return <span className="text-small font-bold">{v[locale]}</span>;
}

/** Feature comparison for one category. Scrolls sideways on small screens with the label column pinned. */
export function ComparisonTable({ category }: { category: PackageCategory }) {
  const t = useTranslations("ui.pricing");
  const locale = useLocale() as Locale;
  const rows = comparison[category];
  if (!rows) return null;
  // Only the packages the table rows describe (e.g. the 3 websites, the 3 monthly plans).
  const pkgs = packagesBy(category).filter((p) => p.id in rows[0].values);
  const labels = { yes: t("included"), no: t("notIncluded") };
  const head = "bg-paper px-4 py-4";

  return (
    <div className="relative overflow-x-auto" role="region" aria-label={t("compare")} tabIndex={0}>
      <table className="w-full min-w-[40rem] border-collapse">
        <caption className="sr-only">{t("compare")}: {t(category)}</caption>
        <thead>
          <tr className="border-b-2 border-ink">
            <th scope="col" className={`${head} sticky left-0 z-10 w-[38%] text-left`}><span className="sr-only">Feature</span></th>
            {pkgs.map((p) => (
              <th key={p.id} scope="col" className={`${head} text-center ${p.featured ? "bg-butter" : ""}`}>
                <span className="block font-extrabold">{p.name[locale]}</span>
                <span className="mt-1 block font-display text-[1.5rem] font-extrabold normal-case tracking-[-0.04em]">{formatPrice(p, locale)}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {category === "website" &&
            (["pages", "revisions", "timeline"] as const).map((k) => (
              <tr key={k} className="border-b border-ink/15">
                <th scope="row" className="sticky left-0 bg-paper px-4 py-3 text-left font-bold">{t(k)}</th>
                {pkgs.map((p) => (
                  <td key={p.id} className={`px-4 py-3 text-center font-bold ${p.featured ? "bg-butter" : ""}`}>
                    {k === "timeline" ? p.timeline?.[locale] : String(p[k] ?? "—")}
                  </td>
                ))}
              </tr>
            ))}
          {rows.map((r) => (
            <tr key={r.label.en} className="border-b border-ink/15">
              <th scope="row" className="sticky left-0 bg-paper px-4 py-3 text-left font-semibold">{r.label[locale]}</th>
              {pkgs.map((p) => (
                <td key={p.id} className={`px-4 py-3 text-center ${p.featured ? "bg-butter" : ""}`}>
                  <Cell v={r.values[p.id]} labels={labels} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
