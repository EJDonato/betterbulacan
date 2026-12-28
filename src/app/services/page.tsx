import type { Metadata } from 'next';
import { DocumentCover } from '@/components/document-cover';
import { PageMasthead } from '@/components/page-masthead';
import { CHARTER_URL, isFree, services } from '@/lib/data';
import { formatDate } from '@/lib/format-date';
import { CONTAINER_CLASS } from '@/lib/site';
import { cn } from '@/lib/utils';
import {
  ServiceList,
  ServiceSearch,
  type ServiceGroup,
} from './_components/service-list';

export const metadata: Metadata = {
  title: 'Provincial Services',
  description:
    "Provincial services from the Bulacan Citizen's Charter, including requirements, fees, and processing time.",
};

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const groups: ServiceGroup[] = Object.entries(
  Object.groupBy(services, (s) => s.category ?? 'Other'),
).map(([name, list = []]) => ({
  id: slug(name),
  name,
  offices: [...new Set(list.flatMap((s) => (s.office ? [s.office] : [])))].join(
    ', ',
  ),
  items: list.map((s) => ({
    id: s.id,
    name: s.name,
    time: s.processing_time,
    free: isFree(s.fees),
    page: s.source_page,
    text: [
      s.name,
      name,
      s.office,
      s.fees,
      ...(s.requirements ?? []),
      ...(s.steps ?? []),
    ]
      .join(' ')
      .toLowerCase(),
  })),
}));

const lastChecked = services
  .map((s) => s.last_checked)
  .sort()
  .at(-1);
const fromCharter = services.some((s) => s.source_url === CHARTER_URL);

export default function ServicesPage() {
  return (
    <main>
      <PageMasthead
        title="Provincial Services"
        lede="What to bring, what it costs and where to go."
      >
        <ServiceSearch />
      </PageMasthead>
      <div
        className={cn(
          CONTAINER_CLASS,
          'grid gap-x-16 gap-y-6 pt-3.5 pb-6 lg:grid-cols-[minmax(260px,1fr)_3fr] lg:grid-rows-[auto_1fr] lg:gap-y-6 lg:pt-8 lg:pb-16',
        )}
      >
        <nav aria-label="Service groups">
          <ul className="lg:border-ink flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-t-2">
            {groups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="border-rule-2 lg:border-rule hover:bg-navy-tint active:bg-navy-tint flex min-h-11 items-center justify-between gap-3 border px-3 font-semibold lg:min-h-12 lg:border-0 lg:border-b lg:px-2"
                >
                  <span>{g.name}</span>
                  <span className="text-ink-2 font-medium">
                    {g.items.length}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ServiceList groups={groups} />
        </div>

        <aside className="border-rule bg-paper-2 -mx-[18px] -mb-6 border-t px-[18px] pt-[22px] pb-3 md:-mx-6 md:px-6 lg:mx-0 lg:mb-0 lg:border-0 lg:bg-transparent lg:p-0">
          <h2 className="text-xl font-bold tracking-tight lg:text-[1.1875rem] lg:font-semibold">
            Where this list comes from
          </h2>
          {fromCharter ? (
            <DocumentCover
              title="Citizen's Charter 2026"
              meta="First edition, Provincial Government of Bulacan"
              href={CHARTER_URL}
              cover="/charter-cover.jpg"
              width={112}
            />
          ) : null}
          {lastChecked ? (
            <p className="pb-3 font-mono text-[0.8125rem] leading-relaxed font-medium uppercase md:text-sm">
              Page numbers are the ones printed in the Charter. Last checked{' '}
              {formatDate(lastChecked)}
            </p>
          ) : null}
        </aside>
      </div>
    </main>
  );
}
