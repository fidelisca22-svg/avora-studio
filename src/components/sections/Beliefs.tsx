import { getTranslations } from "next-intl/server";
import { StarMark } from "@/components/brand/Logo";

/**
 * "A little about what we believe" — Avora's vision statement.
 * Espresso section: pink grotesk headline (large text, passes contrast),
 * paper body, closing line set large as the takeaway.
 */
export async function Beliefs({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const t = await getTranslations("beliefs");
  const Heading = headingLevel;

  return (
    <section aria-labelledby="beliefs-title" className="bg-ink py-20 text-paper md:py-28 [--heading:var(--color-pink)]">
      <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <p className="font-extrabold text-paper/80">{t("label")}</p>
          <Heading id="beliefs-title" className="mt-4 text-h1">
            {t("title")}
          </Heading>
        </div>

        <div className="max-w-[58ch] space-y-6 text-[1.1875rem] leading-relaxed text-paper/90 lg:pt-12">
          <p className="text-h3 font-extrabold leading-snug text-paper">{t("p1")}</p>
          <p>{t("p2")}</p>
          <p>{t("p3")}</p>
          <p className="flex items-start gap-3 border-t border-paper/20 pt-8 text-h3 font-extrabold leading-snug text-paper">
            <StarMark className="mt-1.5 size-6 shrink-0 text-pink" />
            {t("closing")}
          </p>
        </div>
      </div>
    </section>
  );
}
