import { NavLink, Outlet, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../app/contexts/AuthContext";
import { LanguageSwitcher } from "../components/navigation/LanguageSwitcher";
import { ThemeSwitcher } from "../components/navigation/ThemeSwitcher";
import { Button } from "../components/ui/Button";
import type { NavItem } from "../types";
import { getLocalizedText } from "../utils/locale";

export function AppLayout() {
  const { t } = useTranslation();
  const { user, signOut } = useAuth();
  const { locale = "tr" } = useParams();
  const navigate = useNavigate();

  const navItems: NavItem[] = [
    { key: "dashboard", path: "dashboard", labelKey: "dashboard" },
    { key: "attendance", path: "attendance", labelKey: "attendance" },
    { key: "card", path: "card", labelKey: "card" },
    { key: "clubs", path: "clubs", labelKey: "clubs" },
    { key: "courses", path: "courses", labelKey: "courses" },
    { key: "obis", path: "obis", labelKey: "obis" },
  ];

  function handleSignOut() {
    signOut();
    navigate(`/${locale}/login`);
  }

  return (
    <div className="min-h-screen px-4 py-4 sm:px-6 sm:py-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl gap-4 lg:grid-cols-[280px_1fr]">
        <aside className="hidden rounded-[32px] border bg-[var(--panel)] p-6 lg:flex lg:flex-col lg:justify-between">
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted-soft)]">
                {user ? getLocalizedText(user.schoolName, locale as "tr" | "en") : "Campusphere"}
              </p>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">Campusphere</h1>
                <p className="mt-2 text-sm text-[var(--muted)]">{t("appTagline")}</p>
              </div>
            </div>

            <nav className="space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.key}
                  to={`/${locale}/${item.path}`}
                  className={({ isActive }) =>
                    `flex rounded-2xl px-4 py-3 text-sm transition ${
                      isActive
                        ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                        : "text-[var(--muted)] hover:bg-[var(--panel-soft)]"
                    }`
                  }
                >
                  {t(item.labelKey)}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <div className="rounded-[24px] border bg-[var(--panel-soft)] p-4">
              <p className="text-sm font-medium">
                {user
                  ? `${user.firstName} ${user.lastName}`
                  : t("studentFallback")}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {user ? user.studentNumber : ""}
              </p>
            </div>
            <div className="space-y-3">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>
            <Button type="button" variant="soft" className="w-full" onClick={handleSignOut}>
              {t("signOut")}
            </Button>
          </div>
        </aside>

        <div className="flex min-h-full flex-col rounded-[32px] border bg-[var(--panel)]">
          <header className="flex items-start justify-between gap-4 border-b px-4 py-4 sm:px-6">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted-soft)]">
                {t("overview")}
              </p>
              <p className="mt-2 text-lg font-semibold">
                {user ? `${t("welcome")}, ${user.firstName}` : "Campusphere"}
              </p>
            </div>
            <div className="flex flex-col items-end gap-3 lg:hidden">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6">
            <Outlet />
          </main>

          <nav className="grid grid-cols-3 gap-2 border-t px-4 py-3 lg:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.key}
                to={`/${locale}/${item.path}`}
                className={({ isActive }) =>
                  `rounded-2xl px-3 py-2 text-center text-xs ${
                    isActive
                      ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                      : "bg-[var(--panel-soft)] text-[var(--muted)]"
                  }`
                }
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
