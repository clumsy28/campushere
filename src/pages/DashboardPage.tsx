import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../app/contexts/AuthContext";
import { Card, CardHeader } from "../components/ui/Card";
import { PageHeader } from "../components/ui/PageHeader";
import { StatCard } from "../components/ui/StatCard";
import { attendanceService } from "../services/attendanceService";
import { cardService } from "../services/cardService";
import { clubsService } from "../services/clubsService";
import { coursesService } from "../services/coursesService";
import type {
  AttendanceRecord,
  CardBalance,
  CardTransaction,
  ClubPost,
  Course,
} from "../types";
import { formatCurrency, formatDateTime } from "../utils/formatters";
import { getLocalizedText, isLocale } from "../utils/locale";

export function DashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { locale } = useParams();
  const currentLocale = isLocale(locale) ? locale : "tr";
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [posts, setPosts] = useState<ClubPost[]>([]);
  const [transactions, setTransactions] = useState<CardTransaction[]>([]);
  const [balance, setBalance] = useState<CardBalance | null>(null);

  useEffect(() => {
    Promise.all([
      attendanceService.getAttendanceRecords(),
      coursesService.getCourses(),
      clubsService.getClubsOverview(),
      cardService.getCardOverview(),
    ]).then(([attendanceData, courseData, clubData, cardData]) => {
      setAttendance(attendanceData);
      setCourses(courseData);
      setPosts(clubData.posts.slice(0, 3));
      setBalance(cardData.balance);
      setTransactions(cardData.transactions.slice(0, 3));
    });
  }, []);

  const latestAttendance = attendance[0];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={t("dashboard")}
        title={`${user?.firstName ?? t("studentFallback")} · ${t("overview")}`}
        description={t("appTagline")}
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("today")}
          value={courses.length.toString()}
          detail={t("courses")}
        />
        <StatCard
          label={t("attendanceStatus")}
          value={latestAttendance ? t(latestAttendance.status) : "-"}
          detail={
            latestAttendance
              ? getLocalizedText(latestAttendance.courseName, currentLocale)
              : t("noData")
          }
        />
        <StatCard
          label={t("currentBalance")}
          value={balance ? formatCurrency(balance.amount, currentLocale) : "-"}
          detail={t("paymentHistory")}
        />
        <StatCard
          label={t("upcomingAnnouncements")}
          value={posts.length.toString()}
          detail={t("clubs")}
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader title={t("quickActions")} />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { key: "attendance", label: t("attendance") },
              { key: "card", label: t("card") },
              { key: "clubs", label: t("clubs") },
              { key: "courses", label: t("courses") },
            ].map((item) => (
              <Link
                key={item.key}
                to={`/${currentLocale}/${item.key}`}
                className="rounded-3xl border bg-[var(--panel-soft)] px-5 py-5 text-sm font-medium transition hover:-translate-y-1"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title={t("attendanceStatus")} />
          {latestAttendance ? (
            <div className="space-y-2 text-sm text-[var(--muted)]">
              <p className="text-lg font-semibold text-[var(--text)]">
                {getLocalizedText(latestAttendance.courseName, currentLocale)}
              </p>
              <p>{formatDateTime(latestAttendance.date, currentLocale)}</p>
              <p>{latestAttendance.instructor}</p>
            </div>
          ) : null}
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title={t("recentActivity")} />
          <div className="space-y-3">
            {transactions.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border bg-[var(--panel-soft)] px-4 py-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{getLocalizedText(item.title, currentLocale)}</p>
                  <p className="text-sm">{formatCurrency(item.amount, currentLocale)}</p>
                </div>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {formatDateTime(item.date, currentLocale)}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title={t("announcements")} />
          <div className="space-y-3">
            {posts.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border bg-[var(--panel-soft)] px-4 py-3"
              >
                <p className="font-medium">{getLocalizedText(item.title, currentLocale)}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {getLocalizedText(item.excerpt, currentLocale)}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
