"use client";

import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { bundleValue, formatPrice, getPackage, paymentType, type Package } from "@/data/pricing";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/editorial/Notice";

function Check({ on }: { on: boolean }) {
  return on ? (
    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-berry" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-ink-soft" aria-hidden="true">
      <path d="M4 8h8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function PricingCard({ pkg }: { pkg: Package }) {
  const t = useTranslations("ui.pricing");
  const locale = useLocale() as Locale;
  const featured = pkg.featured;
  const parts = pkg.bundleOf?.map((id) => getPackage(id)).filter(Boolean) as Package[] | undefined;
  const money = (n: number) => formatPrice({ price: n }, locale);
  const worth = bundleValue(pkg);
  const quote = paymentType(pkg) === "quote";
  // Fixed price → quote request form; "starting at" → quote; custom → let's talk.
  const cta = pkg.custom ? t("letsTalk") : pkg.priceSuffix === "+" ? t("requestQuote") : t("getStarted");
  // The featured badge says "Most popular" for websites, plans and bundles, "Featured" elsewhere.
  const badge = pkg.category === "branding" ? t("featured") : t("mostPopular");

  return (
    <article
      className={`relative flex flex-col border-2 p-7 md:p-8 ${
        featured ? "border-ink bg-butter" : "border-ink/15 bg-paper"
      }`}
      aria-labelledby={`pkg-${pkg.id}`}
    >
      {featured && (
        <span className="absolute -top-4 left-7 md:left-8 [&>span]:bg-pink [&>span]:text-ink">
          <Badge>{badge}</Badge>
        </span>
      )}
      <h3 id={`pkg-${pkg.id}`} className="text-h3">{pkg.name[locale]}</h3>
      <p className="mt-2 text-ink-soft">{pkg.summary[locale]}</p>
      {pkg.audience && (
        <p className="mt-3 text-small"><span className="font-extrabold">{t("bestFor")}:</span> {pkg.audience[locale]}</p>
      )}

      {pkg.priceSuffix === "+" && <p className="mt-6 text-small font-extrabold uppercase tracking-[0.08em] text-berry">{t("startingAt")}</p>}
      <p className={`${pkg.priceSuffix === "+" ? "mt-1" : "mt-6"} whitespace-nowrap font-display font-extrabold normal-case leading-none tracking-[-0.045em] ${pkg.custom ? "text-[clamp(1.6rem,1.2rem+1.4vw,2.25rem)]" : "text-[clamp(1.9rem,1.4rem+2vw,3.25rem)]"}`}>
        {pkg.priceSuffix === "+" ? formatPrice({ price: pkg.price }, locale) : formatPrice(pkg, locale)}
      </p>
      {worth && (
        <p className="mt-2 text-small">
          <span className="text-ink-soft line-through decoration-1">{t("worth", { amount: money(worth) })}</span>{" "}
          <span className="font-extrabold text-berry">{t("save", { amount: money(worth - pkg.price) })}</span>
        </p>
      )}

      {(pkg.pages || pkg.revisions !== undefined || pkg.timeline) && (
        <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-y border-ink/15 py-4 text-small">
          {pkg.pages && (<div><dt className="opacity-75">{t("pages")}</dt><dd className="font-extrabold">{pkg.pages}</dd></div>)}
          {pkg.revisions !== undefined && (<div><dt className="opacity-75">{t("revisions")}</dt><dd className="font-extrabold">{pkg.revisions}</dd></div>)}
          {pkg.timeline && (<div><dt className="opacity-75">{t("timeline")}</dt><dd className="font-extrabold">{pkg.timeline[locale]}</dd></div>)}
        </dl>
      )}

      <ul className="mt-6 flex-1 space-y-2.5" aria-label={parts ? t("whatsInside") : t("included")}>
        {pkg.includes.map((i) => (
          <li key={i.en} className="flex gap-3">
            <span className={""}><Check on /></span>
            <span>{i[locale]}</span>
          </li>
        ))}
        {pkg.excludes.map((i) => (
          <li key={i.en} className={`flex gap-3 ${"text-ink-soft"}`}>
            <span className={""}><Check on={false} /></span>
            <span><span className="sr-only">{t("notIncluded")}: </span>{i[locale]}</span>
          </li>
        ))}
      </ul>

      {pkg.upgrades && pkg.upgrades.length > 0 && (
        <div className="mt-6 border-t border-ink/15 pt-4 text-small">
          <p className="font-extrabold">{t("upgrades")}</p>
          <p className="mt-1 text-ink-soft">{pkg.upgrades.map((u) => u[locale]).join(" · ")}</p>
        </div>
      )}
      {pkg.note && <p className="mt-4 border-l-4 border-pink pl-3 text-small">{pkg.note[locale]}</p>}

      <ButtonLink
        href={
          quote
            ? { pathname: "/contact", query: { package: pkg.id } }
            : { pathname: "/get-started/[package]", params: { package: pkg.id } }
        }
        variant={featured ? "primary" : "secondary"}
        className="mt-8 w-full"
        aria-label={`${cta}: ${pkg.name[locale]}`}
      >
        {cta}
      </ButtonLink>
    </article>
  );
}
