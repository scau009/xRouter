export interface TrackingEvent {
  id: string;
  packageId: string;
  statusCode?: string;
  description?: string;
  location?: string;
  eventTimestamp?: string;
  eventCategory?: string;
  createdAt: string;
}

export type EventCategory =
  | 'NORMAL'
  | 'DELIVERY_ATTEMPT'
  | 'ADDRESS_ISSUE'
  | 'CUSTOMS'
  | 'RETURN'
  | 'DAMAGE'
  | 'OTHER';
