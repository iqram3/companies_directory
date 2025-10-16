import React from "react";
import type { Company } from "../types";

const CompanyCard = React.memo(function CompanyCard({
  company,
}: {
  company: Company;
}) {
  return (
    <article
      className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow transition-colors duration-300"
      role="article"
      aria-labelledby={`company-${company.id}-title`}
    >
      <h3
        id={`company-${company.id}-title`}
        className="text-lg font-semibold text-gray-900 dark:text-white"
      >
        {company.name}
      </h3>
      <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
        {company.industry} • {company.location}
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
        {company.description}
      </p>
      <div className="mt-3 text-xs text-gray-700 dark:text-gray-300 flex items-center justify-between">
        <span>{company.employees} employees</span>
        <a
          href={company.website}
          target="_blank"
          rel="noreferrer"
          className="underline text-primary dark:text-accent"
        >
          Website
        </a>
      </div>
    </article>
  );
});
export default CompanyCard;
