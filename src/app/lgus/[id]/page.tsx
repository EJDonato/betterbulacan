import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageMasthead } from '@/components/page-masthead';
import { ReportErrorLink } from '@/components/report-error-link';
import { documents, hotlines, lgus, typeLabel } from '@/lib/data';
import { formatDate } from '@/lib/format-date';
import { telHref } from '@/lib/phone';
import { CONTAINER_CLASS, TEXT_LINK_CLASS } from '@/lib/site';
import { cn } from '@/lib/utils';

export const generateStaticParams = () => lgus.map(({ id }) => ({ id }));

export async function generateMetadata({
  params,
}: PageProps<'/lgus/[id]'>): Promise<Metadata> {
  const { id } = await params;
  const lgu = lgus.find((l) => l.id === id);
  return {
    title: lgu?.name,
    description:
      lgu &&
      `${typeLabel(lgu.type)} of Bulacan: emergency numbers, websites and contact details.`,
  };
}

const h2 =
  'mb-3 text-2xl leading-tight font-bold tracking-tight md:text-[1.75rem]';
const row = 'border-rule block border-b px-2 py-4 md:py-[18px]';

export default async function LguPage({ params }: PageProps<'/lgus/[id]'>) {
  const { id } = await params;
  const lgu = lgus.find((l) => l.id === id);
  if (!lgu) notFound();

  const numbers = hotlines.filter((h) => h.lgu === lgu.id);
  const docs = documents.filter((d) => d.lgu === lgu.id);
  const sites = [
    lgu.better_lgu_url && {
      href: lgu.better_lgu_url,
      label: `Better ${lgu.name.replace(/^City of /, '')}`,
      note: 'Community portal on lgu.bettergov.ph',
    },
    lgu.website && {
      href: lgu.website,
      label: `Official ${lgu.type === 'city' ? 'city' : 'town'} website`,
      note: new URL(lgu.website).hostname.replace('www.', ''),
    },
    {
      href: lgu.source_url,
      label: `${lgu.name} on the Province's website`,
      note: 'Official page on bulacan.gov.ph',
    },
  ].filter((s): s is { href: string; label: string; note: string } => !!s);

  return (
    <main>
      <PageMasthead
        title={lgu.name}
        lede={`${typeLabel(lgu.type)} in Bulacan`}
        back={{ href: '/lgus', label: 'All cities and towns' }}
      />

      <section className={cn(CONTAINER_CLASS, 'pt-6 md:pt-7')}>
        <h2 className={h2}>Emergency numbers</h2>
        {numbers.length ? (
          <ul className="flex flex-wrap gap-3">
            {numbers.flatMap((h) =>
              h.numbers.map((n) => (
                <li key={`${h.id}-${n}`} className="flex-[1_1_220px]">
                  <a
                    href={telHref(n)}
                    aria-label={`Call ${h.name}, ${n}`}
                    className="border-rule-2 text-ink hover:bg-navy-tint active:bg-navy-tint flex h-full flex-col gap-0.5 border px-5 py-4"
                  >
                    <span className="text-base font-medium">{h.name}</span>
                    <span className="font-heading text-navy text-[1.6875rem] leading-tight font-bold tracking-tight whitespace-nowrap">
                      {n}
                    </span>
                  </a>
                </li>
              )),
            )}
          </ul>
        ) : null}
        {numbers.length ? (
          <p className="text-ink-2 mt-2 text-sm">
            From{' '}
            {[...new Set(numbers.map((h) => h.source_url))].map((url, n) => (
              <span key={url}>
                {n ? ', ' : ''}
                <a href={url} rel="noreferrer" className="underline">
                  {new URL(url).hostname.replace('www.', '')}
                </a>
              </span>
            ))}
            , last checked{' '}
            {formatDate(numbers.map((h) => h.last_checked).sort()[0])}.
          </p>
        ) : (
          <p className="text-ink-2 max-w-2xl">
            Volunteers haven&apos;t collected {lgu.name}&apos;s own numbers yet.
            In an emergency, call{' '}
            <a href="tel:911" className="text-navy font-semibold underline">
              911
            </a>
            , or see the{' '}
            <Link href="/hotlines" className="text-navy underline">
              province-wide hotlines
            </Link>
            .
          </p>
        )}
      </section>

      <div
        className={cn(
          CONTAINER_CLASS,
          'flex flex-wrap items-start gap-x-[72px] gap-y-10 pt-9 pb-12 md:gap-y-12',
        )}
      >
        <section className="min-w-0 flex-[1_1_480px]">
          <h2 className={h2}>Websites</h2>
          <ul className="border-ink border-t-2">
            {sites.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  rel="noreferrer"
                  className={cn(
                    row,
                    'text-ink hover:bg-navy-tint active:bg-navy-tint',
                  )}
                >
                  <span className="text-navy text-[1.1875rem] font-semibold">
                    {s.label}
                  </span>
                  <span className="text-ink-2 block break-words">{s.note}</span>
                </a>
              </li>
            ))}
          </ul>
          {lgu.contact ? (
            <>
              <h2 className={cn(h2, 'mt-10')}>Contact</h2>
              <p className="text-ink-2 max-w-2xl break-words">{lgu.contact}</p>
            </>
          ) : null}
          {lgu.notes ? (
            <p className="text-ink-2 mt-4 max-w-2xl">{lgu.notes}</p>
          ) : null}
        </section>

        <section className="min-w-0 flex-[1_1_480px]">
          <h2 className={h2}>Public documents</h2>
          {docs.length ? (
            <ul className="border-ink border-t-2">
              {docs.map((d) => (
                <li key={d.id}>
                  <a
                    href={d.url}
                    rel="noreferrer"
                    className={cn(
                      row,
                      'text-ink hover:bg-navy-tint active:bg-navy-tint',
                    )}
                  >
                    <span className="text-navy text-[1.1875rem] font-semibold">
                      {d.title}
                    </span>
                    <span className="text-ink-2 block">
                      {[d.document_type, d.year].filter(Boolean).join(', ')}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="border-rule bg-paper-2 flex flex-col items-start gap-3 border p-5 md:p-7">
              <h3 className="text-[1.3125rem] leading-tight font-semibold">
                Nothing here yet
              </h3>
              <p className="text-ink-2">
                Know where {lgu.name} posts its Citizen&apos;s Charter or
                budget? Send the link and a volunteer will check it.
              </p>
              <Link
                href="/about#help"
                className="bg-navy hover:bg-navy-2 active:bg-navy-2 flex min-h-12 items-center px-5 font-semibold text-white"
              >
                Add a document
              </Link>
            </div>
          )}
        </section>
      </div>

      <div className={cn(CONTAINER_CLASS, 'pb-12')}>
        <div className="border-rule flex flex-wrap items-center justify-between gap-x-6 border-t pt-3.5">
          <p className="font-mono text-[0.8125rem] leading-relaxed font-medium uppercase md:text-sm">
            Source ·{' '}
            <a href={lgu.source_url} rel="noreferrer" className="underline">
              bulacan.gov.ph
            </a>{' '}
            · Last checked {formatDate(lgu.last_checked)}
          </p>
          <ReportErrorLink className={TEXT_LINK_CLASS} />
        </div>
      </div>
    </main>
  );
}
