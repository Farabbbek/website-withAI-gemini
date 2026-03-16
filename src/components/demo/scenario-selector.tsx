import { scenarios } from "@/lib/constants";
import { ScenarioKey } from "@/types/chat";
import { cn } from "@/lib/utils";

export function ScenarioSelector({
  value,
  onChange,
}: {
  value: ScenarioKey;
  onChange: (value: ScenarioKey) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
      {scenarios.map((s) => (
        <button
          key={s.key}
          onClick={() => onChange(s.key)}
          className={cn(
            "rounded-xl border px-3 py-2 text-left text-sm transition",
            value === s.key
              ? "border-[var(--surface-border-strong)] bg-[var(--accent)]/24 text-white"
              : "border-[var(--surface-border)] bg-white/6 text-[var(--text-muted)] hover:bg-white/10",
          )}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
