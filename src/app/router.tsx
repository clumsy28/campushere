import { BrowserRouter, Navigate, Outlet, Route, Routes, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { AuthLayout } from "../layouts/AuthLayout";
import { AppLayout } from "../layouts/AppLayout";
import { AttendancePage } from "../pages/AttendancePage";
import { CardPage } from "../pages/CardPage";
import { ClubsPage } from "../pages/ClubsPage";
import { CoursesPage } from "../pages/CoursesPage";
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { ObisPage } from "../pages/ObisPage";
import { useAuth } from "./contexts/AuthContext";
import { isLocale, supportedLocales } from "../utils/locale";

function LocaleGate() {
  const { locale } = useParams();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (isLocale(locale)) {
      i18n.changeLanguage(locale);
      document.documentElement.lang = locale;
    }
  }, [i18n, locale]);

  if (!isLocale(locale)) {
    return <Navigate to="/tr/login" replace />;
  }

  return <Outlet />;
}

function ProtectedRoute() {
  const { user, loading } = useAuth();
  const { locale = "tr" } = useParams();
  const { t } = useTranslation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-[var(--muted)]">
        {t("protectedRouteLoading")}
      </div>
    );
  }

  if (!user) {
    return <Navigate to={`/${locale}/login`} replace />;
  }

  return <Outlet />;
}

function RootRedirect() {
  const preferred = window.localStorage.getItem("i18nextLng");
  const nextLocale = supportedLocales.includes(preferred as "tr" | "en")
    ? preferred
    : "tr";

  return <Navigate to={`/${nextLocale}/login`} replace />;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path=":locale" element={<LocaleGate />}>
          <Route element={<AuthLayout />}>
            <Route path="login" element={<LoginPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="attendance" element={<AttendancePage />} />
              <Route path="card" element={<CardPage />} />
              <Route path="clubs" element={<ClubsPage />} />
              <Route path="courses" element={<CoursesPage />} />
              <Route path="obis" element={<ObisPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/tr/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
