import { useTranslation } from "react-i18next";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import type { Locale } from "../../types";
import { isLocale } from "../../utils/locale";
import { Button } from "../ui/Button";

export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const currentLocale: Locale = isLocale(locale) ? locale : "tr";

  function switchLocale(nextLocale: Locale) {
    if (nextLocale === currentLocale) {
      return;
    }
    const nextPath = location.pathname.replace(`/${currentLocale}`, `/${nextLocale}`);
    navigate(`${nextPath}${location.search}`);
  }

  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-xs uppercase tracking-[0.18em] text-[var(--muted-soft)] sm:block">
        {t("language")}
      </span>
      <div className="flex rounded-2xl border bg-[var(--panel-soft)] p-1">
        {(["tr", "en"] as const).map((item) => (
          <Button
            key={item}
            type="button"
            variant={currentLocale === item ? "primary" : "ghost"}
            className="rounded-xl px-3 py-1.5 text-xs uppercase"
            onClick={() => switchLocale(item)}
          >
            {item}
          </Button>
        ))}
      </div>
    </div>
  );
}
