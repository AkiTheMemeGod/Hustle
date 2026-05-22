import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { NavIcons } from './NavIcons';

const links = [
  { to: '/', label: 'Dashboard', icon: 'dashboard' },
  { to: '/clients', label: 'Clients', icon: 'clients' },
  { to: '/projects', label: 'Projects', icon: 'projects' },
  { to: '/cold-calls', label: 'Cold Calls', icon: 'calls' },
  { to: '/finance', label: 'Finance', icon: 'finance' },
  { to: '/playbook', label: 'Playbook', icon: 'playbook' },
];

const sidebarShell =
  'flex min-h-[100dvh] h-[100dvh] w-[17rem] shrink-0 flex-col border-r border-[color:var(--border)] bg-[color:var(--surface-raised)] p-5 shadow-brand';

const SidebarNav = ({ onNavigate }) => {
  const { logout } = useAuth();
  const { dark, toggleTheme } = useTheme();

  return (
    <>
      <div className="mb-8 shrink-0 px-2">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted">Studio CRM</p>
        <h1 className="font-display text-xl font-semibold tracking-tight text-accent">FreelanceOS</h1>
      </div>
      <nav className="min-h-0 flex-1 space-y-0.5 overflow-y-auto pr-1">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition duration-200 ${
                isActive
                  ? 'bg-[color:color-mix(in_srgb,var(--accent)_18%,transparent)] font-medium text-ink shadow-sm'
                  : 'text-ink-muted hover:bg-[color:color-mix(in_srgb,var(--accent-soft)_14%,transparent)] hover:text-ink'
              }`
            }
          >
            {NavIcons[l.icon]}
            {l.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto shrink-0 space-y-1 border-t border-[color:var(--border)] pt-4">
        <button
          type="button"
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink-muted transition hover:bg-[color:color-mix(in_srgb,var(--accent-soft)_14%,transparent)] hover:text-ink"
        >
          {dark ? NavIcons.sun : NavIcons.moon}
          {dark ? 'Light mode' : 'Dark mode'}
        </button>
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-danger transition hover:bg-[color:color-mix(in_srgb,var(--danger)_12%,transparent)]"
        >
          {NavIcons.logout}
          Sign out
        </button>
      </div>
    </>
  );
};

export const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const closeMobile = () => setMobileOpen?.(false);

  return (
    <>
      {/* Desktop — full viewport height, sticky */}
      <aside className={`sticky top-0 hidden lg:flex ${sidebarShell}`}>
        <SidebarNav />
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[color:color-mix(in_srgb,var(--ink)_35%,transparent)] backdrop-blur-sm lg:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed left-0 top-0 z-50 transition-transform duration-300 ease-out lg:hidden ${sidebarShell} ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <SidebarNav onNavigate={closeMobile} />
      </aside>
    </>
  );
};
