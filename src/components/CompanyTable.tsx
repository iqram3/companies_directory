import React from "react";
import type { Company } from "../types";

const CompanyTable = React.memo(function CompanyTable({
  companies,
}: {
  companies: Company[];
}) {
  return (
    <div className="overflow-x-auto rounded-lg shadow bg-gray-100 dark:bg-gray-800 transition-colors duration-300">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-200 dark:bg-gray-900">
          <tr>
            <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-200">
              Name
            </th>
            <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-200">
              Industry
            </th>
            <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-200">
              Location
            </th>
            <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-200">
              Employees
            </th>
            <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-200">
              Founded
            </th>
            <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-200">
              Website
            </th>
          </tr>
        </thead>
        <tbody>
          {companies.map((c) => (
            <tr
              key={c.id}
              className="bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-300"
            >
              <td className="px-4 py-2 text-sm text-gray-900 dark:text-gray-100">
                {c.name}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300">
                {c.industry}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300">
                {c.location}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300">
                {c.employees}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300">
                {c.founded}
              </td>
              <td className="px-4 py-2 text-sm">
                <a
                  href={c.website}
                  target="_blank"
                  rel="noreferrer"
                  className="underline text-primary dark:text-accent"
                >
                  Website
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
export default CompanyTable;
