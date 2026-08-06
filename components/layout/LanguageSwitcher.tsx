"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";

function getAlternatePaths(rawPathname: string) {
  // Defensive: normalize away a literal "/en" prefix too, in case a rewrite
  // ever surfaces it to the client instead of the original request path.
  const pathname =
    rawPathname === "/en"
      ? "/"
      : rawPathname.startsWith("/en/")
        ? rawPathname.slice(3)
        : rawPathname;

  const isGerman = pathname === "/de" || pathname.startsWith("/de/");

  if (isGerman) {
    const stripped = pathname.replace(/^\/de/, "");
    return { en: stripped === "" ? "/" : stripped, de: pathname };
  }

  return { en: pathname, de: pathname === "/" ? "/de" : `/de${pathname}` };
}

export function LanguageSwitcher({
  lang,
  label,
  className,
}: {
  lang: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  const { en, de } = getAlternatePaths(pathname);

  const tabClass = (active: boolean) =>
    cn(
      "rounded-full px-2.5 py-1 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
      active ? "bg-primary text-white" : "text-paper-muted hover:text-paper"
    );

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-full border border-border-soft bg-white/[0.03] p-0.5",
        className
      )}
    >
      <Link href={en} aria-current={lang === "en" ? "page" : undefined} className={tabClass(lang === "en")}>
        EN
      </Link>
      <Link href={de} aria-current={lang === "de" ? "page" : undefined} className={tabClass(lang === "de")}>
        DE
      </Link>
    </div>
  );
}
