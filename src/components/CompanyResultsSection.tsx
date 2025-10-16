import { lazy, Suspense } from "react";
import PaginationFooter from "./PaginationFooter";
import StatusMessage from "./StatusMessage";
import type { Company } from "../types";

const CompanyTable = lazy(() => import("./CompanyTable"));
const CompanyCard = lazy(() => import("./CompanyCard"));

interface Props {
  loading: boolean;
  error: string | null;
  companies: Company[];
  total: number;
  page: number;
  perPage: number;
  setPage: (page: number) => void;
  viewMode: "cards" | "table";
}

export default function CompanyResultsSection({
  loading,
  error,
  companies,
  total,
  page,
  perPage,
  setPage,
  viewMode,
}: Props) {
  if (loading) return <StatusMessage text="Loading companies..." />;
  if (error) return <StatusMessage text={`Error: ${error}`} type="error" />;
  if (companies.length === 0)
    return <StatusMessage text="No companies match your filters." />;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <section aria-live="polite">
        {viewMode === "cards" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {companies.map((c) => (
              <CompanyCard key={c.id} company={c} />
            ))}
          </div>
        ) : (
          <CompanyTable companies={companies} />
        )}

        <PaginationFooter
          total={total}
          page={page}
          perPage={perPage}
          setPage={setPage}
        />
      </section>
    </Suspense>
  );
}
