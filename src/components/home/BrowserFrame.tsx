import Image from "next/image";
import type { ReactNode } from "react";

/** A simple browser window: real screenshot when available, otherwise the project name. */
export function BrowserFrame({ src, alt, title, className = "" }: { src?: string; alt?: string; title: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden bg-paper [container-type:inline-size] shadow-[0_34px_64px_-34px_rgb(23_23_23/0.55)] ring-1 ring-ink/10 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-ink/10 px-3 py-2" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-pink" /><span className="size-2.5 rounded-full bg-stone" /><span className="size-2.5 rounded-full bg-stone" />
      </div>
      {src ? (
        <Image src={src} alt={alt ?? ""} width={1440} height={900} sizes="(min-width: 768px) 50vw, 90vw" className="block aspect-[16/10] w-full object-cover object-top" />
      ) : (
        <div className="flex aspect-[16/10] items-end p-[7cqi]" data-placeholder="screenshot">
          {/* Size follows the frame width, so long names like "Jacksonville" never get cut or split */}
          <span className="font-display font-extrabold uppercase leading-[0.92] tracking-[-0.04em] [hyphens:none] [overflow-wrap:normal] [font-size:min(8.5cqi,3rem)]">{title}</span>
        </div>
      )}
    </div>
  );
}
