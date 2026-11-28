import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { FounderNote } from "@/components/home/FounderNote";
import { Philosophy } from "@/components/home/Philosophy";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/about", titleKey: "pages.story" });
}

// Our Story — Camila's story (same text as the homepage section), then the philosophy behind Avora.
export default async function OurStoryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="flex flex-col gap-3 bg-white p-3 md:gap-5 md:p-5">
      <FounderNote number={1} as="h1" />
      <Philosophy number={2} />
    </div>
  );
}
