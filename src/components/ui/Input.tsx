import clsx from "clsx";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
};

export function Input({ label, hint, className, ...props }: InputProps) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="font-medium text-[var(--muted)]">{label}</span>
      <input
        className={clsx(
          "rounded-2xl border bg-[var(--panel-strong)] px-4 py-3 text-[var(--text)] outline-none ring-0 placeholder:text-[var(--muted-soft)] focus:border-stone-400",
          className,
        )}
        {...props}
      />
      {hint ? <span className="text-xs text-[var(--muted-soft)]">{hint}</span> : null}
    </label>
  );
}
