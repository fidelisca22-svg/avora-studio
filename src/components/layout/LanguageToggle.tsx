"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const labels = { en: "EN", pt: "PT", es: "ES" } as const;
const names = { en: "English", pt: "Português", es: "Español" } as const;

export function LanguageToggle({ className = "" }: { className?: string }) {
  const t = useTranslations("nav");
  const current = useLocale();
  const pathname = usePathname();
  const params = useParams();

  return (
    <nav aria-label={t("language")} className={className}>
      <ul className="flex items-center rounded-full border-2 border-stone p-0.5">
        {routing.locales.map((locale) => {
          const active = locale === current;
          return (
            <li key={locale}>
              <Link
                // Same page, other language — translated slug resolved by next-intl
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                href={{ pathname, params } as any}
                locale={locale}
                hrefLang={locale}
                lang={locale}
                aria-current={active ? "true" : undefined}
                title={names[locale]}
                className={`flex min-h-10 min-w-11 items-center justify-center rounded-full px-3 text-small font-extrabold transition-colors ${
                  active ? "bg-pink text-ink" : "text-ink hover:text-berry"
                }`}
              >
                <span aria-hidden="true">{labels[locale]}</span>
                <span className="sr-only">{names[locale]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
