const iconClass = 'h-[18px] w-[18px] shrink-0';

export const NavIcons = {
  dashboard: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  ),
  clients: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M16 11h5M18.5 8.5v5" />
    </svg>
  ),
  projects: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M4 7h16M4 12h10M4 17h14" />
      <rect x="3" y="4" width="18" height="16" rx="2" />
    </svg>
  ),
  calls: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M6.5 4.5h3l2 5-2.5 1.5a11 11 0 005 5L15.5 13l5 2v3a2 2 0 01-2 2A14 14 0 014 6.5a2 2 0 012-2z" />
    </svg>
  ),
  finance: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M12 3v18M7 8h8a3 3 0 010 6H9a3 3 0 000 6h8" />
    </svg>
  ),
  playbook: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M5 4h10a3 3 0 013 3v14l-5-3-5 3V7a3 3 0 00-3-3z" />
    </svg>
  ),
  sun: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  moon: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M18 14.5A7.5 7.5 0 019.5 6 9 9 0 1018 14.5z" />
    </svg>
  ),
  logout: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M10 17l-5-5 5-5M5 12h11M14 5h3a2 2 0 012 2v10a2 2 0 01-2 2h-3" />
    </svg>
  ),
};
