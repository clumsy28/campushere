import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import { LanguageSwitcher } from "../components/navigation/LanguageSwitcher";
import { ThemeSwitcher } from "../components/navigation/ThemeSwitcher";

export function AuthLayout() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl rounded-[36px] border bg-[var(--panel)] p-4 shadow-[0_20px_60px_rgba(0,0,0,0.08)] backdrop-blur sm:p-8">
        <div className="mb-8 flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted-soft)]">
              Campusphere
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">
              {t("portalTitle")}
            </h1>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
