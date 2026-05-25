import { Badge } from './Badge';

interface StatusBadgeProps {
  status: string;
  type?: 'package' | 'anomaly' | 'anomaly-status';
}

function packageVariant(status: string) {
  const map: Record<string, string> = {
    Delivered: 'success',
    InTransit: 'info',
    Pending: 'ghost',
    Failed: 'danger',
    Returned: 'warning',
    Exception: 'danger',
  };
  return map[status] || 'ghost';
}

function anomalyTypeVariant(type: string) {
  const map: Record<string, string> = {
    OverdueNoUpdate: 'warning',
    TransitTimeout: 'warning',
    DeliveryFailed: 'danger',
    WeightDeviation: 'info',
    Damaged: 'danger',
  };
  return map[type] || 'ghost';
}

function anomalyStatusVariant(status: string) {
  const map: Record<string, string> = {
    PENDING: 'danger',
    ACKNOWLEDGED: 'warning',
    RESOLVED: 'success',
    DISMISSED: 'ghost',
  };
  return map[status] || 'ghost';
}

export function StatusBadge({ status, type = 'package' }: StatusBadgeProps) {
  if (type === 'anomaly') {
    return <Badge variant={anomalyTypeVariant(status) as any}>{status}</Badge>;
  }
  if (type === 'anomaly-status') {
    return <Badge variant={anomalyStatusVariant(status) as any}>{status}</Badge>;
  }
  return <Badge variant={packageVariant(status) as any}>{status}</Badge>;
}
