"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { primaryNav, serviceGroups } from "@/data/navigation";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { LanguageToggle } from "./LanguageToggle";
import { site } from "@/data/site";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const servicesId = useId();
  const menuId = useId();

  // Close menus on navigation
  useEffect(() => {
    setServicesOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  // Close the services dropdown on outside click or Escape
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  // Lock scroll + Escape for the mobile menu
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (active: boolean) =>
    `rounded-full px-3 py-2 font-bold transition-colors hover:text-berry ${
      active ? "text-berry" : ""
    }`;

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-stone/40 bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/80">
      <div className="container-site flex h-20 items-center justify-between gap-3 md:gap-6">
        <Link href="/" aria-label={t("home")} className="shrink-0">
          <Logo className="h-12 w-auto md:h-[3.75rem]" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li ref={servicesRef} className="relative">
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls={servicesId}
                onClick={() => setServicesOpen((o) => !o)}
                className={`${linkClass(isActive("/services"))} inline-flex items-center gap-1`}
              >
                {t("services")}
                <svg
                  viewBox="0 0 12 12"
                  className={`size-3 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
              <div
                id={servicesId}
                hidden={!servicesOpen}
                className="absolute left-0 top-full mt-3 w-[22rem] -translate-x-4 rounded-[var(--radius-card)] border border-stone/50 bg-paper p-6 shadow-[0_18px_40px_-18px_rgb(59_42_32/0.35)]"
              >
                <div className="grid gap-6">
                  {serviceGroups.map((group) => (
                    <div key={group.key}>
                      <p className="mb-2 font-sans text-small font-extrabold uppercase tracking-[0.08em] text-berry">{t(group.key)}</p>
                      <ul className="space-y-1">
                        {group.links.map((l) => (
                          <li key={l.key}>
                            <Link href={l.href} className="block rounded-lg py-1.5 font-semibold hover:text-berry">
                              {t(l.key)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link href="/services" className="link mt-5 inline-block text-small">
                  {t("allServices")}
                </Link>
              </div>
            </li>
            {primaryNav.map((l) => (
              <li key={l.key}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={linkClass(isActive(l.href))}
                >
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageToggle />
          <ButtonLink href="/contact" size="md">
            {t("quote")}
          </ButtonLink>
        </div>

        {/* Mobile: quote shortcut + menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
        <ButtonLink href="/contact" size="md" className="max-[359px]:hidden">
          {t("quoteShort")}
        </ButtonLink>
        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink px-4 font-extrabold lg:hidden"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen(true)}
        >
          {t("menu")}
        </button>
        </div>
      </div>
    </header>

      {/* Mobile menu — outside <header>: its backdrop-filter would trap a fixed child */}
      <div
        id={menuId}
        hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label={t("menu")}
        className="fixed inset-0 z-50 flex flex-col bg-paper lg:hidden"
      >
        <div className="container-site flex h-20 items-center justify-between">
          <Logo className="h-12 w-auto md:h-[3.75rem]" />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-4 font-extrabold"
            autoFocus
          >
            {t("closeMenu")}
          </button>
        </div>
        <nav aria-label="Mobile" className="container-site flex-1 overflow-y-auto py-6">
          {serviceGroups.map((group) => (
            <div key={group.key} className="mb-6">
              <p className="mb-2 font-display text-h3">{t(group.key)}</p>
              <ul>
                {group.links.map((l) => (
                  <li key={l.key}>
                    <Link href={l.href} className="block py-2.5 text-lg font-bold">
                      {t(l.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <ul className="border-t border-stone/50 pt-4">
            {primaryNav.map((l) => (
              <li key={l.key}>
                <Link href={l.href} className="block py-2.5 text-lg font-bold">
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>
          <LanguageToggle className="mt-6 inline-block" />
          {(site.email || site.phone) && (
            <address className="mt-8 border-t border-stone pt-6 not-italic">
              {site.email && <a href={`mailto:${site.email}`} className="link block py-1.5">{site.email}</a>}
              {site.phone && <a href={`tel:+1${site.phone.replace(/\D/g, "").replace(/^1/, "")}`} className="link block py-1.5">{site.phone}</a>}
            </address>
          )}
        </nav>
        <div className="container-site border-t border-stone/50 py-4">
          <ButtonLink href="/contact" size="lg" className="w-full">
            {t("quote")}
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
