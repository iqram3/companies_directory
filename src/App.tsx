import { useState, useMemo, lazy, Suspense } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { useCompanies } from "./hooks/useCompanies";
import companiesJson from "./api/companies.json";
import type { Company } from "./types";

const FiltersSection = lazy(() => import("./components/FiltersSection"));
const ViewToggleSection = lazy(() => import("./components/ViewToggleSection"));
const CompanyResultsSection = lazy(
  () => import("./components/CompanyResultsSection")
);

type Filters = {
  q?: string;
  industry?: string;
  location?: string;
  sortBy?: "name" | "employees" | "founded";
  sortDir?: "asc" | "desc";
};

export default function App() {
  const [filters, setFilters] = useState<Filters>({});
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  const queryParams = useMemo(
    () => ({
      q: filters.q,
      industry: filters.industry,
      location: filters.location,
      sortBy: filters.sortBy ?? "name",
      sortDir: filters.sortDir ?? "asc",
    }),
    [filters]
  );

  const { loading, error, companies, total, page, perPage, setPage } =
    useCompanies(queryParams);

  const allCompanies: Company[] = companiesJson.companies;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Header />

      <main className="flex-grow px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-20 pb-20 space-y-6 sm:space-y-8">
        <Suspense
          fallback={
            <div className="animate-pulse text-center">Loading filters...</div>
          }
        >
          <FiltersSection
            companies={allCompanies}
            filters={filters}
            setFilters={setFilters}
          />
        </Suspense>

        <Suspense
          fallback={
            <div className="animate-pulse text-center">
              Loading view toggle...
            </div>
          }
        >
          <ViewToggleSection
            total={total}
            viewMode={viewMode}
            setViewMode={setViewMode}
          />
        </Suspense>

        <Suspense
          fallback={
            <div className="animate-pulse text-center">
              Loading companies...
            </div>
          }
        >
          <CompanyResultsSection
            loading={loading}
            error={error}
            companies={companies}
            total={total}
            page={page}
            perPage={perPage}
            setPage={setPage}
            viewMode={viewMode}
          />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
