import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocumentCover } from '@/components/document-cover';
import { PageMasthead } from '@/components/page-masthead';
import { ReportErrorLink } from '@/components/report-error-link';
import { SourceLastChecked } from '@/components/source-last-checked';
import { CHARTER_URL, isFree, services } from '@/lib/data';
import { formatDate } from '@/lib/format-date';
import { CONTAINER_CLASS, TEXT_LINK_CLASS } from '@/lib/site';
import { cn } from '@/lib/utils';
import { RequirementsChecklist } from './_components/requirements-checklist';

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

const h2 = 'text-2xl leading-tight font-bold tracking-tight md:text-[1.75rem]';

export default async function ServicePage({
  params,
}: PageProps<'/services/[id]'>) {
  const { id } = await params;
  const s = services.find((x) => x.id === id);
  if (!s) notFound();

  const facts = [
    ['Fee', isFree(s.fees) ? 'Free' : s.fees],
    ['Processing time', s.processing_time],
    ['Where', s.office],
  ].filter((f): f is [string, string] => !!f[1]);

  return (
    <main>
      <PageMasthead
        title={s.name}
        lede={s.category}
        back={{ href: '/services', label: 'All provincial services' }}
      />

      {facts.length ? (
        <div className={CONTAINER_CLASS}>
          <dl className="border-rule grid grid-cols-2 border-b py-1.5 md:grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] md:py-0">
            {facts.map(([k, v]) => (
              <div
                key={k}
                // Long fees, like a tax rate, take the whole row.
                className={cn(
                  'py-2.5 pr-2 md:py-[18px] md:pr-6',
                  v.length > 40 && 'col-span-full',
                )}
              >
                <dt className="text-ink-2 text-[0.9375rem] md:text-base">
                  {k}
                </dt>
                <dd
                  lang={v === 'Free' ? undefined : 'fil'}
                  className={cn(
                    'font-heading leading-tight font-bold tracking-tight break-words',
                    v.length > 40 ? 'text-lg' : 'text-[1.1875rem] md:text-2xl',
                  )}
                >
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      <div
        className={cn(
          CONTAINER_CLASS,
          'flex flex-wrap items-start gap-x-[72px] gap-y-6 pt-5 md:gap-y-12 md:pt-8 md:pb-16',
        )}
      >
        <div className="flex min-w-0 flex-[3_1_560px] flex-col gap-6 md:gap-11">
          {s.requirements?.length ? (
            <section>
              <h2 className={h2}>What to bring</h2>
              <p className="text-ink-2 mt-1 mb-3 text-base md:mt-1.5 md:mb-4 md:text-[1.0625rem]">
                Tick each one off when you have it.
              </p>
              <RequirementsChecklist items={s.requirements} />
            </section>
          ) : null}

          {s.steps?.length ? (
            <section>
              <h2 className={cn(h2, 'mb-2 md:mb-3')}>What happens</h2>
              <ol lang="fil" className="border-ink border-t-2">
                {s.steps.map((step, n) => (
                  <li
                    key={n}
                    className="border-rule flex gap-4 border-b py-3 md:gap-6 md:py-5"
                  >
                    <span className="font-heading text-navy w-5 flex-none text-[1.875rem] leading-[1.1] font-bold tracking-tight md:w-8 md:text-[2.5rem] md:leading-none">
                      {n + 1}
                    </span>
                    <span className="text-lg font-semibold break-words md:text-[1.1875rem]">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {s.office || s.contact ? (
            <section>
              <h2 className={cn(h2, 'mb-2')}>Where to go</h2>
              {s.office ? (
                <p lang="fil" className="text-lg font-semibold">
                  {s.office}
                </p>
              ) : null}
              {s.contact ? (
                <p className="text-ink-2 break-words">{s.contact}</p>
              ) : null}
            </section>
          ) : null}
        </div>

        <aside className="border-rule bg-paper-2 -mx-[18px] flex flex-[1_1_320px] flex-col gap-3.5 border-t px-[18px] py-[22px] md:mx-0 md:gap-5 md:border md:p-7">
          <h2 className="text-xl font-bold tracking-tight md:text-[1.3125rem] md:font-semibold">
            Copied from the official Charter
          </h2>
          <p className="text-base md:text-[1.0625rem]">
            If this page and the Citizen&apos;s Charter disagree, the Charter is
            right.
          </p>
          {s.source_url === CHARTER_URL ? (
            <>
              <DocumentCover
                title="Citizen's Charter 2026"
                meta={
                  s.source_page
                    ? `First edition, page ${s.source_page}`
                    : 'First edition'
                }
                href={s.source_url}
                cover="/charter-cover.jpg"
              />
              <p className="font-mono text-[0.8125rem] leading-relaxed font-medium uppercase md:text-sm">
                Last checked {formatDate(s.last_checked)}
              </p>
            </>
          ) : (
            <SourceLastChecked
              sourceName={`Source${s.source_page ? `, page ${s.source_page}` : ''}`}
              sourceUrl={s.source_url}
              lastChecked={s.last_checked}
            />
          )}
          {s.notes ? <p className="text-ink-2 text-base">{s.notes}</p> : null}
          <ReportErrorLink className={TEXT_LINK_CLASS} />
        </aside>
      </div>
    </main>
  );
}
