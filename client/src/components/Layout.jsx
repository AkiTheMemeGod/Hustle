import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { SplashScreen } from './SplashScreen';

export const Layout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(() => sessionStorage.getItem('splash') === '1');

  useEffect(() => {
    if (showSplash) sessionStorage.removeItem('splash');
  }, [showSplash]);

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <div className="flex min-h-[100dvh] w-full bg-canvas">
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <div className="flex min-h-[100dvh] min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex shrink-0 items-center gap-4 border-b border-[color:var(--border)] bg-[color:color-mix(in_srgb,var(--canvas)_92%,transparent)] px-4 py-3 backdrop-blur-md lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-xl border border-[color:var(--border)] p-2.5 text-ink transition hover:bg-[color:color-mix(in_srgb,var(--accent-soft)_18%,transparent)]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            <span className="font-display text-lg font-semibold text-accent">FreelanceOS</span>
          </header>
          <main className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-7xl animate-fade-in">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </>
  );
};
