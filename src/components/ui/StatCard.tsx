import { Card } from "./Card";

export function StatCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <Card className="space-y-3">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="text-2xl font-semibold tracking-tight">{value}</p>
      <p className="text-sm text-[var(--muted-soft)]">{detail}</p>
    </Card>
  );
}
