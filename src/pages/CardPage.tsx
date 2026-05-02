import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardHeader } from "../components/ui/Card";
import { PageHeader } from "../components/ui/PageHeader";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { DataTable } from "../components/ui/DataTable";
import { cardService } from "../services/cardService";
import type { CardBalance, CardTransaction } from "../types";
import { formatCurrency, formatDateTime } from "../utils/formatters";
import { getLocalizedText, isLocale } from "../utils/locale";
import { useParams } from "react-router-dom";

export function CardPage() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const currentLocale = isLocale(locale) ? locale : "tr";
  const [balance, setBalance] = useState<CardBalance | null>(null);
  const [transactions, setTransactions] = useState<CardTransaction[]>([]);
  const [amount, setAmount] = useState("150");

  async function refresh() {
    const overview = await cardService.getCardOverview();
    setBalance(overview.balance);
    setTransactions(overview.transactions);
  }

  useEffect(() => {
    cardService.getCardOverview().then((overview) => {
      setBalance(overview.balance);
      setTransactions(overview.transactions);
    });
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await cardService.topUpCard(Number(amount));
    refresh();
  }

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={t("card")}
        title={t("card")}
        description={t("paymentHistory")}
      />

      <section className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="space-y-6">
          <CardHeader title={t("currentBalance")} />
          <div className="space-y-2">
            <p className="text-4xl font-semibold">
              {balance ? formatCurrency(balance.amount, currentLocale) : "-"}
            </p>
            <p className="text-sm text-[var(--muted)]">
              {balance?.cardNumber} · {balance ? formatDateTime(balance.updatedAt, currentLocale) : ""}
            </p>
          </div>
        </Card>

        <Card>
          <CardHeader title={t("topUp")} description={t("balanceUpdated")} />
          <form className="grid gap-4 sm:grid-cols-[1fr_auto]" onSubmit={handleSubmit}>
            <Input
              label={t("amount")}
              type="number"
              min="1"
              step="1"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
            <Button type="submit" className="self-end">
              {t("submit")}
            </Button>
          </form>
        </Card>
      </section>

      <DataTable
        rows={transactions}
        columns={[
          {
            key: "title",
            header: t("paymentHistory"),
            render: (row) => (
              <div>
                <p className="font-medium">{getLocalizedText(row.title, currentLocale)}</p>
                <p className="text-xs text-[var(--muted-soft)]">
                  {getLocalizedText(row.location, currentLocale)}
                </p>
              </div>
            ),
          },
          {
            key: "type",
            header: t("status"),
            render: (row) => {
              const typeKey =
                row.type === "topup"
                  ? "topupType"
                  : row.type === "transport"
                    ? "transport"
                    : row.type === "cafeteria"
                      ? "cafeteria"
                      : "printing";
              return t(typeKey);
            },
          },
          {
            key: "amount",
            header: t("amount"),
            render: (row) => formatCurrency(row.amount, currentLocale),
          },
          {
            key: "date",
            header: t("date"),
            render: (row) => formatDateTime(row.date, currentLocale),
          },
        ]}
      />
    </div>
  );
}
