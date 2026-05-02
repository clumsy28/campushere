import { useTranslation } from "react-i18next";
import { useTheme } from "../../app/contexts/ThemeContext";
import type { ThemeMode } from "../../types";
import { Button } from "../ui/Button";

export function ThemeSwitcher() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-xs uppercase tracking-[0.18em] text-[var(--muted-soft)] sm:block">
        {t("theme")}
      </span>
      <div className="flex rounded-2xl border bg-[var(--panel-soft)] p-1">
        {(["light", "dark", "system"] as ThemeMode[]).map((item) => (
          <Button
            key={item}
            type="button"
            variant={theme === item ? "primary" : "ghost"}
            className="rounded-xl px-3 py-1.5 text-xs"
            onClick={() => setTheme(item)}
          >
            {t(item)}
          </Button>
        ))}
      </div>
    </div>
  );
}
