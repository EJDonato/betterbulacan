import Link from 'next/link';
import { lgus } from '@/lib/data';
import { TEXT_LINK_CLASS } from '@/lib/site';
import shapesJson from './map-shapes.json';

// One outline per id in lgus.json, drawn on a 1000 x HEIGHT canvas. x and y are where the name goes.
const shapes = shapesJson as Record<
  string,
  { x: number; y: number; d: string }
>;
const HEIGHT = 915;
const LINE = 19;

// Long names are split so they fit inside their town.
function labelLines(name: string) {
  const short = name.replace(/^City of /, '');
  if (short === 'San Jose del Monte') return ['San Jose', 'del Monte'];
  return short.length > 10 ? short.split(' ') : [short];
}

const towns = lgus.flatMap(({ id, name }) =>
  shapes[id] ? [{ id, name, shape: shapes[id] }] : [],
);

export function BulacanMap() {
  return (
    <figure className="mt-4">
      {/* Phones scroll the map sideways, so the small towns stay big enough to read and tap. */}
      <div className="border-rule bg-paper-2 overflow-x-auto border">
        <svg
          viewBox={`0 0 1000 ${HEIGHT}`}
          className="mx-auto w-full max-w-[860px] min-w-[720px]"
          role="group"
          aria-label="Map of Bulacan"
        >
          {towns.map(({ id, name, shape }) => (
            <Link
              key={id}
              href={`/lgus/${id}`}
              aria-label={name}
              className="group outline-none"
            >
              <path
                d={shape.d}
                className="fill-paper stroke-navy group-hover:fill-navy-tint group-focus-visible:fill-navy"
                strokeWidth={1.5}
                strokeLinejoin="round"
              />
            </Link>
          ))}
          {/* Names sit on top of every town, with a white outline, so borders never cover them. */}
          <g
            aria-hidden="true"
            textAnchor="middle"
            paintOrder="stroke"
            strokeWidth={4}
            strokeLinejoin="round"
            className="fill-ink stroke-paper pointer-events-none text-[16px] font-semibold"
          >
            {towns.map(({ id, name, shape }) => {
              const lines = labelLines(name);
              return (
                <text key={id}>
                  {lines.map((line, i) => (
                    <tspan
                      key={line}
                      x={shape.x}
                      y={shape.y + 5 + (i - (lines.length - 1) / 2) * LINE}
                    >
                      {line}
                    </tspan>
                  ))}
                </text>
              );
            })}
          </g>
        </svg>
      </div>
      <figcaption className="text-ink-2 mt-2 text-sm">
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
