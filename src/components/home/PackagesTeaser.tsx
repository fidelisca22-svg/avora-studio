import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { formatPrice, startingPrice, type PackageCategory } from "@/data/pricing";
import { SectionNumber } from "@/components/editorial/Parens";

const rows: { key: string; cat: PackageCategory }[] = [
  { key: "websites", cat: "website" },
  { key: "marketing", cat: "marketing" },
  { key: "business", cat: "business" },
  { key: "bundles", cat: "bundle" },
];

/** (6) Packages — "from" prices read live from pricing.ts. */
export async function PackagesTeaser({ number }: { number: number }) {
  const t = await getTranslations("home2.packages");
  const locale = (await getLocale()) as Locale;
  return (
    <section aria-labelledby="packages-title" className="mx-auto w-full max-w-[110rem] bg-paper px-7 py-16 ring-1 ring-stone sm:px-10 md:py-24 lg:px-14 xl:px-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="packages-title" className="text-h1">{t("title")}</h2>
        <SectionNumber n={number} size="xl" />
      </div>
      <ul className="mt-12 border-t-2 border-ink">
        {rows.map((r) => (
          <li key={r.key} className="border-b border-ink/15">
            <Link href="/pricing" className="group flex flex-wrap items-baseline justify-between gap-4 py-6">
              <span className="font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.5rem)] font-extrabold uppercase tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transform-none">{t(r.key)}</span>
              <span className="text-[1.1875rem] font-extrabold">
                <span className="text-ink-soft">{t("from")} </span>
                {formatPrice({ price: startingPrice(r.cat), priceSuffix: r.cat === "marketing" ? "/month" : undefined }, locale)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
        <p className="max-w-[56ch] text-ink-soft">{t("note")}</p>
        <Link href="/pricing" className="link">{t("cta")}</Link>
      </div>
    </section>
  );
}
