interface CFPaginationProps {
  current: number;
  total: number;
  pageSize?: number;
  onChange: (page: number) => void;
}

export function CFPagination({ current, total, pageSize = 10, onChange }: CFPaginationProps) {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-1">
      <button
        className="px-2 py-1 text-sm rounded border border-gray-300 disabled:opacity-40 hover:bg-gray-100"
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
      >
        이전
      </button>
      {pages.map((page) => (
        <button
          key={page}
          className={`w-8 h-8 text-sm rounded border transition-colors ${
            page === current
              ? "bg-blue-600 text-white border-blue-600"
              : "border-gray-300 hover:bg-gray-100"
          }`}
          onClick={() => onChange(page)}
        >
          {page}
        </button>
      ))}
      <button
        className="px-2 py-1 text-sm rounded border border-gray-300 disabled:opacity-40 hover:bg-gray-100"
        onClick={() => onChange(current + 1)}
        disabled={current === totalPages}
      >
        다음
      </button>
    </div>
  );
}
