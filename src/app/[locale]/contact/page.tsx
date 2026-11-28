import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/data/site";
import { getPackage } from "@/data/pricing";
import { SectionNumber } from "@/components/editorial/Parens";
import { ContactForm } from "@/components/forms/ContactForm";

type Props = { params: Promise<{ locale: Locale }>; searchParams: Promise<{ package?: string | string[] }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/contact", titleKey: "pages.contact" });
}

export default async function ContactPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contactPage");
  const sp = await searchParams;
  const pre = [sp.package].flat().filter((id): id is string => Boolean(id && getPackage(id)));
  const hasDetails = Boolean(site.email || site.phone);

  return (
    <div className="flex flex-col gap-3 bg-white p-3 md:gap-5 md:p-5">
      <section aria-labelledby="contact-title" className="mx-auto grid w-full max-w-[110rem] bg-paper ring-1 ring-stone md:grid-cols-[5fr_7fr]">
        <div className="flex min-w-0 flex-col justify-between gap-12 bg-butter p-7 sm:p-10 lg:p-14">
          <div className="[container-type:inline-size]">
            <SectionNumber n={1} size="xl" />
            <h1 id="contact-title" className="mt-8 leading-[0.9] [font-size:min(clamp(2.5rem,1.2rem+5vw,6.5rem),15cqi)]">{t("title")}</h1>
            <p className="mt-8 max-w-[44ch] text-[1.1875rem] leading-relaxed">{t("lead")}</p>
          </div>
          <div>
            <h2 className="mb-4 border-b-2 border-ink pb-3 text-h3 normal-case">{t("detailsTitle")}</h2>
            {hasDetails ? (
              <dl className="space-y-4">
                {site.email && (<div><dt className="text-small font-extrabold text-ink-soft">{t("email")}</dt><dd><a href={`mailto:${site.email}`} className="link tap text-[1.1875rem]">{site.email}</a></dd></div>)}
                {site.phone && (<div><dt className="text-small font-extrabold text-ink-soft">{t("phone")}</dt><dd><a href={`tel:+1${site.phone.replace(/\D/g, "").replace(/^1/, "")}`} className="link tap text-[1.1875rem]">{site.phone}</a></dd></div>)}
                {site.whatsapp && (<div><dt className="text-small font-extrabold text-ink-soft">{t("whatsapp")}</dt><dd><a href={`https://wa.me/${site.whatsapp}`} className="link tap" rel="noopener">WhatsApp</a></dd></div>)}
              </dl>
            ) : (
              <p className="max-w-[44ch] text-ink-soft">{t("detailsPending")}</p>
            )}
            <p className="mt-6 text-small"><span className="font-extrabold">{t("area")}:</span> {site.serviceArea[locale]}</p>
          </div>
        </div>
        <div className="min-w-0 p-7 sm:p-10 lg:p-14">
          <h2 className="mb-8 text-h2">{t("formTitle")}</h2>
          <ContactForm defaultPackages={pre} locale={locale} />
        </div>
      </section>
    </div>
  );
}
