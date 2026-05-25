export interface Anomaly {
  id: string;
  packageId: string;
  anomalyType: AnomalyType;
  anomalyDetail?: string;
  detectedAt: string;
  resolvedAt?: string;
  resolutionType?: string;
  handlerNote?: string;
}

export type AnomalyType =
  | 'OverdueNoUpdate'
  | 'TransitTimeout'
  | 'DeliveryFailed'
  | 'WeightDeviation'
  | 'Damaged';

export type AnomalyStatus = 'PENDING' | 'ACKNOWLEDGED' | 'RESOLVED' | 'DISMISSED';
