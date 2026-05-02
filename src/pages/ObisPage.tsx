import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardHeader } from "../components/ui/Card";
import { DataTable } from "../components/ui/DataTable";
import { PageHeader } from "../components/ui/PageHeader";
import { StatCard } from "../components/ui/StatCard";
import { obisService } from "../services/obisService";
import type { AbsenceRecord, GradeRecord, TranscriptEntry } from "../types";
import { getLocalizedText, isLocale } from "../utils/locale";
import { useParams } from "react-router-dom";

export function ObisPage() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const currentLocale = isLocale(locale) ? locale : "tr";
  const [grades, setGrades] = useState<GradeRecord[]>([]);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [absences, setAbsences] = useState<AbsenceRecord[]>([]);
  const [summary, setSummary] = useState<{
    gpa: number;
    earnedCredits: number;
    selectedCredits: number;
    termStatus: { tr: string; en: string };
  } | null>(null);

  useEffect(() => {
    obisService.getObisOverview().then((overview) => {
      setGrades(overview.grades);
      setTranscript(overview.transcript);
      setAbsences(overview.absences);
      setSummary(overview.registrationSummary);
    });
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={t("obis")}
        title={t("obis")}
        description={t("transcript")}
      />

      {summary ? (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label={t("gpa")} value={summary.gpa.toFixed(2)} detail={t("grades")} />
          <StatCard
            label={t("earnedCredits")}
            value={summary.earnedCredits.toString()}
            detail={t("transcript")}
          />
          <StatCard
            label={t("selectedCredits")}
            value={summary.selectedCredits.toString()}
            detail={t("registration")}
          />
          <StatCard
            label={t("termStatus")}
            value={getLocalizedText(summary.termStatus, currentLocale)}
            detail={t("overview")}
          />
        </section>
      ) : null}

      <section className="space-y-4">
        <Card>
          <CardHeader title={t("grades")} />
          <DataTable
            rows={grades}
            columns={[
              {
                key: "course",
                header: t("courses"),
                render: (row) => (
                  <div>
                    <p className="font-medium">
                      {getLocalizedText(row.courseTitle, currentLocale)}
                    </p>
                    <p className="text-xs text-[var(--muted-soft)]">{row.courseCode}</p>
                  </div>
                ),
              },
              { key: "midterm", header: t("midterm"), render: (row) => row.midterm },
              { key: "final", header: t("finalExam"), render: (row) => row.final },
              { key: "average", header: t("average"), render: (row) => row.average },
              { key: "letter", header: t("letter"), render: (row) => row.letter },
            ]}
          />
        </Card>

        <Card>
          <CardHeader title={t("absences")} />
          <DataTable
            rows={absences}
            columns={[
              {
                key: "course",
                header: t("courses"),
                render: (row) => getLocalizedText(row.courseTitle, currentLocale),
              },
              { key: "courseCode", header: t("courseCode"), render: (row) => row.courseCode },
              { key: "absent", header: t("absences"), render: (row) => row.absentHours },
              { key: "limit", header: "Limit", render: (row) => row.limitHours },
            ]}
          />
        </Card>

        <Card>
          <CardHeader title={t("transcript")} />
          <DataTable
            rows={transcript}
            columns={[
              {
                key: "term",
                header: t("term"),
                render: (row) => getLocalizedText(row.term, currentLocale),
              },
              { key: "code", header: t("courseCode"), render: (row) => row.courseCode },
              {
                key: "title",
                header: t("courses"),
                render: (row) => getLocalizedText(row.courseTitle, currentLocale),
              },
              { key: "credits", header: t("credits"), render: (row) => row.credits },
              { key: "letter", header: t("letter"), render: (row) => row.letter },
            ]}
          />
        </Card>
      </section>
    </div>
  );
}
