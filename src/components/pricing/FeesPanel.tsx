"use client";

import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { fees, packagesBy, type PackageCategory } from "@/data/pricing";

/** Third-party and government fees, always shown apart from Avora's prices. */
export function FeesPanel({ category }: { category: PackageCategory }) {
  const t = useTranslations("ui.pricing");
  const locale = useLocale() as Locale;
  const ids = new Set(packagesBy(category).flatMap((p) => p.fees));
  const list = fees.filter((f) => ids.has(f.id));
  if (!list.length) return null;
  const groups = (["thirdParty", "government"] as const).map((k) => ({ k, items: list.filter((f) => f.kind === k) })).filter((g) => g.items.length);

  return (
    <aside aria-labelledby={`fees-${category}`} className="border-l-4 border-pink bg-butter p-6 md:p-8">
      <h3 id={`fees-${category}`} className="text-h3">{t("feesTitle")}</h3>
      <p className="mt-2 text-ink-soft">{t("feesBody")}</p>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {groups.map((g) => (
          <div key={g.k}>
            <p className="mb-3 font-extrabold">{t(g.k)}</p>
            <ul className="space-y-3">
              {g.items.map((f) => (
                <li key={f.id}>
                  <span className="font-bold">{f.label[locale]}</span>
                  <span className="block text-small text-ink-soft">
                    {f.note[locale]}{" "}
                    {f.sourceUrl && <a href={f.sourceUrl} className="link tap" target="_blank" rel="noopener noreferrer">{t("official")}</a>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
