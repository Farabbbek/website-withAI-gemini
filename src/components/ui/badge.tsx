import { cn } from "@/lib/utils";

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[var(--surface-border)] bg-white/6 px-3 py-1 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--surface-border-strong)] hover:bg-[var(--accent)]/15",
        className,
      )}
    >
      {children}
    </span>
  );
}
