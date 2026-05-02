import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../app/contexts/AuthContext";
import { Button } from "../components/ui/Button";
import { Card, CardHeader } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { getLocalizedText, isLocale } from "../utils/locale";
import { demoStudent } from "../data/mockData";

export function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { locale } = useParams();
  const currentLocale = isLocale(locale) ? locale : "tr";
  const { signIn } = useAuth();
  const [studentNumber, setStudentNumber] = useState(demoStudent.studentNumber);
  const [password, setPassword] = useState(demoStudent.nationalId);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await signIn(studentNumber, password);
      navigate(`/${currentLocale}/dashboard`);
    } catch {
      setError(t("invalidCredentials"));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="rounded-[28px] border bg-[var(--panel-soft)] p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted-soft)]">
          {getLocalizedText(demoStudent.schoolName, currentLocale)}
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("loginTitle")}
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
          {t("loginDescription")}
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Card className="bg-[var(--panel-strong)]">
            <CardHeader title={t("howItWorks")} />
            <p className="text-sm text-[var(--muted)]">{t("demoHint")}</p>
          </Card>
          <Card className="bg-[var(--panel-strong)]">
            <CardHeader title={demoStudent.firstName + " " + demoStudent.lastName} />
            <p className="text-sm text-[var(--muted)]">
              {getLocalizedText(demoStudent.department, currentLocale)}
            </p>
            <p className="mt-2 text-sm text-[var(--muted-soft)]">
              {demoStudent.email}
            </p>
          </Card>
        </div>
      </section>

      <Card className="p-6 sm:p-8">
        <CardHeader
          title={t("signIn")}
          description={getLocalizedText(demoStudent.campus, currentLocale)}
        />
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input
            label={t("studentNumber")}
            value={studentNumber}
            onChange={(event) => setStudentNumber(event.target.value)}
            placeholder="20240001"
          />
          <Input
            label={t("password")}
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="12345678901"
          />
          {error ? (
            <p className="rounded-2xl border bg-[var(--panel-soft)] px-4 py-3 text-sm text-[var(--muted)]">
              {error}
            </p>
          ) : null}
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? `${t("loading")}...` : t("signIn")}
          </Button>
        </form>
      </Card>
    </div>
  );
}
