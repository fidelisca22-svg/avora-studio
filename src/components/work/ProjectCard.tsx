"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/data/projects";
import { InsetFrame, TexturePlaceholder } from "@/components/editorial/SplitPanel";
import { SectionNumber } from "@/components/editorial/Parens";

/** Portfolio card: screenshot inset on a textured field, index number, name, summary. */
export function ProjectCard({ project, index, texture = "stone" }: { project: Project; index: number; texture?: "stone" | "pink" | "ink" }) {
  const t = useTranslations("ui.work");
  const locale = useLocale() as Locale;

  const inset = project.screenshot ? (
    <Image src={project.screenshot.desktop} alt={`${project.name} website`} width={1440} height={900} className="block h-auto w-full" />
  ) : (
    <div className="grid aspect-[16/10] w-full place-items-center bg-paper p-4 text-center" data-placeholder="screenshot">
      <span className="font-display text-[clamp(1rem,0.8rem+0.8vw,1.5rem)] font-extrabold uppercase tracking-[-0.03em]">{project.name}</span>
    </div>
  );

  return (
    <article className="group">
      <Link href={{ pathname: "/work/[slug]", params: { slug: project.slug } }} className="block focus-visible:outline-offset-4">
        <div className="aspect-[4/3] overflow-hidden">
          <div className="size-full transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.03] motion-reduce:transform-none">
            <InsetFrame background={<TexturePlaceholder variant={texture} />} inset={inset} />
          </div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <p className="text-small font-bold text-ink-soft">{project.industry[locale]}</p>
            <h3 className="mt-1 font-display text-[1.75rem] font-extrabold uppercase leading-none tracking-[-0.04em]">{project.name}</h3>
            <p className="mt-3 max-w-[44ch] text-ink-soft">{project.summary[locale]}</p>
            <span className="link mt-4 inline-block">{t("viewCase")}</span>
          </div>
          <SectionNumber n={index} size="sm" className="mt-1" />
        </div>
      </Link>
    </article>
  );
}
