import type { Metadata } from 'next';
import { BulacanMap } from '@/components/bulacan-map';
import { JoinBand } from '@/components/join-band';
import { PageMasthead } from '@/components/page-masthead';
import { ReportErrorLink } from '@/components/report-error-link';
import { lgus } from '@/lib/data';
import { formatDate } from '@/lib/format-date';
import {
  CONTAINER_CLASS,
  DISCORD_URL,
  REPO_URL,
  TEXT_LINK_CLASS,
} from '@/lib/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn why Better Bulacan exists, how volunteers check public data, and how you can help.',
};

const STEPS = [
  ['Find it', 'A volunteer copies it from an official document or website.'],
  ['Link it', 'The source link and page number are saved with it.'],
  ['Check it', 'A maintainer compares the two before it goes live.'],
  ['Date it', 'The page shows the day someone last checked.'],
];

const PROMISES = [
  ['Nonpartisan', 'No campaigning, and no promoting politicians or parties.'],
  ['Sourced', 'Every piece of data links to its official source.'],
  ['Open', 'The code and data are public. Anyone can help check them.'],
  ['Volunteer-friendly', 'Small tasks, and no deadlines forced on anyone.'],
];

// shortcut: hand-picked open issues, so update this list when they close; upgrade to reading the issues at build time if it gets stale.
const TASKS = [
  {
    issue: 54,
    title: 'Check the emergency numbers',
    text: 'Compare our hotline numbers with their official pages and note the date.',
    skill: 'No code',
  },
  {
    issue: 55,
    title: 'Spot-check services against the Charter',
    text: "Compare a few services with their page in the Citizen's Charter.",
    skill: 'No code',
  },
  {
    issue: 53,
    title: 'Cross-check the town data',
    text: 'Check each city and town against the Province’s website.',
    skill: 'No code',
  },
  {
    issue: 56,
    title: 'Review the map',
    text: 'If you know Bulacan, check that each town sits in the right place.',
    skill: 'No code',
  },
];

const portals = lgus.filter((l) => l.better_lgu_url);
const LIVE = 'fill-navy-2';
const NONE = 'fill-[#dde4ee]';
const portalsChecked = portals
  .map((l) => l.last_checked)
  .sort()
  .at(-1);

const h2 = 'text-2xl leading-tight font-bold tracking-tight md:text-[2.125rem]';

