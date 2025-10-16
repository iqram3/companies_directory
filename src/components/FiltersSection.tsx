import { memo, useCallback, useEffect, useState } from "react";
import Filters from "./Filters";
import type { Company } from "../types";

interface Props {
  companies: Company[];
  filters: Record<string, any>;
  setFilters: React.Dispatch<React.SetStateAction<Record<string, any>>>;
}

function FiltersSectionComponent({ companies, filters, setFilters }: Props) {
  const [tempFilters, setTempFilters] = useState(filters);

  // ✅ Debounce search updates
  useEffect(() => {
    const timeout = setTimeout(() => {
      setFilters(tempFilters);
    }, 400); // waits 400ms after typing
    return () => clearTimeout(timeout);
  }, [tempFilters, setFilters]);

  const handleChange = useCallback((changes: Partial<typeof filters>) => {
    setTempFilters((prev) => ({ ...prev, ...changes }));
  }, []);

  return (
    <section className="w-full">
      <Filters
        companies={companies}
        values={tempFilters}
        onChange={handleChange}
      />
    </section>
  );
}

export default memo(FiltersSectionComponent);
