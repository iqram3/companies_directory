interface Props {
  total: number;
  viewMode: "cards" | "table";
  setViewMode: (mode: "cards" | "table") => void;
}

export default function ViewToggleSection({
  total,
  viewMode,
  setViewMode,
}: Props) {
  const btnBase =
    "px-3 py-2 min-w-[70px] text-center rounded-md bg-gray-200 dark:bg-gray-700 text-sm text-gray-900 dark:text-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all duration-200";
  const activeClass =
    "bg-indigo-600 dark:bg-accent text-white dark:text-gray-900";

  return (
    <section className="flex flex-wrap items-center justify-between gap-3">
      {/* Reserve stable height to eliminate layout shift */}
      <div
        className="text-sm text-gray-700 dark:text-gray-300 transition-colors duration-300"
        style={{ minHeight: "1.5rem" }}
      >
        {total} results found
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          aria-pressed={viewMode === "cards"}
          onClick={() => setViewMode("cards")}
          className={`${btnBase} ${viewMode === "cards" ? activeClass : ""}`}
        >
          Cards
        </button>

        <button
          type="button"
          aria-pressed={viewMode === "table"}
          onClick={() => setViewMode("table")}
          className={`${btnBase} ${viewMode === "table" ? activeClass : ""}`}
        >
          Table
        </button>
      </div>
    </section>
  );
}
