import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Table } from '../../components/ui/Table';
import { Pagination } from '../../components/ui/Pagination';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Badge } from '../../components/ui/Badge';

interface DemoAnomaly {
  id: string;
  trackingNumber: string;
  anomalyType: string;
  anomalyDetail: string;
  detectedAt: string;
  anomalyStatus: string;
  severity: 'high' | 'medium' | 'low';
}

const DEMO_ANOMALIES: DemoAnomaly[] = [
  { id: '1', trackingNumber: 'PKG-0042', anomalyType: 'OverdueNoUpdate', anomalyDetail: 'No tracking update for 7 days', detectedAt: '2026-05-24T14:30:00Z', anomalyStatus: 'PENDING', severity: 'high' },
  { id: '2', trackingNumber: 'PKG-0088', anomalyType: 'Damaged', anomalyDetail: 'Package reported damaged at sorting center', detectedAt: '2026-05-24T11:15:00Z', anomalyStatus: 'PENDING', severity: 'high' },
  { id: '3', trackingNumber: 'PKG-0156', anomalyType: 'TransitTimeout', anomalyDetail: 'Transit time exceeded 14-day threshold', detectedAt: '2026-05-24T09:45:00Z', anomalyStatus: 'ACKNOWLEDGED', severity: 'medium' },
  { id: '4', trackingNumber: 'PKG-0237', anomalyType: 'DeliveryFailed', anomalyDetail: 'Delivery failed - recipient not home', detectedAt: '2026-05-23T16:20:00Z', anomalyStatus: 'ACKNOWLEDGED', severity: 'medium' },
  { id: '5', trackingNumber: 'PKG-0312', anomalyType: 'WeightDeviation', anomalyDetail: 'Weight differs by 0.3 kg from declared', detectedAt: '2026-05-23T10:00:00Z', anomalyStatus: 'RESOLVED', severity: 'low' },
  { id: '6', trackingNumber: 'PKG-0189', anomalyType: 'OverdueNoUpdate', anomalyDetail: 'No tracking update for 5 days', detectedAt: '2026-05-22T08:00:00Z', anomalyStatus: 'DISMISSED', severity: 'medium' },
];

const TABS = ['All', 'Pending', 'Acknowledged', 'Resolved', 'Dismissed'];

export function AnomalyListPage() {
  const [tab, setTab] = useState('All');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filtered = DEMO_ANOMALIES.filter((a) => {
    if (tab === 'All') return true;
    return a.anomalyStatus === tab.toUpperCase();
  });

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="card card-bordered bg-base-100 shadow-sm p-4">
        <div className="flex items-center gap-1">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setPage(1); }}
              className={`btn btn-sm ${tab === t ? 'btn-primary' : 'btn-ghost'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card card-bordered bg-base-100 shadow-sm overflow-hidden">
        <Table
          columns={[
            {
              key: 'trackingNumber',
              header: 'Package',
              render: (a: DemoAnomaly) => (
                <Link
                  to={`/packages/${a.id}`}
                  className="font-mono text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  {a.trackingNumber}
                </Link>
              ),
            },
            {
              key: 'anomalyType',
              header: 'Type',
              render: (a: DemoAnomaly) => (
                <StatusBadge status={a.anomalyType} type="anomaly" />
              ),
            },
            {
              key: 'anomalyDetail',
              header: 'Detail',
              render: (a: DemoAnomaly) => (
                <span className="text-xs text-base-content/80">{a.anomalyDetail}</span>
              ),
            },
            {
              key: 'severity',
              header: 'Severity',
              render: (a: DemoAnomaly) => {
                const sev = {
                  high: { color: 'danger', label: 'High' },
                  medium: { color: 'warning', label: 'Medium' },
                  low: { color: 'neutral', label: 'Low' },
                }[a.severity];
                return <Badge variant={sev!.color as any}>{sev!.label}</Badge>;
              },
            },
            {
              key: 'anomalyStatus',
              header: 'Status',
              render: (a: DemoAnomaly) => (
                <StatusBadge status={a.anomalyStatus} type="anomaly-status" />
              ),
            },
            {
              key: 'detectedAt',
              header: 'Detected',
              render: (a: DemoAnomaly) => (
                <span className="text-xs text-base-content/60">
                  {new Date(a.detectedAt).toLocaleString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              ),
            },
            {
              key: 'actions',
              header: '',
              className: 'w-12',
              render: (_a: DemoAnomaly) => (
                <button className="flex items-center justify-center w-7 h-7 rounded-md text-base-content/60 hover:text-base-content/80 hover:bg-base-200 transition-colors">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="7" cy="7" r=".5" fill="currentColor" />
                    <circle cx="11" cy="7" r=".5" fill="currentColor" />
                    <circle cx="3" cy="7" r=".5" fill="currentColor" />
                  </svg>
                </button>
              ),
            },
          ]}
          data={paged}
          keyExtractor={(a) => a.id}
          emptyMessage="No anomalies found."
        />
      </div>

      <Pagination page={page} total={total} limit={pageSize} onChange={setPage} />
    </div>
  );
}
