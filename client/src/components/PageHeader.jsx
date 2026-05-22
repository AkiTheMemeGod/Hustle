import { btnPrimary } from '../utils/ui';

export const PageHeader = ({ title, subtitle, actionLabel, onAction }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[color:var(--border)] pb-6">
    <div>
      <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>}
    </div>
    {actionLabel && onAction && (
      <button type="button" onClick={onAction} className={btnPrimary}>
        {actionLabel}
      </button>
    )}
  </div>
);
