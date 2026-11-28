import type { ReactNode } from "react";

/**
 * Edge-to-edge split: a square-cornered visual half and a text half.
 * `visual` is any node — a photo, an InsetFrame, a solid color field.
 */
export function SplitPanel({
  visual,
  children,
  reverse = false,
  tone = "butter",
}: {
  visual: ReactNode;
  children: ReactNode;
  reverse?: boolean;
  tone?: "paper" | "butter" | "ink";
}) {
  const toneClass = { paper: "bg-paper", butter: "bg-butter", ink: "bg-ink text-paper [--heading:var(--color-pink)]" }[tone];
  return (
    <div className={`grid min-h-[28rem] md:grid-cols-2 ${toneClass}`}>
      <div className={`relative min-h-72 overflow-hidden ${reverse ? "md:order-2" : ""}`}>{visual}</div>
      <div className="flex flex-col justify-between gap-10 p-8 md:p-12 lg:p-16">{children}</div>
    </div>
  );
}

/**
 * Image-inside-an-image, from the reference: a framed inset (e.g. a website
 * screenshot) sitting on a larger textured background.
 */
export function InsetFrame({
  background,
  inset,
  position = "center",
  className = "",
}: {
  background: ReactNode;
  inset: ReactNode;
  position?: "center" | "bottom-right";
  className?: string;
}) {
  const pos = position === "center" ? "inset-0 m-auto" : "bottom-[10%] right-[8%]";
  return (
    <div className={`relative size-full ${className}`}>
      <div className="absolute inset-0">{background}</div>
      <div className={`absolute ${pos} h-fit w-[58%] shadow-[0_24px_48px_-20px_rgb(59_42_32/0.55)]`}>{inset}</div>
    </div>
  );
}

/**
 * Stand-in for photography until licensed images are chosen: a flat,
 * on-palette color field, square-edged. Marked data-placeholder="photo".
 */
export function TexturePlaceholder({ variant = "stone", label }: { variant?: "stone" | "pink" | "ink"; label?: string }) {
  const fill = { stone: "bg-stone", pink: "bg-pink", ink: "bg-ink-soft" }[variant];
  return (
    <div
      className={`size-full ${fill}`}
      data-placeholder="photo"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
