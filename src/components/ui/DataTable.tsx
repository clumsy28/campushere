import type { ReactNode } from "react";
import { Card } from "./Card";

interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
}

export function DataTable<T>({
  columns,
  rows,
}: {
  columns: Column<T>[];
  rows: T[];
}) {
  return (
    <>
      <Card className="hidden overflow-hidden p-0 md:block">
        <table className="min-w-full divide-y">
          <thead className="bg-[var(--panel-soft)]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-5 py-3 text-left text-xs uppercase tracking-[0.18em] text-[var(--muted-soft)]"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-t">
                {columns.map((column) => (
                  <td key={column.key} className="px-5 py-4 text-sm">
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="grid gap-4 md:hidden">
        {rows.map((row, index) => (
          <Card key={index} className="space-y-3">
            {columns.map((column) => (
              <div key={column.key} className="space-y-1">
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted-soft)]">
                  {column.header}
                </p>
                <div className="text-sm">{column.render(row)}</div>
              </div>
            ))}
          </Card>
        ))}
      </div>
    </>
  );
}
