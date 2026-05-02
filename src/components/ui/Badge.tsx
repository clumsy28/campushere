import clsx from "clsx";
import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "success" | "warning" | "danger";
}) {
  return (
    <span
      className={clsx(
        "inline-flex rounded-full px-3 py-1 text-xs font-medium",
        tone === "neutral" && "bg-[var(--panel-soft)] text-[var(--muted)]",
        tone === "success" && "bg-stone-800 text-stone-50 dark:bg-stone-100 dark:text-stone-900",
        tone === "warning" && "bg-stone-300 text-stone-900 dark:bg-stone-700 dark:text-stone-50",
        tone === "danger" && "bg-stone-200 text-stone-900 dark:bg-stone-800 dark:text-stone-100",
      )}
    >
      {children}
    </span>
  );
}
