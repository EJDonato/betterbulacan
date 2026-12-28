import type { Metadata } from 'next';
import { DocumentCover } from '@/components/document-cover';
import { PageMasthead } from '@/components/page-masthead';
import { ReportErrorLink } from '@/components/report-error-link';
import { CHARTER_URL, documents, lguName } from '@/lib/data';
import { formatDate } from '@/lib/format-date';
import { CONTAINER_CLASS, TEXT_LINK_CLASS } from '@/lib/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Transparency',
  description:
    "Public documents from Bulacan, including budgets, procurement plans and the Citizen's Charter, with their official sources.",
};

// A plain-words line under each kind of document. Kinds not listed here show only their name.
const ABOUT_TYPE: Record<string, string> = {
  'Annual Budget': 'The spending plan for the year',
  'Annual Procurement Plan': 'What the Province plans to buy',
  'Supplemental Procurement Plan': 'Purchases added to the plan',
  'GAD Accomplishment Report': 'Gender and development work',
  "Citizen's Charter": 'Every service, what to bring and the fees',
};

const byYear = Object.entries(
  Object.groupBy(documents, (d) => String(d.year ?? 'Undated')),
).sort(([a], [b]) => b.localeCompare(a));

const sources = [...new Set(documents.map((d) => d.source_url))];
const lastAdded = documents
  .map((d) => d.date_added)
  .sort()
  .at(-1);

export default function TransparencyPage() {
  return (
    <main>
      <PageMasthead
        title="Where the Province's money goes"
        lede="Budgets, procurement plans and other public documents, linked to the official PDFs."
      />
      <div
        className={cn(
          CONTAINER_CLASS,
          'flex flex-col gap-8 pt-5 pb-12 md:pt-6 md:pb-14',
        )}
      >
        <nav aria-label="Year">
          <ul className="flex flex-wrap gap-2">
            {byYear.map(([year]) => (
              <li key={year}>
                <a
                  href={`#year-${year}`}
                  className="border-rule-2 hover:bg-navy-tint active:bg-navy-tint flex min-h-11 items-center border px-3.5 font-semibold"
                >
                  {year}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {byYear.map(([year, docs = []]) => (
          <section
            key={year}
            id={`year-${year}`}
            aria-labelledby={`h-${year}`}
            className="flex scroll-mt-4 flex-col gap-4"
          >
            <h2
              id={`h-${year}`}
              className="border-ink border-b-2 pb-2 text-2xl leading-tight font-bold tracking-tight md:text-[1.75rem]"
            >
              {year}
            </h2>
            <ul className="flex flex-wrap items-stretch gap-4">
              {docs.map((d) => {
                const about = [
                  d.lgu === 'province' ? '' : lguName(d.lgu),
                  ABOUT_TYPE[d.document_type ?? ''],
                ]
                  .filter(Boolean)
                  .join('. ');
                // Only documents with a real cover get the cover card.
                return d.url === CHARTER_URL ? (
                  <li
                    key={d.id}
                    className="flex-[1_1_100%] md:flex-[2_1_520px]"
                  >
                    <DocumentCover
                      title={d.title}
                      meta={about || (d.document_type ?? '')}
                      href={d.url}
                      cover="/charter-cover.jpg"
                      width={112}
                    />
                  </li>
                ) : (
                  <li key={d.id} className="flex flex-[1_1_260px]">
                    <a
                      href={d.url}
                      rel="noreferrer"
                      className="border-rule-2 text-ink hover:bg-navy-tint active:bg-navy-tint flex w-full flex-col gap-0.5 border px-[18px] py-3.5"
                    >
                      <span className="font-heading text-navy text-[1.3125rem] leading-tight font-bold tracking-tight">
                        {d.document_type ?? d.title}
                        {d.year ? ` ${d.year}` : ''}
                      </span>
                      {about ? (
                        <span className="text-ink-2 text-base">{about}</span>
                      ) : null}
                      {d.notes ? (
                        <span className="text-ink-2 text-base">{d.notes}</span>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <div className="border-rule flex flex-wrap items-center justify-between gap-x-6 border-t pt-3.5">
          <p className="font-mono text-[0.8125rem] leading-relaxed font-medium uppercase md:text-sm">
            Source ·{' '}
            {sources.map((url, n) => (
              <span key={url}>
                {n ? ', ' : ''}
                <a href={url} rel="noreferrer" className="underline">
                  {new URL(url).hostname.replace('www.', '')}
                  {new URL(url).pathname.replace(/\/$/, '')}
                </a>
              </span>
            ))}
            {lastAdded ? ` · Last added ${formatDate(lastAdded)}` : ''}
          </p>
          <ReportErrorLink className={TEXT_LINK_CLASS} />
        </div>
      </div>
    </main>
  );
}
