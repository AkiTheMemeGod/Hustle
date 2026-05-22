const statusStyles = {
  'Not Started': 'bg-[color:color-mix(in_srgb,var(--surface)_80%,var(--canvas))] text-ink-muted border-[color:var(--border)]',
  'In Progress': 'bg-[color:color-mix(in_srgb,var(--accent-soft)_22%,transparent)] text-ink border-[color:var(--border)]',
  'In Review': 'bg-[color:color-mix(in_srgb,var(--accent)_15%,transparent)] text-ink border-[color:var(--border)]',
  Completed: 'bg-[color:color-mix(in_srgb,var(--accent)_25%,transparent)] text-ink border-[color:var(--border)]',
  Cancelled: 'bg-[color:color-mix(in_srgb,var(--danger)_12%,transparent)] text-danger border-[color:color-mix(in_srgb,var(--danger)_30%,transparent)]',
  'On Hold': 'bg-[color:color-mix(in_srgb,var(--accent-soft)_18%,transparent)] text-ink-muted border-[color:var(--border)]',
  Lead: 'bg-[color:color-mix(in_srgb,var(--accent-soft)_20%,transparent)] text-ink border-[color:var(--border)]',
  Prospect: 'bg-[color:color-mix(in_srgb,var(--accent)_12%,transparent)] text-ink border-[color:var(--border)]',
  'Active Client': 'bg-[color:color-mix(in_srgb,var(--accent)_22%,transparent)] text-ink border-[color:var(--border)]',
  'Past Client': 'bg-[color:color-mix(in_srgb,var(--surface)_60%,var(--canvas))] text-ink-muted border-[color:var(--border)]',
  Lost: 'bg-[color:color-mix(in_srgb,var(--danger)_10%,transparent)] text-danger',
  'No Answer': 'bg-[color:color-mix(in_srgb,var(--surface)_60%,var(--canvas))] text-ink-muted',
  'Not Interested': 'bg-[color:color-mix(in_srgb,var(--danger)_10%,transparent)] text-danger',
  'Callback Requested': 'bg-[color:color-mix(in_srgb,var(--accent-soft)_18%,transparent)] text-ink',
  Interested: 'bg-[color:color-mix(in_srgb,var(--accent-soft)_25%,transparent)] text-ink',
  'Converted to Client': 'bg-[color:color-mix(in_srgb,var(--accent)_28%,transparent)] text-ink border border-[color:var(--border)]',
};

export const StatusBadge = ({ status }) => {
  const cls = statusStyles[status] || 'bg-[color:color-mix(in_srgb,var(--surface)_60%,var(--canvas))] text-ink-muted';
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${cls}`}>
      {status}
    </span>
  );
};

export const CurrencyBadge = ({ currency }) => {
  const cls =
    currency === 'INR'
      ? 'border-[color:var(--border)] bg-[color:color-mix(in_srgb,var(--accent)_18%,transparent)] text-ink'
      : 'border-[color:var(--border)] bg-[color:color-mix(in_srgb,var(--accent-soft)_22%,transparent)] text-ink';
  return (
    <span className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold tabular-nums ${cls}`}>
      {currency}
    </span>
  );
};
