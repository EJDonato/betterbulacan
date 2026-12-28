'use client';

import Link from 'next/link';
import { Suspense, useState } from 'react';
import type { Hotline, Lgu } from '@/lib/data';
import { telHref } from '@/lib/phone';
import { setUrlParam, UrlWatcher, useUrlParams } from '@/lib/url-state';
import { cn } from '@/lib/utils';
import { BulacanMap } from '@/components/bulacan-map';

export type Town = Pick<
  Lgu,
  'id' | 'name' | 'type' | 'website' | 'better_lgu_url'
> & { hotlines: Pick<Hotline, 'id' | 'name' | 'numbers'>[] };

const kind = (t: Town) => (t.type === 'city' ? 'City' : 'Municipality');

function TownDetails({ town }: { town: Town }) {
  const site = town.better_lgu_url
    ? { href: town.better_lgu_url, label: 'Better LGU portal' }
    : town.website
      ? { href: town.website, label: 'Official website' }
      : null;

  return (
    <>
      {town.hotlines.length ? (
        <dl className="lg:border-rule flex flex-col gap-2 lg:mb-4 lg:gap-0 lg:border-t">
          {town.hotlines.map((h) => (
            <div
              key={h.id}
              className="border-rule-2 lg:border-rule flex flex-wrap items-center justify-between gap-x-4 border bg-white px-4 py-2 lg:border-0 lg:border-b lg:bg-transparent lg:px-0 lg:py-3"
            >
              <dt>{h.name}</dt>
              {h.numbers.map((n) => (
                <dd key={n}>
                  <a
                    href={telHref(n)}
                    className="text-navy flex min-h-11 items-center text-[1.1875rem] font-semibold"
                  >
                    {n}
                  </a>
                </dd>
              ))}
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-ink-2 mb-4">
          No emergency numbers collected yet. In an emergency, call{' '}
          <a href="tel:911" className="text-navy font-semibold underline">
            911
          </a>
          .
        </p>
      )}
      <p className="text-ink-2 my-3 text-base lg:mt-0 lg:mb-4">
        {site ? (
          <a
            href={site.href}
            rel="noreferrer"
            className="text-navy inline-flex min-h-11 items-center underline underline-offset-4"
          >
            {site.label}
          </a>
        ) : (
          'No website found yet'
        )}
      </p>
      <Link
        href={`/lgus/${town.id}`}
        className="bg-navy hover:bg-navy-2 active:bg-navy-2 flex min-h-12 items-center justify-center px-5 font-semibold text-white"
      >
        Open town page
      </Link>
    </>
  );
}

export function TownSearch() {
  const query = useUrlParams().get('q') ?? '';
  return (
    <>
      <Suspense fallback={null}>
        <UrlWatcher />
      </Suspense>
      <label htmlFor="tq" className="mb-1.5 block text-base font-semibold">
        Find your city or town
      </label>
      <input
        id="tq"
        type="search"
        value={query}
        onChange={(e) => setUrlParam('q', e.target.value)}
        placeholder="Try: San"
        className="text-ink placeholder:text-ink-2 h-[52px] w-full bg-white px-3.5 text-[1.0625rem] font-medium md:px-4 md:text-lg"
      />
    </>
  );
}

export function TownBrowser({ towns }: { towns: Town[] }) {
  const [selected, setSelected] = useState(
    towns.find((t) => t.id === 'city-of-malolos')?.id ?? towns[0]?.id,
  );
  // Phones show the list or the map, not both.
  const [view, setView] = useState<'list' | 'map'>('list');

  const q = (useUrlParams().get('q') ?? '').trim().toLowerCase();
  const shown = towns.filter((t) => t.name.toLowerCase().includes(q));
  const town = towns.find((t) => t.id === selected);

  return (
    <>
      <div className="mx-auto w-full max-w-[1328px] px-[18px] pt-[18px] md:px-6 lg:flex lg:items-start lg:gap-10 lg:pt-7">
        <div
          role="group"
          aria-label="Show"
          className="border-ink mb-[18px] flex border-2 lg:hidden"
        >
          {(['list', 'map'] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={cn(
                'min-h-11 flex-1 font-semibold capitalize',
                view === v
                  ? 'bg-ink text-white'
                  : 'active:bg-navy-tint bg-white',
              )}
            >
              {v}
            </button>
          ))}
        </div>

        <div
          className={cn(
            'min-w-0 lg:block lg:flex-[1_1_340px]',
            view === 'map' && 'hidden',
          )}
        >
          <ul className="border-ink -mx-[18px] border-t-2 md:-mx-6 lg:mx-0 lg:grid lg:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] lg:gap-x-3">
            {shown.map((t) => {
              const on = t.id === selected;
              return (
                <li key={t.id} className={cn(on && 'bg-navy-tint')}>
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setSelected(on ? '' : t.id)}
                    className="border-rule text-navy active:bg-navy-tint flex min-h-[54px] w-full items-center justify-between gap-3 border-b px-[18px] text-left text-lg leading-tight font-semibold md:px-6 lg:min-h-[46px] lg:px-2 lg:text-base"
                  >
                    {t.name}
                    <span className="text-ink-2 text-base font-normal lg:hidden">
                      {on ? (
                        <span aria-hidden="true">Close</span>
                      ) : t.type === 'city' ? (
                        'City'
                      ) : (
                        ''
                      )}
                    </span>
                  </button>
                  {/* Phones open the details right under the town. */}
                  {on ? (
                    <div className="px-[18px] pt-2 pb-5 md:px-6 lg:hidden">
                      <TownDetails town={t} />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
          {shown.length === 0 ? (
            <p className="mt-4">No city or town matches that name.</p>
          ) : null}
        </div>

        <div
          className={cn(
            'min-w-0 lg:block lg:flex-[1_1_400px]',
            view === 'list' && 'hidden',
          )}
        >
          <BulacanMap
            towns={towns}
            selected={selected}
            onPick={(id) => setSelected(id)}
          />
        </div>

        {town ? (
          <div
            aria-live="polite"
            className={cn(
              'border-navy-ink mt-5 min-w-0 border-2 p-5 lg:mt-0 lg:block lg:flex-[1_1_340px] lg:p-6',
              view === 'list' && 'hidden',
            )}
          >
            <p className="text-ink-2 text-base">{kind(town)}</p>
            <h2 className="mb-3.5 text-[2rem] leading-[1.1] font-bold tracking-tight">
              {town.name}
            </h2>
            <TownDetails town={town} />
          </div>
        ) : null}
      </div>
    </>
  );
}
