import type { Metadata } from 'next';
import Form from 'next/form';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import { BudgetBreakdown } from '@/app/_components/budget-breakdown';
import { TownPicker } from '@/app/_components/town-picker';
import { budgets, documents, isFree, lgus, services } from '@/lib/data';
import { JoinBand, PHOTO_CREDITS } from '@/components/join-band';
import { CONTAINER_CLASS } from '@/lib/site';
import { cn } from '@/lib/utils';
import barasoain from '../../public/photos/barasoain.jpg';

export const metadata: Metadata = {
  description:
    'Find Bulacan government services and public information in one simple community site.',
};

// Services shown on Home. An id that's no longer in services.json is skipped.
const HOME_SERVICES = [
  'real-property-tax',
  'rabies-vaccination',
  'legal-advice',
  'daily-job-referral',
];
const homeServices = HOME_SERVICES.flatMap((id) =>
  services.filter((s) => s.id === id),
);

// One row per kind of document and one column per year: a filled square is a document we have.
const docTypes = Object.entries(
  Object.groupBy(documents, (d) => d.document_type ?? 'Other'),
).sort(([, a], [, b]) => (b?.length ?? 0) - (a?.length ?? 0));
const docYears = [
  ...new Set(documents.flatMap((d) => (d.year ? [d.year] : []))),
].sort();

// The Province's latest budget in budgets.json.
const budget = budgets
  .filter((b) => b.lgu === 'province')
  .sort((a, b) => b.year - a.year)[0];

// Cities and towns whose volunteers run their own Better LGU portal.
const portals = lgus.filter((l) => l.better_lgu_url);

// Each portal's own logo or icon, copied from its site into public/logos/better-lgus/.
const PORTAL_LOGOS: Record<string, string> = {
  bulakan: 'bulakan.svg',
  'city-of-malolos': 'city-of-malolos.png',
  'city-of-meycauayan': 'city-of-meycauayan.svg',
  obando: 'obando.svg',
  paombong: 'paombong.png',
  plaridel: 'plaridel.svg',
  'san-miguel': 'san-miguel.svg',
};

const h2 = 'text-2xl leading-tight font-bold tracking-tight md:text-[2.125rem]';
const textLink =
  'text-navy hover:text-navy-2 active:text-navy-2 inline-flex min-h-12 items-center font-semibold underline underline-offset-4 md:min-h-11';

