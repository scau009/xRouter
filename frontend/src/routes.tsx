import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { AppLayout } from './components/layout/AppLayout';

const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const PackageListPage = lazy(() => import('./pages/packages/PackageListPage').then((m) => ({ default: m.PackageListPage })));
const PackageImportPage = lazy(() => import('./pages/packages/PackageImportPage').then((m) => ({ default: m.PackageImportPage })));
const PackageDetailPage = lazy(() => import('./pages/package-detail/PackageDetailPage').then((m) => ({ default: m.PackageDetailPage })));
const AnomalyListPage = lazy(() => import('./pages/anomalies/AnomalyListPage').then((m) => ({ default: m.AnomalyListPage })));
const TimelinessPage = lazy(() => import('./pages/timeliness/TimelinessPage').then((m) => ({ default: m.TimelinessPage })));

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-64">
          <svg className="animate-spin text-amber-bright" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="31.4 31.4" />
          </svg>
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      {
        path: 'dashboard',
        element: <SuspenseWrapper><DashboardPage /></SuspenseWrapper>,
      },
      {
        path: 'packages',
        children: [
          { index: true, element: <SuspenseWrapper><PackageListPage /></SuspenseWrapper> },
          { path: 'import', element: <SuspenseWrapper><PackageImportPage /></SuspenseWrapper> },
          { path: ':id', element: <SuspenseWrapper><PackageDetailPage /></SuspenseWrapper> },
        ],
      },
      {
        path: 'anomalies',
        element: <SuspenseWrapper><AnomalyListPage /></SuspenseWrapper>,
      },
      {
        path: 'timeliness',
        element: <SuspenseWrapper><TimelinessPage /></SuspenseWrapper>,
      },
    ],
  },
]);
