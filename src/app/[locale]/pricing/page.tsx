import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { SectionNumber } from "@/components/editorial/Parens";
import { Notice } from "@/components/editorial/Notice";
import { FAQ } from "@/components/editorial/FAQ";
import { PricingExplorer } from "@/components/pricing/PricingExplorer";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/pricing", titleKey: "pages.pricing" });
}

// Pricing & Packages — every price comes from src/data/pricing.ts.
export default async function PricingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pricingPage");
  const faq = t.raw("faq") as { q: string; a: string }[];

  return (
    <div className="flex flex-col gap-3 bg-white p-3 md:gap-5 md:p-5">
      <section aria-labelledby="pricing-title" className="mx-auto w-full max-w-[110rem] bg-paper px-7 py-14 ring-1 ring-stone sm:px-10 md:py-20 lg:px-14 xl:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1 id="pricing-title" className="max-w-[12ch] text-[clamp(3rem,1.2rem+6vw,7rem)] leading-[0.86]">{t("title")}</h1>
          <SectionNumber n={1} size="xl" />
        </div>
        <p className="mt-8 max-w-[58ch] text-[1.1875rem] leading-relaxed">{t("lead")}</p>
        <p className="mt-6 max-w-[64ch] border-l-4 border-pink pl-5 text-ink-soft">{t("checkoutNote")}</p>
        <div className="mt-14">
          <PricingExplorer />
        </div>
      </section>

      <section aria-labelledby="pricing-faq" className="mx-auto grid w-full max-w-[110rem] gap-12 bg-butter px-7 py-14 ring-1 ring-stone sm:px-10 md:grid-cols-[5fr_7fr] md:py-20 lg:px-14 xl:px-16">
        <div>
          <SectionNumber n={2} size="xl" />
          <h2 id="pricing-faq" className="mt-6 text-h2">{t("faqTitle")}</h2>
        </div>
        <div className="space-y-10">
          <FAQ items={faq} />
          <Notice title={t("legalTitle")} tone="legal"><p>{t("legal")}</p></Notice>
        </div>
      </section>
    </div>
  );
}
