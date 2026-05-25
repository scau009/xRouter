import { useParams } from 'react-router-dom';
import { Badge } from '../../components/ui/Badge';
import { StatusBadge } from '../../components/ui/StatusBadge';

interface TrackingEvent {
  id: string;
  status: string;
  description: string;
  location: string;
  timestamp: string;
  category: 'NORMAL' | 'DELIVERY_ATTEMPT' | 'ADDRESS_ISSUE' | 'CUSTOMS' | 'RETURN';
}

const DEMO_EVENTS: TrackingEvent[] = [
  { id: '1', status: 'Delivered', description: 'Package delivered to recipient', location: 'Los Angeles, US', timestamp: '2026-05-25T10:30:00Z', category: 'NORMAL' },
  { id: '2', status: 'Out for Delivery', description: 'Package out for final delivery', location: 'Los Angeles, US', timestamp: '2026-05-25T08:00:00Z', category: 'NORMAL' },
  { id: '3', status: 'Arrived at Hub', description: 'Arrived at delivery hub', location: 'Los Angeles, US', timestamp: '2026-05-24T22:00:00Z', category: 'NORMAL' },
  { id: '4', status: 'Customs Clearance', description: 'Cleared customs', location: 'Los Angeles, US', timestamp: '2026-05-23T14:00:00Z', category: 'CUSTOMS' },
  { id: '5', status: 'Customs Hold', description: 'Held for customs inspection', location: 'Los Angeles, US', timestamp: '2026-05-22T09:00:00Z', category: 'CUSTOMS' },
  { id: '6', status: 'In Transit', description: 'Departed from origin country', location: 'Shanghai, CN', timestamp: '2026-05-20T16:00:00Z', category: 'NORMAL' },
  { id: '7', status: 'Picked Up', description: 'Package picked up by carrier', location: 'Shanghai, CN', timestamp: '2026-05-19T11:00:00Z', category: 'NORMAL' },
  { id: '8', status: 'Label Created', description: 'Shipping label created', location: 'Shanghai, CN', timestamp: '2026-05-18T09:00:00Z', category: 'NORMAL' },
];

const categoryColors: Record<string, string> = {
  NORMAL: 'bg-success',
  DELIVERY_ATTEMPT: 'bg-warning',
  CUSTOMS: 'bg-info',
  RETURN: 'bg-error',
  ADDRESS_ISSUE: 'bg-warning',
};

export function PackageDetailPage() {
  const { id } = useParams();

  return (
    <div className="space-y-6">
      {/* Package info card */}
      <div className="card card-bordered bg-base-100 shadow-sm p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-sm font-medium text-primary">{id || 'PKG-001'}</span>
              <StatusBadge status="InTransit" type="package" />
            </div>
            <p className="text-xs text-base-content/60">Imported 7 days ago via manual import</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn btn-primary btn-sm">
              Refresh Tracking
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-base-300">
          {[
            { label: 'Channel', value: 'USPS Priority' },
            { label: 'Destination', value: 'Los Angeles, CA, US' },
            { label: 'Weight', value: '0.45 kg' },
            { label: 'Est. Delivery', value: 'May 25-28, 2026' },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-[11px] text-base-content/60 mb-0.5">{item.label}</p>
              <p className="text-xs font-medium text-base-content">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tracking Timeline */}
      <div className="card card-bordered bg-base-100 shadow-sm p-5">
        <h3 className="text-sm font-semibold text-base-content mb-4">Tracking Timeline</h3>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-base-300" />

          <div className="space-y-0">
            {DEMO_EVENTS.map((event, i) => (
              <div key={event.id} className="relative flex gap-4 pb-5 last:pb-0">
                {/* Dot */}
                <div className="relative z-10 mt-1">
                  <div className={`w-[22px] h-[22px] rounded-full border-2 border-base-100 flex items-center justify-center ${
                    i === 0 ? 'bg-success/20' : 'bg-base-100'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${categoryColors[event.category]}`} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-medium text-base-content">{event.status}</span>
                    <span className="text-[11px] text-base-content/60">
                      {new Date(event.timestamp).toLocaleString('zh-CN', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    {event.category !== 'NORMAL' && (
                      <Badge variant={event.category === 'CUSTOMS' ? 'info' : 'warning'}>
                        {event.category === 'DELIVERY_ATTEMPT' ? 'Delivery Attempt' :
                         event.category === 'ADDRESS_ISSUE' ? 'Address Issue' :
                         event.category === 'CUSTOMS' ? 'Customs' : event.category}
                      </Badge>
                    )}
                  </div>
                  <p className="text-[11px] text-base-content/60">
                    {event.description}
                    {event.location && <span> &mdash; {event.location}</span>}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
