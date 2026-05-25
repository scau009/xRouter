import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'In Transit', value: 3421, color: '#06b6d4' },
  { name: 'Delivered', value: 8102, color: '#10b981' },
  { name: 'Pending', value: 894, color: '#94a3b8' },
  { name: 'Failed', value: 213, color: '#ef4444' },
  { name: 'Returned', value: 117, color: '#f59e0b' },
  { name: 'Exception', value: 98, color: '#f97316' },
];

export function StatusChart() {
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="card card-bordered bg-base-100 shadow-sm">
      <div className="card-body">
        <h3 className="card-title text-sm">Package Status Distribution</h3>
        <div className="flex flex-col sm:flex-row items-center gap-6 mt-2">
          <div className="shrink-0" style={{ width: 160, height: 160 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%" cy="50%"
                  innerRadius={45} outerRadius={72}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#fff', border: '1px solid #e2e8f0',
                    borderRadius: '8px', fontSize: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  }}
                  itemStyle={{ color: '#0f172a' }}
                  labelStyle={{ color: '#64748b' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-2 flex-1">
            {data.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-base-content/60">{item.name}</span>
                </div>
                <span className="text-base-content/80 font-medium">
                  {((item.value / total) * 100).toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
