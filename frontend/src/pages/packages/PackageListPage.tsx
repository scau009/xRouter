import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Table } from '../../components/ui/Table';
import { Pagination } from '../../components/ui/Pagination';
import { StatusBadge } from '../../components/ui/StatusBadge';
import type { PackageStatus } from '../../types/package';

interface DemoPackage {
  id: string;
  trackingNumber: string;
  status: PackageStatus;
  destinationCountry: string;
  channelName: string;
  updatedAt: string;
  anomalyType?: string;
}

const DEMO_PACKAGES: DemoPackage[] = [
  { id: '1', trackingNumber: 'PKG-001', status: 'InTransit', destinationCountry: 'US', channelName: 'USPS Priority', updatedAt: '2026-05-25T10:30:00Z' },
  { id: '2', trackingNumber: 'PKG-002', status: 'Delivered', destinationCountry: 'DE', channelName: 'DHL Express', updatedAt: '2026-05-25T09:15:00Z' },
  { id: '3', trackingNumber: 'PKG-003', status: 'Pending', destinationCountry: 'GB', channelName: 'Royal Mail', updatedAt: '2026-05-24T22:00:00Z' },
  { id: '4', trackingNumber: 'PKG-004', status: 'InTransit', destinationCountry: 'FR', channelName: 'Colissimo', updatedAt: '2026-05-25T08:45:00Z' },
  { id: '5', trackingNumber: 'PKG-005', status: 'Exception', destinationCountry: 'JP', channelName: 'EMS', updatedAt: '2026-05-25T07:30:00Z', anomalyType: 'OverdueNoUpdate' },
  { id: '6', trackingNumber: 'PKG-006', status: 'Delivered', destinationCountry: 'AU', channelName: 'Australia Post', updatedAt: '2026-05-24T18:00:00Z' },
  { id: '7', trackingNumber: 'PKG-007', status: 'Returned', destinationCountry: 'CN', channelName: 'China Post', updatedAt: '2026-05-24T15:20:00Z' },
  { id: '8', trackingNumber: 'PKG-008', status: 'Failed', destinationCountry: 'BR', channelName: 'Correios', updatedAt: '2026-05-24T14:00:00Z' },
  { id: '9', trackingNumber: 'PKG-009', status: 'InTransit', destinationCountry: 'SG', channelName: 'SingPost', updatedAt: '2026-05-25T06:00:00Z' },
  { id: '10', trackingNumber: 'PKG-010', status: 'Delivered', destinationCountry: 'CA', channelName: 'Canada Post', updatedAt: '2026-05-23T20:30:00Z' },
];

const STATUSES = ['All', 'Pending', 'InTransit', 'Delivered', 'Failed', 'Returned', 'Exception'];

export function PackageListPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filtered = DEMO_PACKAGES.filter((pkg) => {
    if (statusFilter !== 'All' && pkg.status !== statusFilter) return false;
    if (search && !pkg.trackingNumber.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="card card-bordered bg-base-100 shadow-sm p-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <label className="input input-bordered input-sm flex items-center gap-2 flex-1 min-w-[200px] max-w-xs">
            <svg className="w-3.5 h-3.5 text-base-content/60 shrink-0" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="6.5" cy="6.5" r="4" />
              <path d="M9.5 9.5L12 12" />
            </svg>
            <input
              type="text"
              placeholder="Search tracking number..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="grow"
            />
          </label>

          {/* Status filter */}
          <div className="flex items-center gap-1">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => { setStatusFilter(s); setPage(1); }}
                className={`btn btn-sm ${statusFilter === s ? 'btn-primary' : 'btn-ghost'}`}
              >
                {s === 'InTransit' ? 'In Transit' : s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card card-bordered bg-base-100 shadow-sm overflow-hidden">
        <Table
          columns={[
            {
              key: 'trackingNumber',
              header: 'Tracking #',
              render: (pkg: DemoPackage) => (
                <Link
                  to={`/packages/${pkg.id}`}
                  className="font-mono text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  {pkg.trackingNumber}
                </Link>
              ),
            },
            {
              key: 'status',
              header: 'Status',
              render: (pkg: DemoPackage) => (
                <StatusBadge status={pkg.status} type="package" />
              ),
            },
            {
              key: 'anomalyType',
              header: 'Anomaly',
              render: (pkg: DemoPackage) =>
                pkg.anomalyType ? (
                  <StatusBadge status={pkg.anomalyType} type="anomaly" />
                ) : (
                  <span className="text-base-content/60 text-xs">—</span>
                ),
            },
            {
              key: 'destinationCountry',
              header: 'Destination',
              render: (pkg: DemoPackage) => (
                <span className="text-xs text-base-content/80">{pkg.destinationCountry}</span>
              ),
            },
            {
              key: 'channelName',
              header: 'Channel',
              render: (pkg: DemoPackage) => (
                <span className="text-xs text-base-content/60">{pkg.channelName}</span>
              ),
            },
            {
              key: 'updatedAt',
              header: 'Last Update',
              render: (pkg: DemoPackage) => (
                <span className="text-xs text-base-content/60">
                  {new Date(pkg.updatedAt).toLocaleString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              ),
            },
            {
              key: 'actions',
              header: '',
              className: 'w-12',
              render: (pkg: DemoPackage) => (
                <Link
                  to={`/packages/${pkg.id}`}
                  className="flex items-center justify-center w-7 h-7 rounded-md text-base-content/60 hover:text-base-content/80 hover:bg-base-200 transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5.5 3.5L9 7l-3.5 3.5" />
                  </svg>
                </Link>
              ),
            },
          ]}
          data={paged}
          keyExtractor={(pkg) => pkg.id}
          emptyMessage="No packages found matching your filters."
        />
      </div>

      <Pagination page={page} total={total} limit={pageSize} onChange={setPage} />
    </div>
  );
}
