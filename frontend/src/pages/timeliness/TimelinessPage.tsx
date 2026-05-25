import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const CHANNEL_DATA = [
  { name: 'USPS Priority', avgHours: 72, p50: 68, p95: 120, count: 1240 },
  { name: 'DHL Express', avgHours: 48, p50: 44, p95: 82, count: 890 },
  { name: 'Royal Mail', avgHours: 96, p50: 88, p95: 168, count: 654 },
  { name: 'Colissimo', avgHours: 84, p50: 76, p95: 144, count: 432 },
  { name: 'EMS', avgHours: 60, p50: 56, p95: 108, count: 321 },
  { name: 'Australia Post', avgHours: 108, p50: 96, p95: 192, count: 287 },
];

export function TimelinessPage() {
  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Avg Delivery Time', value: '72h', sub: 'Across all channels' },
          { label: 'P50 (Median)', value: '64h', sub: '50th percentile' },
          { label: 'P95', value: '148h', sub: '95th percentile' },
          { label: 'On-Time Rate', value: '93.2%', sub: 'Within SLA', positive: true },
        ].map((stat) => (
          <div key={stat.label} className="card card-bordered bg-base-100 shadow-sm p-4">
            <p className="text-xs text-base-content/60 mb-1">{stat.label}</p>
            <p className="text-2xl font-semibold text-base-content mb-0.5">{stat.value}</p>
            <p className="text-[11px] text-base-content/60">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="card card-bordered bg-base-100 shadow-sm p-5">
        <h3 className="text-sm font-semibold text-base-content mb-1">Delivery Time by Channel</h3>
        <p className="text-xs text-base-content/60 mb-5">Average, median (P50) and 95th percentile delivery hours</p>
        <div style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={CHANNEL_DATA} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="name"
                tick={{ fill: '#64748b', fontSize: 11 }}
                axisLine={{ stroke: '#e2e8f0' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#64748b', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                unit="h"
              />
              <Tooltip
                contentStyle={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                }}
                itemStyle={{ color: '#0f172a' }}
                labelStyle={{ color: '#64748b' }}
              />
              <Legend
                wrapperStyle={{ fontSize: '11px', color: '#64748b' }}
              />
              <Bar dataKey="avgHours" name="Avg" fill="#2563eb" radius={[3, 3, 0, 0]} />
              <Bar dataKey="p50" name="P50" fill="#06b6d4" radius={[3, 3, 0, 0]} />
              <Bar dataKey="p95" name="P95" fill="#f43f5e" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Channel breakdown table */}
      <div className="card card-bordered bg-base-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-base-300">
          <h3 className="text-sm font-semibold text-base-content">Channel Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Channel</th>
              <th>Packages</th>
              <th>Avg</th>
              <th>P50</th>
              <th>P95</th>
            </tr>
          </thead>
          <tbody>
            {CHANNEL_DATA.map((ch) => (
              <tr key={ch.name}>
                <td>{ch.name}</td>
                <td>{ch.count.toLocaleString()}</td>
                <td>{ch.avgHours}h</td>
                <td>{ch.p50}h</td>
                <td>{ch.p95}h</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
