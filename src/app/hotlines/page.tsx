import type { Metadata } from 'next';
import { Phone } from 'lucide-react';
import { PageMasthead } from '@/components/page-masthead';
import { SourceLastChecked } from '@/components/source-last-checked';
import { hotlines, lgus, type Hotline } from '@/lib/data';
import { HOTLINES_PH_URL, TEXT_LINK_CLASS } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Emergency Hotlines',
  description:
    'Rescue, police, fire, and hospital numbers in Bulacan, with the official source of each one.',
};

const groups = [
  { id: 'province', name: 'Anywhere in Bulacan' },
  ...lgus.map(({ id, name }) => ({ id, name })),
]
  .map((g) => ({ ...g, entries: hotlines.filter((h) => h.lgu === g.id) }))
  .filter((g) => g.entries.length);

// Numbers are stored as written in the source. Bulacan landlines without an area code get 044.
function telHref(number: string) {
  const digits = number.replace(/\D/g, '');
  if (digits === '911') return 'tel:911';
  if (digits.length === 7) return `tel:+6344${digits}`;
  return `tel:+${digits.replace(/^0/, '63')}`;
}

function HotlineCard({ hotline: h }: { hotline: Hotline }) {
  return (
    <li className="border-rule flex flex-col border p-5">
      <p className="text-ink-2 text-sm font-semibold">{h.category}</p>
      <h3 className="text-ink mt-1 text-xl font-semibold break-words">
        {h.name}
      </h3>
      {h.notes ? <p className="text-ink-2 mt-2">{h.notes}</p> : null}
      <ul className="mt-3 mb-4 flex flex-1 flex-wrap content-start gap-2">
        {h.numbers.map((n) => (
          <li key={n}>
            <a
              href={telHref(n)}
              aria-label={`Call ${h.name}, ${n}`}
              className="border-navy text-navy hover:bg-navy-tint focus-visible:outline-navy inline-flex min-h-11 items-center gap-2 border px-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Phone aria-hidden="true" className="size-4" />
              {n}
            </a>
          </li>
        ))}
      </ul>
      <SourceLastChecked
        sourceName={new URL(h.source_url).hostname.replace('www.', '')}
        sourceUrl={h.source_url}
        lastChecked={h.last_checked}
      />
    </li>
  );
}

export default function HotlinesPage() {
  return (
    <main>
      <PageMasthead
        title="Emergency Hotlines"
        lede="Tap a number to call. Every number comes from an official source."
      />
      <div className="mx-auto flex max-w-[1040px] flex-col gap-10 px-[18px] py-10 md:px-6 md:py-12 lg:px-8">
        <a
          href="tel:911"
          className="bg-navy-ink focus-visible:outline-navy flex min-h-16 items-center gap-4 p-5 text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Phone aria-hidden="true" className="size-8 shrink-0" />
          <span>
            <span className="block text-2xl font-bold">
              In an emergency, call 911
            </span>
            <span className="block">
              Say what happened, where you are, and a nearby landmark.
            </span>
          </span>
        </a>
        {groups.map(({ id, name, entries }) => (
          <section key={id} aria-labelledby={id}>
            <h2 id={id} className="text-ink text-2xl font-semibold">
              {name}
            </h2>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {entries.map((h) => (
                <HotlineCard key={h.id} hotline={h} />
              ))}
            </ul>
          </section>
        ))}
        <p className="text-ink-2 max-w-2xl">
          Your city or town isn&apos;t here yet? Volunteers are still collecting
          official numbers. BetterGov.ph also keeps a{' '}
          <a href={HOTLINES_PH_URL} className={TEXT_LINK_CLASS}>
            nationwide list of hotlines
          </a>
          .
        </p>
      </div>
    </main>
  );
}
