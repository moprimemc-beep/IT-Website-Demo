"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONTACT, PRIMARY_CTA_HREF } from "@/lib/constants";
import { localizeHref, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/types/dictionary";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export function Navbar({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", onKeyDown);
      };
    }
  }, [menuOpen]);

  const homeHref = localizeHref(lang, "/");
  const ctaHref = localizeHref(lang, PRIMARY_CTA_HREF);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled || menuOpen
            ? "border-b border-border-soft bg-bg-deep/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link
            href={homeHref}
            className="flex items-center gap-2"
            aria-label={lang === "en" ? `${dict.meta.titleSuffix} – Home` : `${dict.meta.titleSuffix} – Startseite`}
          >
            <Image
              src="/logo/nexora-logo-horizontal-white.png"
              alt={dict.meta.titleSuffix}
              width={168}
              height={48}
              priority
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {dict.nav.links.map((link) => {
              const href = localizeHref(lang, link.href);
              return (
                <Link
                  key={link.href}
                  href={href}
                  className={cn(
                    "text-sm font-medium text-paper-muted transition-colors hover:text-paper",
                    pathname === href && "text-paper"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <LanguageSwitcher lang={lang} label={dict.languageSwitcher.label} />
            <a href={CONTACT.phoneHref} className="font-mono text-sm text-paper-muted hover:text-accent">
              {CONTACT.phone}
            </a>
            <Link
              href={ctaHref}
              className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-white transition-all hover:bg-primary-strong hover:shadow-glow-primary"
            >
              {dict.nav.cta}
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border-soft text-paper lg:hidden"
            aria-label={dict.nav.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Menu aria-hidden className="size-5" />
          </button>
        </div>
      </header>

      {/* Rendered as a sibling of <header>, not a child: a backdrop-filter on an
          ancestor creates a new containing block for fixed-position descendants,
          which would shrink this overlay down to the header's own height. */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-50 bg-bg-deep transition-opacity duration-300 lg:hidden",
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex h-18 items-center justify-between px-6">
          <Image
            src="/logo/nexora-logo-horizontal-white.png"
            alt={dict.meta.titleSuffix}
            width={140}
            height={40}
            className="h-8 w-auto"
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setMenuOpen(false)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border-soft text-paper"
            aria-label={dict.nav.menuClose}
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <div className="px-6 pt-2">
          <LanguageSwitcher lang={lang} label={dict.languageSwitcher.label} />
        </div>

        <nav className="flex flex-col gap-1 px-6 py-8" aria-label="Mobile primary">
          {dict.nav.links.map((link) => (
            <Link
              key={link.href}
              href={localizeHref(lang, link.href)}
              className="border-b border-border-soft py-4 font-heading text-2xl font-medium text-paper"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={ctaHref}
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 font-medium text-white"
          >
            {dict.nav.cta}
          </Link>
        </nav>

        <div className="absolute bottom-8 left-6 right-6 flex flex-col gap-1 text-sm text-paper-muted">
          <a href={CONTACT.phoneHref} className="font-mono">{CONTACT.phone}</a>
          <a href={CONTACT.emailHref}>{CONTACT.email}</a>
        </div>
      </div>
    </>
  );
}
