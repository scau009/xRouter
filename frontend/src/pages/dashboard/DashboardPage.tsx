import { StatCard } from './components/StatCard';
import { StatusChart } from './components/StatusChart';
import { RecentAnomalies } from './components/RecentAnomalies';
import { RecentImports } from './components/RecentImports';

export function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="stats shadow-sm w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Packages"
          value="12,847"
          trend={{ value: 12.5, positive: true }}
          icon={
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 6l7 3.5 7-3.5" />
              <path d="M9.5 17V9.5" />
              <path d="M2 13V5.5a2 2 0 012-2h11a2 2 0 012 2V13a2 2 0 01-2 2H4a2 2 0 01-2-2z" />
            </svg>
          }
        />
        <StatCard
          label="In Transit"
          value="3,421"
          trend={{ value: 8.2, positive: true }}
          icon={
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="6" cy="15" r="2" />
              <circle cx="14" cy="15" r="2" />
              <path d="M8 15h4" />
              <path d="M3 11V6.5a2 2 0 012-2h6l4 4v2.5" />
              <path d="M11 4.5v4h4" />
            </svg>
          }
        />
        <StatCard
          label="Delivered"
          value="8,102"
          trend={{ value: 3.1, positive: true }}
          icon={
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11.5L6.5 15 17 5" />
            </svg>
          }
        />
        <StatCard
          label="Active Anomalies"
          value="23"
          trend={{ value: 5.7, positive: false }}
          icon={
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 3l-7 13.5h14L10 3z" />
              <path d="M10 7.5v4" />
              <circle cx="10" cy="14" r="0.5" fill="currentColor" />
            </svg>
          }
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <StatusChart />
        </div>
        <RecentAnomalies />
      </div>

      <RecentImports />
    </div>
  );
}
