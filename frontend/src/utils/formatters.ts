export function formatDateTime(dateStr?: string): string {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatWeight(grams?: number | null): string {
  if (grams == null) return '-';
  if (grams >= 1000) return `${(grams / 1000).toFixed(2)} kg`;
  return `${grams} g`;
}

export function formatPercentage(pct?: number | null): string {
  if (pct == null) return '-';
  return `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`;
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    Delivered: 'success',
    InTransit: 'info',
    Pending: 'neutral',
    Failed: 'danger',
    Returned: 'warning',
    Exception: 'danger',
  };
  return map[status] || 'neutral';
}

export function anomalyTypeColor(type?: string): string {
  const map: Record<string, string> = {
    OverdueNoUpdate: 'warning',
    TransitTimeout: 'warning',
    DeliveryFailed: 'danger',
    WeightDeviation: 'info',
    Damaged: 'danger',
  };
  return map[type || ''] || 'neutral';
}
