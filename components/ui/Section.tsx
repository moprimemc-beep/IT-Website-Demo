import { cn } from "@/lib/utils";

type Tone = "deep" | "base" | "surface" | "light";

const toneClasses: Record<Tone, string> = {
  deep: "bg-bg-deep text-paper",
  base: "bg-bg-base text-paper",
  surface: "bg-surface text-paper",
  light: "bg-light text-ink",
};

export function Section({
  children,
  className,
  tone = "base",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: Tone;
  id?: string;
}) {
  return (
    <section id={id} className={cn("relative py-20 sm:py-28", toneClasses[tone], className)}>
      {children}
    </section>
  );
}
