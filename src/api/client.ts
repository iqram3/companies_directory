import companiesData from "./companies.json";
import type { Company } from "../types";

export type QueryParams = {
  page?: number;
  perPage?: number;
  q?: string;
  industry?: string;
  location?: string;
  sortBy?: "name" | "employees" | "founded";
  sortDir?: "asc" | "desc";
};

// A simple client that mimics server-side filtering/pagination
export async function fetchCompanies(params: QueryParams = {}) {
  // Simulate network latency
  await new Promise((r) => setTimeout(r, 300));

  const {
    page = 1,
    perPage = 6,
    q,
    industry,
    location,
    sortBy = "name",
    sortDir = "asc",
  } = params;

  let items: Company[] = companiesData.companies;

  if (q) {
    const token = q.trim().toLowerCase();
    items = items.filter((c) =>
      [c.name, c.industry, c.location, c.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(token)
    );
  }

  if (industry) items = items.filter((c) => c.industry === industry);
  if (location) items = items.filter((c) => c.location === location);

  items = items.sort((a: any, b: any) => {
    const left = a[sortBy] ?? "";
    const right = b[sortBy] ?? "";
    if (left < right) return sortDir === "asc" ? -1 : 1;
    if (left > right) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  const total = items.length;
  const start = (page - 1) * perPage;
  const paged = items.slice(start, start + perPage);

  return {
    data: paged,
    total,
    page,
    perPage,
  };
}
