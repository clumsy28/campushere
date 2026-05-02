import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { isLocale } from "../utils/locale";

export function NotFoundPage() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const currentLocale = isLocale(locale) ? locale : "tr";

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="max-w-lg space-y-4 text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted-soft)]">404</p>
        <h1 className="text-3xl font-semibold">{t("notFoundTitle")}</h1>
        <p className="text-sm text-[var(--muted)]">{t("notFoundDescription")}</p>
        <Link to={`/${currentLocale}/dashboard`}>
          <Button>{t("goDashboard")}</Button>
        </Link>
      </Card>
    </div>
  );
}
