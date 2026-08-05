import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border-soft bg-surface/60 p-8 backdrop-blur-sm transition-colors duration-200 hover:border-border-strong",
        className
      )}
    >
      {children}
    </div>
  );
}

export function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-md border border-border-soft bg-white/[0.03] p-6 text-center sm:text-left">
      <div className="font-heading text-3xl font-semibold text-paper sm:text-4xl">{value}</div>
      <div className="mt-1 text-sm text-paper-muted">{label}</div>
    </div>
  );
}
