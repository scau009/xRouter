import { NavLink, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="6" height="6" rx="1" />
        <rect x="11" y="3" width="6" height="6" rx="1" />
        <rect x="3" y="11" width="6" height="6" rx="1" />
        <rect x="11" y="11" width="6" height="6" rx="1" />
      </svg>
    ),
  },
  {
    to: '/packages',
    label: 'Packages',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6l7 3.5L17 6" />
        <path d="M10 17.5V9.5" />
        <path d="M2.5 13.5V6a2 2 0 012-2h11a2 2 0 012 2v7.5a2 2 0 01-2 2h-11a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    to: '/anomalies',
    label: 'Anomalies',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 2.5L2.5 17.5h15L10 2.5z" />
        <path d="M10 7.5v4" />
        <circle cx="10" cy="14.5" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    to: '/timeliness',
    label: 'Timeliness',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="10" r="7" />
        <path d="M10 6.5V10l2.5 2.5" />
      </svg>
    ),
  },
];

interface SidebarProps {
  expanded: boolean;
  onToggle: () => void;
}

export function Sidebar({ expanded, onToggle }: SidebarProps) {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  return (
    <aside
      className={`relative flex flex-col min-h-screen bg-sidebar-bg border-r border-base-300 transition-[width] duration-200 max-lg:w-56 ${expanded ? 'w-[220px]' : 'w-16'}`}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-base-300">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-content font-semibold text-sm shrink-0">
            x
          </div>
          <span
            className={`font-semibold text-base-content text-base tracking-tight whitespace-nowrap overflow-hidden transition-opacity duration-200 max-lg:opacity-100 ${expanded ? 'opacity-100' : 'opacity-0'}`}
          >
            xRouter
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 px-2 py-4 flex-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.to);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`
                relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                transition-all duration-150 shrink-0
                ${active
                  ? 'text-primary bg-primary/10'
                  : 'text-base-content/60 hover:text-base-content/80 hover:bg-base-200'
                }
              `}
            >
              <span className="shrink-0">{item.icon}</span>
              <span
                className={`whitespace-nowrap transition-opacity duration-200 max-lg:opacity-100 ${expanded ? 'opacity-100' : 'opacity-0'}`}
              >
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </nav>

      {/* Toggle */}
      <div className="px-2 pb-4 max-lg:hidden">
        <button
          onClick={onToggle}
          className="flex items-center justify-center w-full py-2 rounded-lg text-base-content/40 hover:text-base-content/60 hover:bg-base-200 transition-colors"
          title={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {expanded ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 4L6 8l4 4" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 4l4 4-4 4" />
            </svg>
          )}
        </button>
      </div>
    </aside>
  );
}
