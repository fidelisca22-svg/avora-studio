"use client";

import { Suspense, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { type PackageCategory } from "@/data/pricing";
import { PackageGrid } from "./PackageGrid";
import { ComparisonTable } from "./ComparisonTable";
import { FeesPanel } from "./FeesPanel";

const CATEGORIES: PackageCategory[] = ["business", "branding", "website", "marketing", "bundle"];

/** Opens the tab named in ?tab= (links from the Services menu). Needs its own Suspense boundary. */
function TabFromQuery({ onTab }: { onTab: (c: PackageCategory) => void }) {
  const q = useSearchParams().get("tab");
  useEffect(() => {
    if (q && (CATEGORIES as string[]).includes(q)) onTab(q as PackageCategory);
  }, [q, onTab]);
  return null;
}

/** Category tabs → cards → comparison → fees. Arrow keys move between tabs. */
export function PricingExplorer({ initial = "business" }: { initial?: PackageCategory }) {
  const t = useTranslations("ui.pricing");
  const ui = useTranslations("ui");
  const [active, setActive] = useState<PackageCategory>(initial);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + CATEGORIES.length) % CATEGORIES.length;
    setActive(CATEGORIES[next]);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <Suspense fallback={null}><TabFromQuery onTab={setActive} /></Suspense>
      {/* Phones: one swipeable row of tabs instead of five stacked rows */}
      <div role="tablist" aria-label={t("tabs")} className="-mx-7 flex gap-2 overflow-x-auto px-7 pb-1 [scrollbar-width:none] sm:-mx-10 sm:px-10 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        {CATEGORIES.map((c, i) => (
          <button
            key={c}
            ref={(el) => { refs.current[i] = el; }}
            role="tab"
            type="button"
            id={`tab-${c}`}
            aria-selected={active === c}
            aria-controls={`panel-${c}`}
            tabIndex={active === c ? 0 : -1}
            onClick={(e) => { setActive(c); e.currentTarget.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); }}
            onKeyDown={(e) => onKey(e, i)}
            className={`min-h-11 shrink-0 whitespace-nowrap rounded-full border-2 px-5 font-extrabold transition-colors ${
              active === c ? "border-pink bg-pink text-ink" : "border-ink/25 hover:border-ink"
            }`}
          >
            {t(c)}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="mt-6 space-y-12 md:mt-10 md:space-y-14">
        <PackageGrid key={active} category={active} />
        {/* The cards already list every feature; the side-by-side table only helps on wider screens. */}
        <div className="max-md:hidden"><ComparisonTable category={active} /></div>
        <FeesPanel category={active} />
      </div>
    </div>
  );
}