export default function AboutPage() {
  return (
    <main>
      <PageMasthead
        title="We are neighbors, not the government."
        lede="Better Bulacan is a nonpartisan volunteer community. We gather public information about the province and make it easier to find and understand."
      />

      <section className={cn(CONTAINER_CLASS, 'py-8 md:py-12')}>
        <h2 className="text-2xl leading-tight font-bold tracking-tight md:text-[1.75rem]">
          How a fact gets on this site
        </h2>
        <ol className="mt-5 grid gap-6 sm:grid-cols-2 md:mt-7 lg:grid-cols-4 lg:gap-8">
          {STEPS.map(([title, text], n) => (
            <li key={title} className="border-navy border-t-4 pt-4">
              <h3 className="text-xl font-semibold">
                {n + 1}. {title}
              </h3>
              <p className="text-ink-2 mt-1">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-rule bg-paper-2 border-y">
        <div
          className={cn(
            CONTAINER_CLASS,
            'flex flex-wrap gap-x-16 gap-y-5 py-8 md:py-11',
          )}
        >
          <h2 className="flex-[1_1_300px] text-2xl leading-tight font-bold tracking-tight md:text-[1.75rem]">
            What we promise
          </h2>
          <dl className="border-ink flex-[2_1_560px] border-t-2">
            {PROMISES.map(([term, text]) => (
              <div
                key={term}
                className="border-rule flex flex-wrap gap-x-16 gap-y-1 border-b py-4 md:py-5"
              >
                <dt className="w-44 text-lg font-semibold">{term}</dt>
                <dd className="text-ink-2 min-w-0 flex-1 basis-60">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="help" aria-labelledby="help-title" className="scroll-mt-4">
        <div
          className={cn(
            CONTAINER_CLASS,
            'flex flex-wrap items-center justify-between gap-4 pt-10 md:pt-14',
          )}
        >
          <div>
            <h2 id="help-title" className={h2}>
              Help build Better Bulacan
            </h2>
            <p className="text-ink-2 mt-1">
              You don&apos;t need to code. Pick a small task below, and comment{' '}
              <code className="bg-paper-2 px-1.5 py-0.5 font-mono text-sm">
                /take
              </code>{' '}
              on the issue to make it yours.
            </p>
          </div>
          <a
            href={DISCORD_URL}
            className="border-navy text-navy hover:bg-navy-tint active:bg-navy-tint flex min-h-12 items-center border-2 px-5 font-semibold"
          >
            Join the Discord
          </a>
        </div>
        <div className={cn(CONTAINER_CLASS, 'pt-6 pb-10 md:pb-14')}>
          <ul className="border-ink border-t-2">
            {TASKS.map((t) => (
              <li
                key={t.issue}
                className="border-rule flex flex-wrap items-center gap-x-8 gap-y-2 border-b px-2 py-4"
              >
                <div className="min-w-0 flex-[1_1_420px]">
                  <h3 className="text-[1.1875rem] font-semibold">{t.title}</h3>
                  <p className="text-ink-2">{t.text}</p>
                </div>
                <span className="w-32 font-medium">{t.skill}</span>
                <a
                  href={`${REPO_URL}/issues/${t.issue}`}
                  className="border-navy text-navy hover:bg-navy-tint active:bg-navy-tint flex min-h-12 items-center border-2 px-5 font-semibold"
                >
                  I&apos;ll do this
                  <span className="sr-only">: {t.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2">
            <a
              href={`${REPO_URL}/issues?q=is%3Aopen+label%3A%22help+wanted%22`}
              className={TEXT_LINK_CLASS}
            >
              See every open task on GitHub
            </a>
          </p>
        </div>
      </section>

      <section
        aria-labelledby="portals"
        className="border-rule bg-paper-2 border-y"
      >
        <div
          className={cn(
            CONTAINER_CLASS,
            'flex flex-wrap items-center gap-x-16 gap-y-8 py-10 md:py-14',
          )}
        >
          <div className="min-w-0 flex-[1_1_440px]">
            <h2 id="portals" className={h2}>
              {portals.length} of {lgus.length} cities and towns have a Better
              portal
            </h2>
            <p className="text-ink-2 mt-3 text-lg">
              Each portal is built by people from that town. If yours is gray,
              you could be the one who starts it.
            </p>
            <ul className="border-ink mt-6 border-t-2">
              {portals.map((l) => (
                <li key={l.id}>
                  <a
                    href={l.better_lgu_url ?? undefined}
                    rel="noreferrer"
                    className="border-rule hover:bg-navy-tint active:bg-navy-tint flex flex-wrap justify-between gap-x-4 border-b px-2 py-3.5"
                  >
                    <span className="text-ink font-semibold">{l.name}</span>
                    <span className="text-navy break-all">
                      {new URL(l.better_lgu_url ?? '').hostname}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 flex-[1_1_440px]">
            <BulacanMap
              towns={lgus}
              fills={Object.fromEntries(
                lgus.map((l) => [l.id, l.better_lgu_url ? LIVE : NONE]),
              )}
              legend={[
                { label: `Has a portal (${portals.length})`, className: LIVE },
                {
                  label: `None listed (${lgus.length - portals.length})`,
                  className: NONE,
                },
              ]}
            />
          </div>
        </div>
      </section>

      <div className={cn(CONTAINER_CLASS, 'py-8')}>
        <div className="border-rule flex flex-wrap items-center justify-between gap-x-6 border-t pt-3.5">
          <p className="font-mono text-[0.8125rem] leading-relaxed font-medium uppercase md:text-sm">
            Portal links collected by volunteers
            {portalsChecked
              ? ` · Last checked ${formatDate(portalsChecked)}`
              : ''}
          </p>
          <div className="flex flex-wrap gap-x-6">
            <a
              href={`${REPO_URL}/graphs/contributors`}
              className={TEXT_LINK_CLASS}
            >
              Everyone who has helped
            </a>
            <ReportErrorLink className={TEXT_LINK_CLASS} />
          </div>
        </div>
      </div>

      <JoinBand />
    </main>
  );
}
