export function QuickActions({
  items,
  onPick,
}: {
  items: string[];
  onPick: (value: string) => void;
}) {
  if (!items.length) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onPick(item)}
          className="rounded-full border border-[var(--surface-border)] bg-white/6 px-3 py-1 text-xs text-[var(--text)] transition hover:border-[var(--surface-border-strong)] hover:bg-[var(--accent)]/16"
        >
          {item}
        </button>
      ))}
    </div>
  );
}
