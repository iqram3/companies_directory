type PaginationProps = {
  page: number;
  perPage: number;
  total: number;
  onChange: (page: number) => void;
};

function getPageNumbers(current: number, total: number) {
  const pages: (number | string)[] = [];
  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i);
  } else {
    if (current > 3) {
      pages.push(1, "...");
    } else {
      for (let i = 1; i <= 3; i++) pages.push(i);
    }
    const start = Math.max(4, current - 1);
    const end = Math.min(total - 3, current + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (current < total - 2) {
      pages.push("...", total);
    } else {
      for (let i = total - 2; i <= total; i++) pages.push(i);
    }
  }
  return pages;
}

export default function Pagination({
  page,
  perPage,
  total,
  onChange,
}: PaginationProps) {
  const totalPages = Math.ceil(total / perPage);
  if (totalPages <= 1) return null;

  const pageNumbers = getPageNumbers(page, totalPages);

  const btnBase =
    "px-3 py-2 rounded-md bg-gray-200 dark:bg-gray-700 text-sm text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-300";
  const btnActive =
    "bg-indigo-600 dark:bg-accent text-white dark:text-gray-900";

  return (
    <nav
      className="flex items-center justify-center gap-2 overflow-x-auto px-2 py-2"
      aria-label="Pagination"
    >
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        tabIndex={page === 1 ? -1 : 0}
        className={`${btnBase} ${
          page === 1 ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        Prev
      </button>

      {pageNumbers.map((num, idx) =>
        typeof num === "number" ? (
          <button
            key={num}
            onClick={() => onChange(num)}
            aria-current={page === num ? "page" : undefined}
            className={`${btnBase} ${page === num ? btnActive : ""}`}
          >
            {num}
          </button>
        ) : (
          <span
            key={`ellipsis-${idx}`}
            className="px-2 text-gray-500 dark:text-gray-400 select-none"
          >
            …
          </span>
        )
      )}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        tabIndex={page === totalPages ? -1 : 0}
        className={`${btnBase} ${
          page === totalPages ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        Next
      </button>
    </nav>
  );
}
