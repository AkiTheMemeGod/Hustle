import { btnGhost } from '../utils/ui';

export const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="mt-4 flex items-center justify-between text-sm text-ink-muted dark:text-on-accent/50">
      <span className="tabular-nums">
        Page {page} of {totalPages}
      </span>
      <div className="flex gap-2">
        <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className={`${btnGhost} disabled:opacity-40`}>
          Prev
        </button>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className={`${btnGhost} disabled:opacity-40`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export const paginate = (items, page, perPage = 10) => {
  const list = Array.isArray(items) ? items : [];
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  const start = (page - 1) * perPage;
  return { items: list.slice(start, start + perPage), totalPages };
};
