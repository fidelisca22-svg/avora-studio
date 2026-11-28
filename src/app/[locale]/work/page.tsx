import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { WorkShowcase } from "@/components/home/WorkShowcase";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/work", titleKey: "pages.work" });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="flex flex-col gap-3 bg-white p-3 md:gap-5 md:p-5">
      <WorkShowcase number={1} as="h1" />
    </div>
  );
}