export default function HomePage() {
  return (
    <main>
      {/* Hero: the photo fades to white only at its bottom edge. */}
      <section className="band bg-navy-ink relative overflow-hidden text-white">
        <Image
          src={barasoain}
          alt="Barasoain Church in Malolos, its stone facade and bell tower under a blue sky"
          fill
          preload
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[45%_50%] md:object-[50%_40%]"
        />
        <div className="bg-navy-ink/66 absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-[90px] bg-linear-to-b from-white/0 via-white/52 to-white md:h-[210px]" />
        <div
          className={cn(
            CONTAINER_CLASS,
            'relative flex items-center pt-8 pb-[104px] md:min-h-[860px] md:pt-16 md:pb-[220px]',
          )}
        >
          <div className="flex max-w-[620px] min-w-0 flex-col gap-3 md:gap-6">
            <h1 className="text-[clamp(2.3rem,5vw,4.25rem)] leading-[1.03] font-bold tracking-[-0.03em] text-balance">
              Find Bulacan government information in one place.
            </h1>
            <p className="text-[1.0625rem] leading-normal md:max-w-[32em] md:text-xl">
              Provincial services, all {lgus.length} cities and towns, and
              public documents, gathered by volunteers from official sources.
            </p>
            {/* Goes to Services with the words already in its search box. */}
            <Form action="/services" className="mt-1.5 flex flex-col gap-1.5">
              <label htmlFor="q" className="text-base font-semibold">
                What do you need?
              </label>
              <div className="flex border-2 border-white bg-white">
                <input
                  id="q"
                  name="q"
                  type="search"
                  placeholder="Amilyar, rabis, tax clearance"
                  className="text-ink placeholder:text-ink-2 h-[52px] min-w-0 flex-1 bg-white px-3.5 text-[1.0625rem] font-medium md:h-14 md:px-5 md:text-lg"
                />
                <button
                  type="submit"
                  className="bg-navy-ink px-[18px] font-semibold text-white hover:opacity-90 active:opacity-90 md:px-7"
                >
                  Search
                </button>
              </div>
            </Form>
          </div>
        </div>
      </section>

      {/* Phones get a town picker here. Wider screens show every town further down, next to the portals. */}
      <section className={cn(CONTAINER_CLASS, 'pt-3.5 pb-6 md:hidden')}>
        <h2 className="mb-2.5 text-2xl leading-tight font-bold tracking-tight">
          Your city or town
        </h2>
        <TownPicker towns={lgus.map(({ id, name }) => ({ id, name }))} />
      </section>

      <section
        aria-labelledby="services"
        className={cn(
          CONTAINER_CLASS,
          'flex flex-wrap gap-x-16 gap-y-3 md:gap-y-8 md:py-[72px]',
        )}
      >
        <div className="flex flex-[1_1_280px] flex-col gap-3">
          <h2 id="services" className={h2}>
            Help you can ask the Province for
          </h2>
          <p className="text-ink-2 hidden md:block">
            Each guide lists what to bring, the fee and the steps, copied from
            the 2026 Citizen&apos;s Charter.
          </p>
          <p className="hidden md:block">
            <Link href="/services" className={textLink}>
              Browse all provincial services
            </Link>
          </p>
        </div>
        <ul className="border-ink -mx-[18px] min-w-0 flex-[2_1_600px] border-t-2 md:mx-0">
          {homeServices.map((s) => (
            <li key={s.id}>
              <Link
                href={`/services/${s.id}`}
                className="border-rule text-ink hover:bg-navy-tint active:bg-navy-tint flex min-h-16 items-center justify-between gap-x-3.5 border-b px-[18px] py-2.5 md:flex-wrap md:items-baseline md:gap-x-6 md:gap-y-1 md:px-3 md:py-5"
              >
                <span className="flex min-w-0 flex-col md:flex-[1_1_320px]">
                  <span
                    lang="fil"
                    className="font-heading text-navy text-lg leading-snug font-semibold md:text-[1.3125rem]"
                  >
                    {s.name}
                  </span>
                  {/* Phones show the time here, where wider screens show the office. */}
                  <span className="text-ink-2 text-[0.9375rem] md:text-base">
                    <span className="hidden md:inline">{s.office}</span>
                    <span lang="fil" className="md:hidden">
                      {s.processing_time}
                    </span>
                  </span>
                </span>
                <span className="flex shrink-0 gap-6 text-[0.9375rem] md:text-base">
                  {s.processing_time ? (
                    <span lang="fil" className="hidden font-medium md:inline">
                      {s.processing_time}
                    </span>
                  ) : null}
                  {isFree(s.fees) ? (
                    <span className="text-free font-semibold md:w-[60px]">
                      Free
                    </span>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="pb-5 md:hidden">
          <Link href="/services" className={textLink}>
            Browse all {services.length} provincial services
          </Link>
        </p>
      </section>

      {budget ? (
        <BudgetBreakdown budget={budget} h2={h2} textLink={textLink} />
      ) : null}

      <section
        aria-labelledby="documents"
        className="border-rule bg-paper-2 border-y"
      >
        <div
          className={cn(
            CONTAINER_CLASS,
            'flex flex-wrap items-center gap-x-16 gap-y-3.5 py-[26px] md:gap-y-10 md:py-[71px]',
          )}
        >
          <div className="flex flex-[1_1_400px] flex-col gap-2 md:gap-3">
            <h2 id="documents" className={h2}>
              {documents.length} public documents of the Province, collected so
              far
            </h2>
            <p className="text-ink-2 max-w-[34em] text-base md:text-[1.0625rem]">
              Each filled square is a document a volunteer found on an official
              page. Tap one to open it. Empty squares are years we haven&apos;t
              found yet.
            </p>
            <p className="hidden md:block">
              <Link href="/transparency" className={textLink}>
                Browse all documents
              </Link>
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_520px]">
            <table className="w-full table-fixed border-separate border-spacing-[5px] md:border-spacing-2">
              <caption className="sr-only">
                Documents collected, by kind and year
              </caption>
              <thead>
                <tr>
                  <td className="w-[38%]" />
                  {docYears.map((y) => (
                    <th
                      key={y}
                      scope="col"
                      className="text-left font-mono text-sm font-medium"
                    >
                      {y}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {docTypes.map(([type, docs]) => (
                  <tr key={type}>
                    <th
                      scope="row"
                      className="pr-2 text-left text-sm leading-tight font-medium md:text-[0.9375rem]"
                    >
                      {type}
                    </th>
                    {docYears.map((y) => {
                      const doc = docs?.find((d) => d.year === y);
                      return (
                        <td key={y} className="h-11 p-0">
                          {doc ? (
                            <a
                              href={doc.url}
                              rel="noreferrer"
                              className="bg-navy-2 hover:bg-navy-ink active:bg-navy-ink block h-full"
                            >
                              <span className="sr-only">
                                {type} {y}
                              </span>
                            </a>
                          ) : (
                            <span className="border-rule-2 block h-full border-2 bg-white">
                              <span className="sr-only">Not found yet</span>
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div
              aria-hidden="true"
              className="flex gap-6 pt-2 text-[0.9375rem] md:pl-[38%]"
            >
              <span className="flex items-center gap-2">
                <span className="bg-navy-2 size-4" />
                Collected
              </span>
              <span className="flex items-center gap-2">
                <span className="border-rule-2 size-4 border-2 bg-white" />
                Not found yet
              </span>
            </div>
            <p className="md:hidden">
              <Link href="/transparency" className={textLink}>
                Browse all documents
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="towns"
        className={cn(
          CONTAINER_CLASS,
          'flex flex-col gap-6 py-8 md:gap-8 md:py-[72px]',
        )}
      >
        <div className="flex flex-col gap-2 md:gap-3">
          {/* Phones already have the town picker, so here they only see the portals. */}
          <h2 id="towns" className={h2}>
            <span className="md:hidden">
              Towns with their own Better portal
            </span>
            <span className="hidden md:inline">
              Go straight to your city or town
            </span>
          </h2>
          <p className="text-ink-2 max-w-[40em] text-base md:text-[1.0625rem]">
            {portals.length} of {lgus.length} cities and towns have their own
            Better portal, built by volunteers from that town. Each one opens on
            its own site.
          </p>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))] gap-3 md:gap-4">
          {portals.map((l) => (
            <li
              key={l.id}
              className="border-navy flex flex-col border-2 bg-white"
            >
              <a
                href={l.better_lgu_url ?? undefined}
                rel="noreferrer"
                className="hover:bg-navy-tint active:bg-navy-tint flex flex-1 items-start gap-3 px-4 pt-4 pb-3"
              >
                {PORTAL_LOGOS[l.id] ? (
                  <Image
                    src={`/logos/better-lgus/${PORTAL_LOGOS[l.id]}`}
                    alt=""
                    width={52}
                    height={52}
                    className="size-13 shrink-0 object-contain"
                  />
                ) : null}
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="font-heading text-navy text-xl leading-snug font-semibold">
                    Better {l.name.replace(/^City of /, '')}
                  </span>
                  {/* Long addresses break only after a dot. */}
                  <span className="text-ink-2 text-[0.9375rem]">
                    {new URL(l.better_lgu_url ?? '').hostname
                      .split('.')
                      .map((part, n) => (
                        <Fragment key={n}>
                          {n ? (
                            <>
                              .<wbr />
                            </>
                          ) : null}
                          {part}
                        </Fragment>
                      ))}
                  </span>
                  <span className="sr-only">(opens their own site)</span>
                </span>
                <span aria-hidden="true" className="text-navy text-xl">
                  ↗
                </span>
              </a>
              <Link
                href={`/lgus/${l.id}`}
                className="border-rule text-navy hover:bg-navy-tint active:bg-navy-tint flex min-h-12 items-center border-t px-4 text-[0.9375rem] font-semibold underline underline-offset-4 md:min-h-11"
              >
                <span className="sr-only">{l.name}</span> On Better Bulacan
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-ink-2">
          No portal for your town yet?{' '}
          <Link href="/about#portals" className={textLink}>
            See how to start one
          </Link>
        </p>
        <div className="hidden flex-col gap-3 md:flex">
          <h3 className="text-xl font-semibold">
            All {lgus.length} cities and towns
          </h3>
          <ul className="border-ink grid grid-cols-[repeat(auto-fit,minmax(min(190px,100%),1fr))] border-t-2">
            {lgus.map(({ id, name, better_lgu_url }) => (
              <li key={id}>
                <Link
                  href={`/lgus/${id}`}
                  className="border-rule text-navy hover:bg-navy-tint active:bg-navy-tint hover:text-navy-ink active:text-navy-ink flex h-full min-h-13 flex-col justify-center border-b px-3 py-1 leading-snug font-semibold"
                >
                  {name}
                  {better_lgu_url ? (
                    <span className="text-ink-2 font-mono text-xs font-medium uppercase">
                      Has a Better portal
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JoinBand credits={[PHOTO_CREDITS.barasoain, PHOTO_CREDITS.angat]} />
    </main>
  );
}
