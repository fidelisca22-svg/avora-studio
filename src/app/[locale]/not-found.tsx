import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  const t = useTranslations("pages");
  return (
    <section className="container-site py-24 md:py-32">
      <h1 className="text-h1">{t("notFound")}</h1>
      <ButtonLink href="/" variant="secondary" className="mt-8">{t("backHome")}</ButtonLink>
    </section>
  );
}
