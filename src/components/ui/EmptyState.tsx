export function EmptyState({ title }: { title: string }) {
  return (
    <div className="rounded-[28px] border border-dashed bg-[var(--panel-soft)] p-8 text-center text-sm text-[var(--muted)]">
      {title}
    </div>
  );
}
