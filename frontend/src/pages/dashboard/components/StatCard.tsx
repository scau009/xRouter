import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: { value: number; positive: boolean };
  icon: ReactNode;
}

export function StatCard({ label, value, trend, icon }: StatCardProps) {
  return (
    <div className="stat">
      <div className="stat-figure text-base-content/40">{icon}</div>
      <div className="stat-title">{label}</div>
      <div className="stat-value text-2xl">{value}</div>
      {trend && (
        <div className="stat-desc">
          <span className={trend.positive ? 'text-success' : 'text-error'}>
            {trend.positive ? '↑' : '↓'} {trend.value}%
          </span>{' '}
          vs last week
        </div>
      )}
    </div>
  );
}
