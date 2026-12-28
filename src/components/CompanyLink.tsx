import type { CSSProperties } from 'react';
import { COMPANIES, type Company } from '@/lib/companies';

/** A company name that links to its site in a new tab; plain text while it has no link. */
export function CompanyLink({ name }: { name: Company }) {
  const company = COMPANIES[name];
  if (!company) return name;

  return (
    <a
      href={company.url}
      className="company-link"
      style={{ '--company-accent': company.accent } as CSSProperties}
      target="_blank"
      rel="noreferrer"
    >
      {name}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}
