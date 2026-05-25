interface TopBarProps {
  title?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export function TopBar({ title, breadcrumbs }: TopBarProps) {
  return (
    <header className="flex items-center justify-between h-16 px-6 border-b border-base-300 bg-base-100">
      {/* Left: mobile hamburger + breadcrumbs + title */}
      <div className="flex items-center gap-3">
        <label htmlFor="sidebar-drawer" className="drawer-button lg:hidden flex items-center justify-center w-8 h-8 rounded-lg text-base-content/60 hover:text-base-content/80 hover:bg-base-200 transition-colors cursor-pointer shrink-0">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 4.5h12" />
            <path d="M3 9h12" />
            <path d="M3 13.5h12" />
          </svg>
        </label>
        <div className="flex flex-col">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-xs text-base-content/60 mb-0.5">
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 2.5L8 6l-3.5 3.5" />
                  </svg>
                )}
                {crumb.href ? (
                  <a href={crumb.href} className="hover:text-base-content/80 transition-colors">{crumb.label}</a>
                ) : (
                  <span className="text-base-content/80 font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {title && (
          <h1 className="text-lg font-semibold text-base-content tracking-tight">{title}</h1>
        )}
      </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <label className="input input-bordered input-sm items-center gap-2 hidden sm:flex">
          <svg className="w-3.5 h-3.5 text-base-content/60" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6.5" cy="6.5" r="4" />
            <path d="M9.5 9.5L12 12" />
          </svg>
          <input type="text" placeholder="Search packages..." className="grow w-48" />
        </label>

        {/* Notifications */}
        <button className="relative flex items-center justify-center w-8 h-8 rounded-lg text-base-content/60 hover:text-base-content/80 hover:bg-base-200 transition-colors">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 2.5a5 5 0 00-5 5v2.5l-1 2h12l-1-2V7.5a5 5 0 00-5-5z" />
            <path d="M6.5 13.5a2.5 2.5 0 005 0" />
          </svg>
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-error" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2 pl-3 border-l border-base-300">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-xs font-semibold">
            OP
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-medium text-base-content">Ops User</p>
            <p className="text-[11px] text-base-content/60">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
