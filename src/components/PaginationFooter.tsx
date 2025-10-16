import Pagination from "./Pagination";

interface Props {
  total: number;
  page: number;
  perPage: number;
  setPage: (p: number) => void;
}

export default function PaginationFooter({
  total,
  page,
  perPage,
  setPage,
}: Props) {
  const start = Math.min(total, (page - 1) * perPage + 1);
  const end = Math.min(total, page * perPage);

  return (
    <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
      <Pagination
        page={page}
        perPage={perPage}
        total={total}
        onChange={setPage}
      />
      <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 text-center sm:text-right">
        Showing {start}–{end} of {total}
      </div>
    </div>
  );
}
