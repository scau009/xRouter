const imports = [
  { id: '1', count: 12, ago: '5 minutes ago' },
  { id: '2', count: 8, ago: '12 minutes ago' },
  { id: '3', count: 25, ago: '1 hour ago' },
  { id: '4', count: 6, ago: '2 hours ago' },
  { id: '5', count: 18, ago: '3 hours ago' },
];

export function RecentImports() {
  return (
    <div className="card card-bordered bg-base-100 shadow-sm">
      <div className="card-body">
        <div className="flex items-center justify-between mb-1">
          <h3 className="card-title text-sm">Recent Imports</h3>
          <span className="text-xs text-base-content/60">Today</span>
        </div>
        <div className="flex flex-col gap-1">
          {imports.map((imp) => (
            <div key={imp.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-base-200 transition-colors">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-7 h-7 rounded-md bg-success/10 text-success">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M6 1.5v7" /><path d="M2.5 5L6 8.5 9.5 5" /><path d="M2 10.5h8" />
                  </svg>
                </span>
                <span className="text-sm font-medium">{imp.count} packages</span>
              </div>
              <span className="text-xs text-base-content/60">{imp.ago}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
