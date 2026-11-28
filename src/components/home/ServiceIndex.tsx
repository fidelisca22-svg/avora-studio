import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { serviceCategories, type ServiceCategory, type ServiceItem } from "@/data/services";
import { formatPrice, getPackage, startingPrice } from "@/data/pricing";
import { SectionNumber } from "@/components/editorial/Parens";
import { ButtonLink } from "@/components/ui/Button";

async function priceLabel(item: ServiceItem, locale: Locale) {
  const t = await getTranslations("home2.services");
  const p = item.price;
  if (p.kind === "package") {
    const pkg = getPackage(p.id);
    if (!pkg) return "";
    return p.from ? `${t("from")} ${formatPrice(pkg, locale)}` : formatPrice(pkg, locale);
  }
  if (p.kind === "from") {
    return `${t("from")} ${formatPrice({ price: startingPrice(p.category, p.monthly), priceSuffix: p.monthly ? "/month" : undefined }, locale)}`;
  }
  if (p.kind === "included") return t("included");
  if (p.kind === "includedBusiness") return t("includedBusiness");
  return t("custom");
}

async function Column({ cat, letter }: { cat: ServiceCategory; letter: string }) {
  const t = await getTranslations("home2.services");
  const locale = (await getLocale()) as Locale;
  const prices = await Promise.all(cat.items.map((i) => priceLabel(i, locale)));
  return (
    <div>
      <h3 className="border-b-2 border-ink pb-4 font-display text-[clamp(1.5rem,1.2rem+1vw,2.25rem)] font-extrabold uppercase tracking-[-0.04em]">
        <Link href={cat.href} className="flex items-baseline gap-3 hover:text-berry">
          <span className="text-berry">{letter}</span> {t(`groups.${cat.key}`)}
        </Link>
      </h3>
      <ul>
        {cat.items.map((item, i) => (
          <li key={item.key} className="border-b border-ink/15">
            <Link href={item.href} className="group grid gap-1 py-5 transition-colors focus-visible:outline-offset-4 sm:grid-cols-[1fr_auto] sm:gap-6">
              <span>
                <span className="block font-display text-[clamp(1.25rem,1rem+0.9vw,1.75rem)] font-extrabold uppercase leading-[1] tracking-[-0.035em] transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transform-none">
                  {t(`items.${item.key}.name`)}
                </span>
                <span className="mt-2 block max-w-[52ch] text-ink-soft md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-300 md:group-hover:max-h-24 md:group-hover:opacity-100 md:group-focus-visible:max-h-24 md:group-focus-visible:opacity-100">
                  {t(`items.${item.key}.desc`)}
                </span>
              </span>
              <span className="text-small font-extrabold text-berry sm:pt-1.5 sm:text-right">{prices[i]}</span>
            </Link>
          </li>
        ))}
      </ul>
      {cat.key === "business" && <p className="mt-4 text-small text-ink-soft">{t("businessNote")}</p>}
    </div>
  );
}

/** Services — five-part editorial index, not cards. */
export async function ServiceIndex({ number, as: H = "h2" }: { number: number; as?: "h1" | "h2" }) {
  const t = await getTranslations("home2.services");
  return (
    <section aria-labelledby="services-index-title" className="mx-auto w-full max-w-[110rem] bg-paper px-7 py-16 ring-1 ring-stone sm:px-10 md:py-24 lg:px-14 xl:px-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <H id="services-index-title" className="text-h1">{t("title")}</H>
        <SectionNumber n={number} size="xl" />
      </div>
      <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-x-20 lg:gap-y-16">
        {serviceCategories.map((cat, i) => <Column key={cat.key} cat={cat} letter={"ABCDE"[i]} />)}
      </div>
      <ButtonLink href="/pricing" variant="secondary" className="mt-12">{t("all")}</ButtonLink>
    </section>
  );
}
