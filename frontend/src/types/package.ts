export interface Package {
  id: string;
  trackingNumber: string;
  accountId: string;
  channelId?: string;
  channelName?: string;
  status: PackageStatus;
  anomalyType?: string;
  anomalyDetail?: string;
  anomalyStatus?: string;
  destinationCountry?: string;
  syncStatus: string;
  importedFrom: string;
  createdAt: string;
  updatedAt: string;
}

export type PackageStatus =
  | 'Pending'
  | 'InTransit'
  | 'Delivered'
  | 'Failed'
  | 'Returned'
  | 'Exception';

export interface PackageListParams {
  status?: string;
  anomalyType?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
  };
}

export interface ImportPayload {
  packages: Array<{
    trackingNumber: string;
    carrier: string;
  }>;
}
