import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageMasthead } from '@/components/page-masthead';
import { ReportErrorLink } from '@/components/report-error-link';
import { SourceLastChecked } from '@/components/source-last-checked';
import { services } from '@/lib/data';
import { TEXT_LINK_CLASS } from '@/lib/site';

export const generateStaticParams = () => services.map(({ id }) => ({ id }));

export async function generateMetadata({
  params,
}: PageProps<'/services/[id]'>): Promise<Metadata> {
  const { id } = await params;
  const service = services.find((s) => s.id === id);
  return {
    title: service?.name,
    description:
      service &&
      `Requirements, steps, fees and processing time for ${service.name}.`,
  };
}

function List({
  title,
  items,
  ordered,
}: {
  title: string;
  items?: string[];
  ordered?: boolean;
}) {
  if (!items?.length) return null;
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <section>
      <h2 className="text-ink text-2xl font-semibold">{title}</h2>
      <Tag
        className={`text-ink-2 mt-3 max-w-2xl space-y-2 pl-6 text-[17px] ${ordered ? 'list-decimal' : 'list-disc'}`}
      >
        {items.map((i, n) => (
          <li key={n} className="break-words">
            {i}
          </li>
        ))}
      </Tag>
    </section>
  );
}

export default async function ServicePage({
  params,
}: PageProps<'/services/[id]'>) {
  const { id } = await params;
  const s = services.find((x) => x.id === id);
  if (!s) notFound();

  const facts = [
    ['Fees', s.fees],
    ['Processing time', s.processing_time],
    ['Office', s.office],
    ['Contact', s.contact],
  ].filter((f): f is [string, string] => !!f[1]);

  return (
    <main>
      <PageMasthead title={s.name} lede={s.category} />
      <div className="mx-auto flex max-w-[1040px] flex-col gap-8 px-[18px] py-10 md:px-6 md:py-12 lg:px-8">
        <List title="Requirements" items={s.requirements} />
        <List title="Steps" items={s.steps} ordered />
        {facts.length ? (
          <dl className="grid max-w-2xl gap-4 sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k} className="border-rule border p-4">
                <dt className="text-ink-2 text-sm font-semibold">{k}</dt>
                <dd className="text-ink mt-1 break-words">{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {s.notes ? <p className="text-ink-2 max-w-2xl">{s.notes}</p> : null}
        <div className="flex flex-col gap-2">
          <SourceLastChecked
            sourceName={`Citizen's Charter${s.source_page ? `, page ${s.source_page}` : ''}`}
            sourceUrl={s.source_url}
            lastChecked={s.last_checked}
          />
          <ReportErrorLink className={TEXT_LINK_CLASS} />
        </div>
      </div>
    </main>
  );
}
