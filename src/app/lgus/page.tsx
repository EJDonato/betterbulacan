import type { Metadata } from 'next';
import { PageMasthead } from '@/components/page-masthead';
import { hotlines, lgus } from '@/lib/data';
import { formatDate } from '@/lib/format-date';
import { CONTAINER_CLASS } from '@/lib/site';
import { cn } from '@/lib/utils';
import { TownBrowser, TownSearch, type Town } from './_components/town-browser';

export const metadata: Metadata = {
  title: 'Municipalities & Cities',
  description:
    "Bulacan's cities and municipalities, with their emergency numbers, websites and contact details.",
};

const towns: Town[] = lgus.map((l) => ({
  id: l.id,
  name: l.name,
  type: l.type,
  website: l.website,
  better_lgu_url: l.better_lgu_url,
  hotlines: hotlines
    .filter((h) => h.lgu === l.id)
    .map(({ id, name, numbers }) => ({ id, name, numbers })),
}));

const lastChecked = lgus
  .map((l) => l.last_checked)
  .sort()
  .at(-1);

export default function LgusPage() {
  return (
    <main>
      <PageMasthead
        title="Municipalities & Cities"
        lede={`Emergency numbers and links for all ${lgus.length}.`}
      >
        <TownSearch />
      </PageMasthead>
      <TownBrowser towns={towns} />
      <div className={cn(CONTAINER_CLASS, 'pt-6 pb-6 lg:pt-10 lg:pb-10')}>
        <p className="border-rule border-t pt-3.5 font-mono text-[0.8125rem] leading-relaxed font-medium uppercase md:text-sm">
          Source · bulacan.gov.ph, cities and municipalities · Area code 044
          {lastChecked ? ` · Last checked ${formatDate(lastChecked)}` : ''}
        </p>
      </div>
    </main>
  );
}
