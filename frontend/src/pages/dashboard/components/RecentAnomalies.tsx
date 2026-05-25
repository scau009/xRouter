import { Badge } from '../../../components/ui/Badge';

const anomalies = [
  { id: '1', tn: 'PKG-0042', type: 'OverdueNoUpdate', detail: 'No tracking update for 7 days', time: '2026-05-24T14:30:00Z' },
  { id: '2', tn: 'PKG-0088', type: 'Damaged', detail: 'Package reported damaged at sorting center', time: '2026-05-24T11:15:00Z' },
  { id: '3', tn: 'PKG-0156', type: 'TransitTimeout', detail: 'Transit time exceeded threshold (14 days)', time: '2026-05-24T09:45:00Z' },
  { id: '4', tn: 'PKG-0237', type: 'DeliveryFailed', detail: 'Delivery attempt failed - recipient not home', time: '2026-05-23T16:20:00Z' },
];

export function RecentAnomalies() {
  return (
    <div className="card card-bordered bg-base-100 shadow-sm">
      <div className="card-body">
        <div className="flex items-center justify-between mb-1">
          <h3 className="card-title text-sm">Recent Anomalies</h3>
          <span className="text-xs text-base-content/60">{anomalies.length} active</span>
        </div>
        <div className="flex flex-col gap-1">
          {anomalies.map((a) => (
            <div key={a.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-base-200 transition-colors">
              <div className="shrink-0 mt-1">
                {a.type === 'Damaged' ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#ef4444" strokeWidth="1.5">
                    <path d="M7 1.5L1.5 12h11L7 1.5z" /><circle cx="7" cy="9.5" r="0.5" fill="#ef4444" /><path d="M7 5v3" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#f59e0b" strokeWidth="1.5">
                    <path d="M7 1.5L1.5 12h11L7 1.5z" /><circle cx="7" cy="9.5" r="0.5" fill="#f59e0b" /><path d="M7 5v3" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-medium font-mono">{a.tn}</span>
                  <Badge variant={a.type === 'Damaged' || a.type === 'DeliveryFailed' ? 'danger' : 'warning'}>
                    {a.type}
                  </Badge>
                </div>
                <p className="text-xs text-base-content/60 truncate">{a.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
