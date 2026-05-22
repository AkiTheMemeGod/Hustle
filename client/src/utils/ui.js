/** Brand UI tokens — light/dark via CSS variables */

export const inputClass =
  'w-full rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-raised)] px-3 py-2.5 text-sm text-ink shadow-sm transition placeholder:text-ink-muted/55 focus:border-accent focus:outline-none focus:ring-2 focus:ring-[color:color-mix(in_srgb,var(--accent)_22%,transparent)]';

export const btnPrimary =
  'rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-on-accent shadow-brand transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50';

export const btnSecondary =
  'rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-raised)] px-4 py-2.5 text-sm text-ink transition hover:bg-[color:color-mix(in_srgb,var(--accent-soft)_18%,transparent)]';

export const btnGhost =
  'rounded-xl px-3 py-2 text-sm text-ink-muted transition hover:bg-[color:color-mix(in_srgb,var(--accent-soft)_15%,transparent)] hover:text-ink';

export const btnDanger = 'text-danger hover:opacity-80';

export const cardClass = 'panel';

export const tableWrap = 'panel overflow-hidden';

export const pageHeaderClass = 'font-display text-2xl font-semibold tracking-tight text-ink';

export const pageSubClass = 'text-sm text-ink-muted';

export const metricValueClass =
  'mt-1 font-display text-2xl font-semibold tabular-nums tracking-tight text-ink';
