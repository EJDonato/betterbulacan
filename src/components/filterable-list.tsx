'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { TEXT_LINK_CLASS } from '@/lib/site';

export type ListItem = {
  id: string;
  title: string;
  // Internal page (/services/x) or external file; `external` opens it as a plain link.
  href: string;
  external?: boolean;
  lines: string[];
  // Extra words the search should match but the card does not show.
  searchText?: string;
  // Values to filter on, keyed by filter name, e.g. { Category: "Health" }.
  filters: Record<string, string>;
  footer?: { label: string; url: string; note: string };
};

const field =
  'border-rule bg-background text-ink focus-visible:outline-navy min-h-11 w-full border px-3 text-base focus-visible:outline-2';

export function FilterableList({
  items,
  filterNames,
  emptyText,
}: {
  items: ListItem[];
  filterNames: string[];
  emptyText: string;
}) {
  const uid = useId();
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<Record<string, string>>({});

  const options = (name: string) =>
    [...new Set(items.map((i) => i.filters[name]).filter(Boolean))].sort();

  const q = query.trim().toLowerCase();
  const shown = items.filter(
    (i) =>
      (!q ||
        [i.title, ...i.lines, i.searchText ?? '']
          .join(' ')
          .toLowerCase()
          .includes(q)) &&
      filterNames.every((n) => !picked[n] || i.filters[n] === picked[n]),
  );

  return (
    <div>
      <div className="flex flex-wrap gap-4">
        <div className="min-w-0 flex-[2_1_100%] md:flex-[2_1_16rem]">
          <label
            htmlFor={`${uid}-q`}
            className="text-ink text-sm font-semibold"
          >
            Search
          </label>
          <input
            id={`${uid}-q`}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={field}
          />
        </div>
        {filterNames.map((name) => (
          <div
            key={name}
            className="min-w-0 flex-[1_1_100%] md:flex-[1_1_10rem]"
          >
            <label
              htmlFor={`${uid}-${name}`}
              className="text-ink text-sm font-semibold"
            >
              {name}
            </label>
            <select
              id={`${uid}-${name}`}
              value={picked[name] ?? ''}
              onChange={(e) => setPicked({ ...picked, [name]: e.target.value })}
              className={field}
            >
              <option value="">All</option>
              {options(name).map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <p className="text-ink-2 mt-6 text-sm" role="status">
        {shown.length} of {items.length} shown
      </p>

      {shown.length === 0 ? (
        <p className="border-rule bg-paper-2 mt-3 border p-5">{emptyText}</p>
      ) : (
        <ul className="mt-3 grid gap-4">
          {shown.map((i) => (
            <li key={i.id} className="border-rule border p-5">
              <h2 className="text-ink text-lg font-semibold break-words">
                {i.external ? (
                  <a href={i.href} className={TEXT_LINK_CLASS} rel="noreferrer">
                    {i.title}
                  </a>
                ) : (
                  <Link href={i.href} className={TEXT_LINK_CLASS}>
                    {i.title}
                  </Link>
                )}
              </h2>
              {i.lines.map((l, n) => (
                <p key={n} className="text-ink-2 mt-1 break-words">
                  {l}
                </p>
              ))}
              {i.footer ? (
                <p className="text-ink-2 mt-3 flex flex-wrap items-center gap-x-3 text-sm break-words">
                  <span>
                    Source:{' '}
                    <a
                      href={i.footer.url}
                      className={TEXT_LINK_CLASS}
                      rel="noreferrer"
                    >
                      {i.footer.label}
                    </a>
                  </span>
                  <span className="sm:before:mr-3 sm:before:content-['·']">
                    {i.footer.note}
                  </span>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
