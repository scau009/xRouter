import { useState } from 'react';

export function PackageImportPage() {
  const [trackingInput, setTrackingInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate import
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setTrackingInput('');
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* Import form */}
      <div className="card card-bordered bg-base-100 shadow-sm p-6">
        <h2 className="text-sm font-semibold text-base-content mb-1">Import Packages</h2>
        <p className="text-xs text-base-content/60 mb-5">Enter tracking numbers to import into the system.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-base-content/80 mb-1.5">
              Tracking Numbers
            </label>
            <textarea
              value={trackingInput}
              onChange={(e) => setTrackingInput(e.target.value)}
              placeholder="Enter tracking numbers, one per line..."
              rows={6}
              className="textarea textarea-bordered w-full font-mono"
            />
            <p className="text-[11px] text-base-content/60 mt-1.5">
              Enter one tracking number per line, or paste a comma-separated list.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={!trackingInput.trim() || isSubmitting}
              className="btn btn-primary btn-sm"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="2" strokeDasharray="30 10" />
                  </svg>
                  Importing...
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 1.5v7" />
                    <path d="M3.5 5L7 8.5 10.5 5" />
                    <path d="M2 11.5h10" />
                  </svg>
                  Import
                </>
              )}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      {/* Recent imports list */}
      <div className="card card-bordered bg-base-100 shadow-sm p-5">
        <h3 className="text-sm font-semibold text-base-content mb-3">Recent Imports</h3>
        <div className="space-y-2">
          {[
            { batch: 'BATCH-001', count: 12, time: '5 minutes ago', status: 'completed' },
            { batch: 'BATCH-002', count: 8, time: '12 minutes ago', status: 'completed' },
            { batch: 'BATCH-003', count: 25, time: '1 hour ago', status: 'completed' },
          ].map((batch) => (
            <div
              key={batch.batch}
              className="flex items-center justify-between p-2.5 rounded-lg hover:bg-base-200 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success" />
                <div>
                  <span className="text-xs font-medium text-base-content font-mono">{batch.batch}</span>
                  <span className="text-[11px] text-base-content/60 ml-2">{batch.count} packages</span>
                </div>
              </div>
              <span className="text-[11px] text-base-content/60">{batch.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
