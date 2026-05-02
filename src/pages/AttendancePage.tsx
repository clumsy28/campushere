import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { attendanceCodeRegistry } from "../data/mockData";
import { Button } from "../components/ui/Button";
import { Card, CardHeader } from "../components/ui/Card";
import { DataTable } from "../components/ui/DataTable";
import { Input } from "../components/ui/Input";
import { PageHeader } from "../components/ui/PageHeader";
import { attendanceService } from "../services/attendanceService";
import type { AttendanceRecord } from "../types";
import { formatDateTime } from "../utils/formatters";
import { getLocalizedText, isLocale } from "../utils/locale";
import { useParams } from "react-router-dom";

export function AttendancePage() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const currentLocale = isLocale(locale) ? locale : "tr";
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [courseCode, setCourseCode] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedQr, setSelectedQr] = useState(attendanceCodeRegistry[0].qrPayload);
  const [feedback, setFeedback] = useState<AttendanceRecord | null>(null);

  async function refresh() {
    const nextRecords = await attendanceService.getAttendanceRecords();
    setRecords(nextRecords);
  }

  useEffect(() => {
    attendanceService.getAttendanceRecords().then((nextRecords) => {
      setRecords(nextRecords);
    });
  }, []);

  async function handleCodeSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = await attendanceService.submitAttendanceCode(courseCode);
    setFeedback(result);
    setCourseCode("");
    refresh();
  }

  async function handleQrSubmit() {
    const result = await attendanceService.submitAttendanceQr(selectedQr);
    setFeedback(result);
    refresh();
  }

  const filteredRows = records.filter((item) => {
    if (!searchTerm) {
      return true;
    }

    const search = searchTerm.toLowerCase();
    return (
      item.courseCode.toLowerCase().includes(search) ||
      getLocalizedText(item.courseName, currentLocale).toLowerCase().includes(search)
    );
  });

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={t("attendance")}
        title={t("attendance")}
        description={t("attendanceHistory")}
      />

      <section className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader
            title={t("qrAttendance")}
            description={t("mockScanDescription")}
          />
          <div className="space-y-4">
            <select
              value={selectedQr}
              onChange={(event) => setSelectedQr(event.target.value)}
              className="w-full rounded-2xl border bg-[var(--panel-strong)] px-4 py-3"
            >
              {attendanceCodeRegistry.map((item) => (
                <option key={item.qrPayload} value={item.qrPayload}>
                  {item.courseCode} · {item.qrPayload}
                </option>
              ))}
            </select>
            <Button type="button" onClick={handleQrSubmit}>
              {t("mockScan")}
            </Button>
          </div>
        </Card>

        <Card>
          <CardHeader title={t("codeAttendance")} />
          <form className="space-y-4" onSubmit={handleCodeSubmit}>
            <Input
              label={t("courseCode")}
              value={courseCode}
              onChange={(event) => setCourseCode(event.target.value)}
              placeholder="SE201-A1"
            />
            <Button type="submit">{t("submit")}</Button>
          </form>
        </Card>
      </section>

      {feedback ? (
        <Card className="space-y-2">
          <CardHeader title={t("attendanceResult")} />
          <p className="text-lg font-semibold">{getLocalizedText(feedback.courseName, currentLocale)}</p>
          <p className="text-sm text-[var(--muted)]">
            {t(feedback.status)} · {formatDateTime(feedback.date, currentLocale)}
          </p>
        </Card>
      ) : null}

      <div className="max-w-md">
        <Input
          label={t("searchPlaceholder")}
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="SE201"
        />
      </div>

      <DataTable
        rows={filteredRows}
        columns={[
          {
            key: "course",
            header: t("courses"),
            render: (row) => (
              <div>
                <p className="font-medium">
                  {getLocalizedText(row.courseName, currentLocale)}
                </p>
                <p className="text-xs text-[var(--muted-soft)]">{row.courseCode}</p>
              </div>
            ),
          },
          { key: "instructor", header: t("instructor"), render: (row) => row.instructor },
          { key: "date", header: t("date"), render: (row) => formatDateTime(row.date, currentLocale) },
          { key: "method", header: t("method"), render: (row) => row.method.toUpperCase() },
          { key: "status", header: t("status"), render: (row) => t(row.status) },
        ]}
      />
    </div>
  );
}
