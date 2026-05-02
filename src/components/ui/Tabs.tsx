import clsx from "clsx";

export function Tabs({
  items,
  value,
  onChange,
}: {
  items: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="inline-flex rounded-2xl border bg-[var(--panel-soft)] p-1">
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => onChange(item.value)}
          className={clsx(
            "rounded-xl px-4 py-2 text-sm transition",
            value === item.value
              ? "bg-[var(--panel-strong)] text-[var(--text)] shadow-sm"
              : "text-[var(--muted)]",
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
