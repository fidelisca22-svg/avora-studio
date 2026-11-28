import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { site } from "@/data/site";
import { footerCompany, footerLegal, serviceGroups } from "@/data/navigation";
import type { Locale } from "@/i18n/routing";
import { LogoSecondary } from "@/components/brand/Logo";
import { LanguageToggle } from "./LanguageToggle";

export async function Footer() {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const year = new Date().getFullYear();
  const serviceLinks = serviceGroups.flatMap((g) => g.links);

  const heading = "mb-3 font-extrabold text-ink";
  const item = "flex min-h-11 items-center text-ink md:block md:min-h-0 md:py-1 hover:text-berry hover:underline";

  return (
    <footer className="mt-auto bg-butter text-ink">
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-2 md:gap-10 md:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="col-span-2 md:col-span-1">
          <LogoSecondary className="h-20 w-auto" />
          <p className="mt-4 max-w-xs font-display text-h3 leading-snug">{site.tagline[locale]}</p>
          <LanguageToggle className="mt-6 inline-block" />
        </div>

        <nav aria-label={t("footer.servicesHeading")}>
          <p className={heading}>{t("footer.servicesHeading")}</p>
          <ul>
            {serviceLinks.map((l) => (
              <li key={l.key}>
                <Link href={l.href} className={item}>{t(`nav.${l.key}`)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("footer.companyHeading")}>
          <p className={heading}>{t("footer.companyHeading")}</p>
          <ul>
            {footerCompany.map((l) => (
              <li key={l.key}>
                <Link href={l.href} className={item}>{t(`nav.${l.key}`)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-1">
          <p className={heading}>{t("footer.contactHeading")}</p>
          <address className="not-italic">
            <ul>
              {site.email && (
                <li><a href={`mailto:${site.email}`} className={item}>{site.email}</a></li>
              )}
              {site.phone && (
                <li><a href={`tel:+1${site.phone.replace(/\D/g, "").replace(/^1/, "")}`} className={item}>{site.phone}</a></li>
              )}
              {site.whatsapp && (
                <li><a href={`https://wa.me/${site.whatsapp}`} className={item} rel="noopener">WhatsApp</a></li>
              )}
              <li className="py-1 text-ink-soft">{site.serviceArea[locale]}</li>
            </ul>
          </address>
        </div>
      </div>

      <div className="border-t border-ink/15">
        <div className="container-site flex flex-col gap-4 py-6 text-small text-ink-soft lg:flex-row lg:items-start lg:justify-between">
          <p className="max-w-2xl">{t("footer.disclaimer")}</p>
          <ul className="flex flex-wrap gap-x-5">
            {footerLegal.map((l) => (
              <li key={l.key}>
                <Link href={l.href} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-berry lg:min-h-0">{t(`nav.${l.key}`)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="container-site pb-8 text-small text-ink-soft">{t("footer.rights", { year })}</p>
      </div>
    </footer>
  );
}
