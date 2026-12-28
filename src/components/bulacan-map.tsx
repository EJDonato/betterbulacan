'use client';

import type { Lgu } from '@/lib/data';
import { TEXT_LINK_CLASS } from '@/lib/site';
import { cn } from '@/lib/utils';
import shapesJson from './map-shapes.json';

// One outline per id in lgus.json, drawn on a 1000 x 915 canvas.
const shapes = shapesJson as Record<string, { d: string }>;

type MapTown = Pick<Lgu, 'id' | 'name' | 'type'>;

const CITY = 'fill-[#7fa2ec]';
const TOWN = 'fill-[#d5e1fa]';
const DEFAULT_LEGEND = [
  { label: 'City', className: CITY },
  { label: 'Municipality', className: TOWN },
  { label: 'Selected', className: 'fill-navy-ink' },
];

// The map is for mouse and touch. Keyboard and screen reader users pick from the list beside it,
// so the drawing itself is hidden from them.
export function BulacanMap({
  towns,
  selected,
  onPick,
  fills,
  legend = DEFAULT_LEGEND,
}: {
  towns: MapTown[];
  selected?: string;
  onPick?: (id: string) => void;
  // A fill class per town id. Without it, cities and municipalities get their own shade.
  fills?: Record<string, string>;
  legend?: { label: string; className: string }[];
}) {
  return (
    <figure>
      <svg viewBox="0 0 1000 915" className="w-full" aria-hidden="true">
        {towns.map((town) =>
          shapes[town.id] ? (
            <path
              key={town.id}
              d={shapes[town.id].d}
              onClick={onPick && (() => onPick(town.id))}
              strokeWidth={2}
              strokeLinejoin="round"
              className={cn(
                'stroke-white',
                onPick && 'cursor-pointer hover:opacity-80 active:opacity-80',
                town.id === selected
                  ? 'fill-navy-ink'
                  : fills
                    ? fills[town.id]
                    : town.type === 'city'
                      ? CITY
                      : TOWN,
              )}
            >
              <title>{town.name}</title>
            </path>
          ) : null,
        )}
      </svg>
      <div
        aria-hidden="true"
        className="flex flex-wrap gap-x-5 gap-y-1.5 pt-3 text-[0.9375rem]"
      >
        {legend.map(({ label, className }) => (
          <span key={label} className="flex items-center gap-2">
            <svg className="size-4">
              <rect width="16" height="16" className={className} />
            </svg>
            {label}
          </span>
        ))}
      </div>
      <figcaption className="text-ink-2 mt-1 text-sm">
        Boundaries are simplified and not official. Source: NAMRIA, PSA and OCHA
        Philippines, through{' '}
        <a href="https://www.geoboundaries.org" className={TEXT_LINK_CLASS}>
          geoBoundaries
        </a>{' '}
        (
        <a
          href="https://creativecommons.org/licenses/by/3.0/igo/"
          className={TEXT_LINK_CLASS}
        >
          CC BY 3.0 IGO
        </a>
        ).
      </figcaption>
    </figure>
  );
}
