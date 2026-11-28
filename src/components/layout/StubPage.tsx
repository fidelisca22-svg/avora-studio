import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";

/** Temporary page body for routes built in Phases 3–4. */
export async function StubPage({ titleKey }: { titleKey: string }) {
  const t = await getTranslations("pages");
  const nav = await getTranslations("nav");
  return (
    <section className="container-site py-20 md:py-28">
      <h1 className="max-w-3xl text-h1">{t(titleKey)}</h1>
      <p className="mt-6 max-w-[60ch] text-ink-soft">{t("inProgress")}</p>
      <ButtonLink href="/contact" size="lg" className="mt-10">{nav("quote")}</ButtonLink>
    </section>
  );
}
