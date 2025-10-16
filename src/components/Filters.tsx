import { useMemo, memo } from "react";
import type { Company } from "../types";

type FiltersProps = {
  companies: Company[];
  values: {
    q?: string;
    industry?: string;
    location?: string;
    sortBy?: "name" | "employees" | "founded";
    sortDir?: "asc" | "desc";
  };
  onChange: (changes: Partial<FiltersProps["values"]>) => void;
};

function FiltersComponent({ companies, values, onChange }: FiltersProps) {
  const { industries, locations } = useMemo(() => {
    const industrySet = new Set<string>();
    const locationSet = new Set<string>();

    for (const c of companies) {
      if (c.industry) industrySet.add(c.industry);
      if (c.location) locationSet.add(c.location);
    }

    return {
      industries: Array.from(industrySet),
      locations: Array.from(locationSet),
    };
  }, [companies]);

  const inputClass =
    "px-3 py-2 w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300";

  // ✅ Prevent form submit (Enter key reload)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 bg-gray-100 dark:bg-gray-800 p-4 rounded-lg transition-colors duration-300"
      aria-label="Company Filters"
    >
      {/* Search */}
      <div className="flex flex-col">
        <label
          htmlFor="search"
          className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
        >
          Search
        </label>
        <input
          id="search"
          type="text"
          value={values.q || ""}
          onChange={(e) => onChange({ q: e.target.value })}
          placeholder="Company name..."
          className={inputClass}
        />
      </div>

      {/* Industry */}
      <div className="flex flex-col">
        <label
          htmlFor="industry"
          className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
        >
          Industry
        </label>
        <select
          id="industry"
          value={values.industry || ""}
          onChange={(e) => onChange({ industry: e.target.value })}
          className={inputClass}
        >
          <option value="">All</option>
          {industries.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </select>
      </div>

      {/* Location */}
      <div className="flex flex-col">
        <label
          htmlFor="location"
          className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
        >
          Location
        </label>
        <select
          id="location"
          value={values.location || ""}
          onChange={(e) => onChange({ location: e.target.value })}
          className={inputClass}
        >
          <option value="">All</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Sort By */}
      <div className="flex flex-col">
        <label
          htmlFor="sortBy"
          className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
        >
          Sort By
        </label>
        <select
          id="sortBy"
          value={values.sortBy || "name"}
          onChange={(e) =>
            onChange({
              sortBy: e.target.value as FiltersProps["values"]["sortBy"],
            })
          }
          className={inputClass}
        >
          <option value="name">Name</option>
          <option value="employees">Employees</option>
          <option value="founded">Founded</option>
        </select>
      </div>

      {/* Direction */}
      <div className="flex flex-col">
        <label
          htmlFor="sortDir"
          className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
        >
          Direction
        </label>
        <select
          id="sortDir"
          value={values.sortDir || "asc"}
          onChange={(e) =>
            onChange({
              sortDir: e.target.value as FiltersProps["values"]["sortDir"],
            })
          }
          className={inputClass}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
    </form>
  );
}


// ✅ Memoize for performance (prevents re-render unless props change)
const Filters = memo(FiltersComponent);
export default Filters;
