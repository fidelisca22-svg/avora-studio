/**
 * Avora logos — Camila's hand-drawn butterfly + "Avora" signature (Nov 2026),
 * traced to vector from her drawing. Files in /public/brand/:
 *  - avora-logo.svg        near black, slightly bolder line for small sizes (header, footer)
 *  - avora-logo-paper.svg  off-white version for dark backgrounds
 *  - avora-logo-fine.svg   original pen weight, for large uses
 *  - avora-butterfly.svg   butterfly on a pink tile (favicon, avatars)
 * The previous logo files are kept in the same folder, unused.
 */
/* eslint-disable @next/next/no-img-element */
type Tone = "default" | "reverse";
type Props = { className?: string; tone?: Tone; title?: string; priority?: boolean };

const ALT = "Avora Business & Creative Studio";

/** Main logo: butterfly + Avora signature. Header, footer and most uses. */
export function Logo({ className = "", tone = "default", title = ALT, priority = true }: Props) {
  return (
    <img
      src={tone === "reverse" ? "/brand/avora-logo-paper.svg" : "/brand/avora-logo.svg"}
      alt={title}
      width={2553}
      height={1432}
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}

/** Kept for existing call sites: now the same signature logo, not lazy-critical. */
export function LogoSecondary({ className = "", tone = "default", title = ALT }: Props) {
  return <Logo className={className} tone={tone} title={title} priority={false} />;
}

/** Butterfly mark on a pink tile. Favicon, app icon, avatars. */
export function LogoSubmark({ className = "", title = "Avora" }: Omit<Props, "tone">) {
  return <img src="/brand/avora-butterfly.svg" alt={title} width={256} height={256} className={className} />;
}

/** The submark's four-point star on its own, for accents (colored via currentColor). */
export function StarMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="40 40 176 176" className={className} aria-hidden="true" fill="currentColor">
      <path d="M128 40 C140 89 161 111 216 128 C161 145 140 167 128 216 C116 167 95 145 40 128 C95 111 116 89 128 40Z" />
    </svg>
  );
}
