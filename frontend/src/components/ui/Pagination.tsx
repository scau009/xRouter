interface PaginationProps {
  page: number;
  total: number;
  limit: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, total, limit, onChange }: PaginationProps) {
  const totalPages = Math.ceil(total / limit);
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between mt-4">
      <span className="text-sm text-base-content/60">{total} items total</span>
      <div className="join">
        <button
          className="join-item btn btn-sm"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
        >
          «
        </button>
        {Array.from({ length: Math.min(totalPages, 7) }).map((_, i) => {
          const pageNum = i + 1;
          return (
            <button
              key={i}
              className={`join-item btn btn-sm ${pageNum === page ? 'btn-active' : ''}`}
              onClick={() => onChange(pageNum)}
            >
              {pageNum}
            </button>
          );
        })}
        <button
          className="join-item btn btn-sm"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
        >
          »
        </button>
      </div>
    </div>
  );
}
