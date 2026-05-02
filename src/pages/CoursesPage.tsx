import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Badge } from "../components/ui/Badge";
import { Card, CardHeader } from "../components/ui/Card";
import { PageHeader } from "../components/ui/PageHeader";
import { coursesService } from "../services/coursesService";
import type { Course } from "../types";
import { formatDateTime } from "../utils/formatters";
import { getLocalizedText, isLocale } from "../utils/locale";
import { useParams } from "react-router-dom";

export function CoursesPage() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const currentLocale = isLocale(locale) ? locale : "tr";
  const [courses, setCourses] = useState<Course[]>([]);
  const [activeCourseId, setActiveCourseId] = useState("");

  useEffect(() => {
    coursesService.getCourses().then((items) => {
      setCourses(items);
      setActiveCourseId(items[0]?.id ?? "");
    });
  }, []);

  const activeCourse = courses.find((course) => course.id === activeCourseId) ?? courses[0];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={t("courses")}
        title={t("courses")}
        description={t("weeks")}
      />

      <section className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          {courses.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() => setActiveCourseId(course.id)}
              className={`w-full rounded-[28px] border p-5 text-left transition ${
                activeCourse?.id === course.id
                  ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                  : "bg-[var(--panel)]"
              }`}
            >
              <p className="text-xs uppercase tracking-[0.18em] opacity-70">
                {course.code}
              </p>
              <p className="mt-2 text-lg font-semibold">
                {getLocalizedText(course.title, currentLocale)}
              </p>
              <p className="mt-2 text-sm opacity-80">{course.instructor}</p>
            </button>
          ))}
        </div>

        {activeCourse ? (
          <div className="space-y-4">
            <Card>
              <CardHeader
                title={getLocalizedText(activeCourse.title, currentLocale)}
                description={`${activeCourse.instructor} · ${getLocalizedText(
                  activeCourse.schedule,
                  currentLocale,
                )}`}
              />
              <p className="text-sm text-[var(--muted)]">
                {t("credits")}: {activeCourse.credits}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeCourse.announcements.map((announcement, index) => (
                  <Badge key={index}>{getLocalizedText(announcement, currentLocale)}</Badge>
                ))}
              </div>
            </Card>

            {activeCourse.weeks.map((week) => (
              <Card key={week.id}>
                <CardHeader
                  title={getLocalizedText(week.title, currentLocale)}
                  description={getLocalizedText(week.summary, currentLocale)}
                />
                <div className="space-y-2">
                  {week.materials.map((material) => (
                    <div
                      key={material.id}
                      className="rounded-2xl border bg-[var(--panel-soft)] px-4 py-3"
                    >
                      <p className="font-medium">
                        {getLocalizedText(material.title, currentLocale)}
                      </p>
                      <p className="mt-1 text-sm text-[var(--muted)] uppercase">
                        {material.type}
                      </p>
                    </div>
                  ))}
                </div>
                {week.liveSession ? (
                  <div className="mt-4 rounded-2xl border bg-[var(--panel-soft)] px-4 py-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium">
                        {getLocalizedText(week.liveSession.title, currentLocale)}
                      </p>
                      <Badge tone={week.liveSession.state === "live" ? "success" : "neutral"}>
                        {t(week.liveSession.state)}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {formatDateTime(week.liveSession.startAt, currentLocale)}
                    </p>
                  </div>
                ) : null}
              </Card>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}
