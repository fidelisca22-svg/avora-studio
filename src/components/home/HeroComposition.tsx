"use client";

import { useEffect, useRef } from "react";
import { ParenShape } from "@/components/editorial/Parens";

type Frame = { title: string; tone: string };

/**
 * Hero right side: three layered "browser" frames wrapped in oversized pink
 * parentheses. Frames drift gently toward the pointer on desktop; no motion
 * on touch devices or with reduced motion. Frames show project names until
 * real screenshots are added.
 */
export function HeroComposition({ frames, label }: { frames: Frame[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ok = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if (!ok) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", x.toFixed(3));
        el.style.setProperty("--my", y.toFixed(3));
      });
    };
    const reset = () => { el.style.setProperty("--mx", "0"); el.style.setProperty("--my", "0"); };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", reset);
    return () => { el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", reset); cancelAnimationFrame(raf); };
  }, []);

  const pos = [
    "left-[14%] top-[10%] w-[60%] [--d:10px]",
    "left-[30%] top-[33%] w-[58%] [--d:22px]",
    "left-[18%] top-[57%] w-[54%] [--d:34px]",
  ];

  return (
    <div ref={ref} role="img" aria-label={label} className="relative h-full min-h-[24rem] w-full">
      <ParenShape side="left" className="absolute left-[2%] top-[4%] h-[92%] w-[11%]" />
      <ParenShape side="right" className="absolute right-[2%] top-[4%] h-[92%] w-[11%]" />
      {frames.map((f, i) => (
        <div
          key={f.title}
          className={`absolute ${pos[i]} transition-transform duration-500 ease-[var(--ease-out-soft)]`}
          style={{ transform: "translate3d(calc(var(--mx,0) * var(--d)), calc(var(--my,0) * var(--d)), 0)" }}
          aria-hidden="true"
        >
          <div className="overflow-hidden bg-paper shadow-[0_28px_50px_-28px_rgb(23_23_23/0.45)] ring-1 ring-ink/10">
            <div className="flex items-center gap-1.5 border-b border-ink/10 px-3 py-2">
              <span className="size-2 rounded-full bg-pink" />
              <span className="size-2 rounded-full bg-stone" />
              <span className="size-2 rounded-full bg-stone" />
            </div>
            <div className={`flex aspect-[16/9] items-start p-4 ${f.tone}`}>
              <span className="font-display text-[clamp(0.9rem,0.6rem+0.9vw,1.4rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
                {f.title}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
