export interface StatSummary {
  totalPackages: number;
  inTransit: number;
  delivered: number;
  anomalies: number;
}

export interface TimelinessReport {
  channelId: string;
  channelName: string;
  packageCount: number;
  deliveredCount: number;
  avgDeliveryHours: number;
  p50DeliveryHours: number;
  p95DeliveryHours: number;
}
