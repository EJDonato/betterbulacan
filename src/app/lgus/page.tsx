import type { Metadata } from 'next';
import Link from 'next/link';
import { PageMasthead } from '@/components/page-masthead';
import { lgus, typeLabel } from '@/lib/data';
import { TEXT_LINK_CLASS } from '@/lib/site';
import { BulacanMap } from './_components/bulacan-map';

export const metadata: Metadata = {
  title: 'Municipalities & Cities',
  description:
    "Bulacan's cities and municipalities, with their official websites and contact details.",
};

export default function LgusPage() {
  return (
    <main>
      <PageMasthead
        title="Municipalities & Cities"
        lede="Every city and municipality in Bulacan, with a link to its official site. This list is still being filled in."
      />
      <div className="mx-auto max-w-[1040px] px-[18px] py-10 md:px-6 md:py-12 lg:px-8">
        <details className="mb-8">
          <summary className="text-navy focus-visible:outline-navy min-h-11 cursor-pointer py-2 font-semibold focus-visible:outline-2">
            Find it on a map
          </summary>
          <BulacanMap />
        </details>
        <ul className="grid gap-4 md:grid-cols-2">
          {lgus.map((l) => (
            <li key={l.id} className="border-rule border p-5">
              <h2 className="text-lg font-semibold break-words">
                <Link href={`/lgus/${l.id}`} className={TEXT_LINK_CLASS}>
                  {l.name}
                </Link>
              </h2>
              <p className="text-ink-2 mt-1">{typeLabel(l.type)}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
