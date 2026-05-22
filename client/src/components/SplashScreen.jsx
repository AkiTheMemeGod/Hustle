import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export const SplashScreen = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 2200);
    const doneTimer = setTimeout(onComplete, 2800);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return createPortal(
    <div
      className={`fixed inset-0 z-[300] flex items-center justify-center transition-opacity duration-500 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-live="polite"
      aria-label="Loading workspace"
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 90% 70% at 50% 20%, color-mix(in srgb, var(--accent-soft) 55%, transparent), transparent 55%),
            radial-gradient(ellipse 60% 50% at 80% 90%, color-mix(in srgb, var(--accent) 35%, transparent), transparent 50%),
            var(--canvas)`,
        }}
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center px-8 text-center">
        <div
          className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-raised)] shadow-brand-lg animate-splash-rise"
          style={{ animationDelay: '0.05s', opacity: 0 }}
        >
          <svg viewBox="0 0 48 48" className="h-11 w-11 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="8" y="10" width="14" height="18" rx="2" />
            <rect x="26" y="10" width="14" height="10" rx="2" />
            <rect x="26" y="24" width="14" height="14" rx="2" />
            <rect x="8" y="32" width="14" height="6" rx="2" />
          </svg>
        </div>

        <p
          className="text-[10px] font-semibold uppercase tracking-[0.28em] text-ink-muted animate-splash-rise"
          style={{ animationDelay: '0.15s', opacity: 0 }}
        >
          Studio CRM
        </p>
        <h1
          className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink animate-splash-rise"
          style={{ animationDelay: '0.25s', opacity: 0 }}
        >
          FreelanceOS
        </h1>
        <p
          className="mt-3 text-sm text-ink-muted animate-splash-rise"
          style={{ animationDelay: '0.35s', opacity: 0 }}
        >
          Preparing your dashboard
        </p>

        <div
          className="mt-10 h-1 w-48 overflow-hidden rounded-full bg-[color:color-mix(in_srgb,var(--accent-soft)_25%,transparent)] animate-splash-rise"
          style={{ animationDelay: '0.45s', opacity: 0 }}
        >
          <div className="h-full rounded-full bg-accent animate-splash-bar" />
        </div>
      </div>
    </div>,
    document.body
  );
};
