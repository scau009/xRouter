import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

const PAGE_META: Record<string, { title: string; breadcrumbs: { label: string; href?: string }[] }> = {
  '/dashboard': {
    title: 'Dashboard',
    breadcrumbs: [{ label: 'Dashboard' }],
  },
  '/packages': {
    title: 'Packages',
    breadcrumbs: [{ label: 'Packages' }],
  },
  '/packages/import': {
    title: 'Import Packages',
    breadcrumbs: [{ label: 'Packages', href: '/packages' }, { label: 'Import' }],
  },
  '/anomalies': {
    title: 'Anomalies',
    breadcrumbs: [{ label: 'Anomalies' }],
  },
  '/timeliness': {
    title: 'Timeliness Analysis',
    breadcrumbs: [{ label: 'Timeliness' }],
  },
};

function usePageMeta(pathname: string) {
  if (PAGE_META[pathname]) return PAGE_META[pathname];

  if (pathname.startsWith('/packages/')) {
    return {
      title: 'Package Detail',
      breadcrumbs: [
        { label: 'Packages', href: '/packages' },
        { label: 'Detail' },
      ],
    };
  }

  return { title: 'xRouter', breadcrumbs: [{ label: 'Dashboard' }] };
}

export function AppLayout() {
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const location = useLocation();
  const meta = usePageMeta(location.pathname);

  return (
    <div className="drawer lg:drawer-open lg:h-screen">
      <input id="sidebar-drawer" type="checkbox" className="drawer-toggle" />

      {/* Main content */}
      <div className="drawer-content flex flex-col min-h-screen lg:min-h-0">
        <TopBar title={meta.title} breadcrumbs={meta.breadcrumbs} />
        <main className="flex-1 flex flex-col lg:overflow-y-auto">
          <div className="flex-1 p-4 md:p-6">
            <Outlet />
          </div>
          <div className="px-4 md:px-6 py-3 border-t border-base-300 text-[11px] text-base-content/40 flex items-center gap-4">
            <span>xRouter v0.1.0</span>
            <span className="hidden sm:inline">Cross-Border Logistics Platform</span>
          </div>
        </main>
      </div>

      {/* Sidebar drawer */}
      <div className="drawer-side z-40">
        <label htmlFor="sidebar-drawer" className="drawer-overlay" />
        <Sidebar expanded={sidebarExpanded} onToggle={() => setSidebarExpanded(!sidebarExpanded)} />
      </div>
    </div>
  );
}
