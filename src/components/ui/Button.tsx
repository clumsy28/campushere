import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "soft";
};

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-2xl border px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-stone-400/50 disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" &&
          "border-transparent bg-[var(--accent)] text-[var(--accent-contrast)]",
        variant === "soft" && "bg-[var(--panel-soft)] text-[var(--text)]",
        variant === "ghost" &&
          "bg-transparent text-[var(--muted)] hover:bg-[var(--panel-soft)]",
        className,
      )}
      {...props}
    />
  );
}
