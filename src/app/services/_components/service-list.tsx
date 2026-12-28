'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { setUrlParam, UrlWatcher, useUrlParams } from '@/lib/url-state';

export type ServiceGroup = {
  id: string;
  name: string;
  offices: string;
  items: {
    id: string;
    name: string;
    time?: string;
    free: boolean;
    page?: string;
    // Everything the search looks through, in lowercase.
    text: string;
  }[];
};

export function ServiceSearch() {
  const query = useUrlParams().get('q') ?? '';
  return (
    <>
      <Suspense fallback={null}>
        <UrlWatcher />
      </Suspense>
      <label htmlFor="sq" className="mb-1.5 block text-base font-semibold">
        What do you need?
      </label>
      <input
        id="sq"
        type="search"
        value={query}
        onChange={(e) => setUrlParam('q', e.target.value)}
        placeholder="Try: buwis, aso, trabaho"
        className="text-ink placeholder:text-ink-2 h-[52px] w-full bg-white px-3.5 text-[1.0625rem] font-medium md:px-4 md:text-lg"
      />
    </>
  );
}

export function ServiceList({ groups }: { groups: ServiceGroup[] }) {
  const q = (useUrlParams().get('q') ?? '').trim().toLowerCase();
  const shown = groups
    .map((g) => ({ ...g, items: g.items.filter((s) => s.text.includes(q)) }))
    .filter((g) => g.items.length);
  const count = shown.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="flex flex-col gap-6 lg:gap-12">
      <p role="status" className={q ? 'text-ink-2 -mb-2 lg:-mb-8' : 'sr-only'}>
        {q ? `${count} found for “${q}”` : ''}
      </p>
      {shown.length === 0 ? (
        <div className="border-rule-2 border p-5 md:p-7">
          <h2 className="text-[1.3125rem] leading-tight font-semibold">
            No service matches that word
          </h2>
          <p lang="fil" className="text-ink-2 mt-2">
            Try a simpler word like “buwis”, “aso” or “trabaho”.
          </p>
        </div>
      ) : null}
      {shown.map((g) => (
        <section key={g.id} id={g.id} className="scroll-mt-4">
          <div className="border-ink -mx-[18px] flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 px-[18px] pb-2 md:mx-0 md:px-0 md:pb-3">
            <h2 className="text-[1.375rem] leading-tight font-bold tracking-tight md:text-[1.75rem]">
              {g.name}
            </h2>
            <p className="text-ink-2 text-base">{g.offices}</p>
          </div>
          <ul className="-mx-[18px] grid grid-cols-[repeat(auto-fit,minmax(min(360px,100%),1fr))] gap-x-8 md:mx-0">
            {g.items.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/services/${s.id}`}
                  className="border-rule text-ink hover:bg-navy-tint active:bg-navy-tint flex h-full min-h-15 items-center justify-between gap-4 border-b px-[18px] py-2 md:items-baseline md:px-2 md:py-3.5"
                >
                  <span className="flex min-w-0 flex-col">
                    <span
                      lang="fil"
                      className="text-navy text-[1.0625rem] leading-snug font-semibold md:text-lg"
                    >
                      {s.name}
                    </span>
                    <span className="text-ink-2 text-[0.9375rem]">
                      <span lang="fil">{s.time}</span>
                      {s.free ? (
                        <span className="text-free font-semibold">
                          {s.time ? ' · ' : ''}Free
                        </span>
                      ) : null}
                    </span>
                  </span>
                  {s.page ? (
                    <span className="shrink-0 font-mono text-sm font-medium whitespace-nowrap">
                      p. {s.page}
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
