import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { ServiceIndex } from "@/components/home/ServiceIndex";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/services", titleKey: "pages.services" });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="flex flex-col gap-3 bg-white p-3 md:gap-5 md:p-5">
      <ServiceIndex number={1} as="h1" />
    </div>
  );
}
