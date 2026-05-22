export const ApiError = ({ message, onRetry }) => {
  if (!message) return null;
  return (
    <div className="mb-4 rounded-xl border border-[color:color-mix(in_srgb,var(--danger)_35%,transparent)] bg-[color:color-mix(in_srgb,var(--danger)_8%,transparent)] px-4 py-3 text-sm text-danger">
      <p>{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="mt-2 font-medium text-accent underline-offset-2 hover:underline">
          Retry
        </button>
      )}
    </div>
  );
};
