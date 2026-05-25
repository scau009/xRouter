export const PACKAGE_STATUSES = [
  'Pending',
  'InTransit',
  'Delivered',
  'Failed',
  'Returned',
  'Exception',
] as const;

export const ANOMALY_TYPES = [
  'OverdueNoUpdate',
  'TransitTimeout',
  'DeliveryFailed',
  'WeightDeviation',
  'Damaged',
] as const;

export const PAGE_SIZE_OPTIONS = [20, 50, 100] as const;
export const DEFAULT_PAGE_SIZE = 50;
