"use client";

import { useTranslations } from "next-intl";
import { isMonthly, packagesBy, type Package, type PackageCategory } from "@/data/pricing";
import { PricingCard } from "./PricingCard";

function Row({ pkgs }: { pkgs: Package[] }) {
  const t = useTranslations("ui");
  return (
    <>
      {pkgs.length > 1 && <p className="text-small font-bold text-ink-soft md:hidden" aria-hidden="true">{t("swipe")} →</p>}
      {/* Phones: swipe through packages side by side. md+: grid. */}
      <div className={`swipe pt-5 md:gap-5 md:pt-0 ${pkgs.length > 3 ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-3"} ${pkgs.length === 1 ? "[&>*]:!basis-full" : ""}`}>
        {pkgs.map((p) => <PricingCard key={p.id} pkg={p} />)}
      </div>
    </>
  );
}

/**
 * The package cards for one category. "Grow Your Business" is split into
 * one-time services and monthly plans, with the ad-budget line under the plans.
 */
export function PackageGrid({ category }: { category: PackageCategory }) {
  const t = useTranslations("ui.pricing");
  const pkgs = packagesBy(category);
  const monthly = pkgs.filter(isMonthly);
  const oneTime = pkgs.filter((p) => !isMonthly(p));
  if (!monthly.length || !oneTime.length) return <div className="space-y-4"><Row pkgs={pkgs} /></div>;

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h3 className="border-b-2 border-ink pb-3 font-sans text-small font-extrabold uppercase tracking-[0.08em] text-berry">{t("oneTime")}</h3>
        <Row pkgs={oneTime} />
      </div>
      <div className="space-y-4">
        <h3 className="border-b-2 border-ink pb-3 font-sans text-small font-extrabold uppercase tracking-[0.08em] text-berry">{t("monthly")}</h3>
        <p className="max-w-[64ch] font-bold">{t("monthlyNote")}</p>
        <Row pkgs={monthly} />
      </div>
    </div>
  );
}
