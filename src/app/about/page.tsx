import type { Metadata } from 'next';
import Link from 'next/link';
import { PageMasthead } from '@/components/page-masthead';
import { ReportErrorLink } from '@/components/report-error-link';
import { SourceLastChecked } from '@/components/source-last-checked';
import {
  CONTRIBUTE_URL,
  DISCORD_URL,
  REPO_URL,
  TEXT_LINK_CLASS,
} from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn why Better Bulacan exists, how volunteers check public data, and how you can help.',
};

export default function AboutPage() {
  return (
    <main>
      <PageMasthead
        title="About Better Bulacan"
        lede="A volunteer community project that makes Bulacan government information easier to find."
      />
      <div className="mx-auto flex max-w-[1040px] flex-col gap-10 px-[18px] py-10 md:px-6 md:py-12 lg:px-8">
        <section>
          <h2 className="text-ink text-2xl font-semibold">Mission</h2>
          <p className="text-ink-2 mt-3 max-w-2xl text-[17px]">
            Better Bulacan helps people find provincial services, city and town
            information, and public documents without hunting across many
            websites. We put the facts in one simple place, with the official
            source and the date a volunteer last checked it.
          </p>
        </section>

        <section>
          <h2 className="text-ink text-2xl font-semibold">
            How we get and check data
          </h2>
          <p className="text-ink-2 mt-3 max-w-2xl text-[17px]">
            We copy information from official sources such as Citizen&apos;s
            Charters, LGU websites, and published transparency documents. We do
            not guess missing details. A second volunteer cross-checks each data
            change before it goes live.
          </p>
          <div className="border-rule bg-paper-2 mt-4 border p-4">
            <p className="text-ink-2 font-mono text-[11px] tracking-wide uppercase">
              Example
            </p>
            <p className="text-ink mt-2 text-sm">
              Every record shows where it came from.
            </p>
            <div className="mt-2">
              <SourceLastChecked
                sourceName="Better Bulacan data rules"
                sourceUrl={`${REPO_URL}/blob/main/data/README.md`}
                lastChecked="2026-12-21"
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-ink text-2xl font-semibold">
            Team and contributors
          </h2>
          <p className="text-ink-2 mt-3 max-w-2xl text-[17px]">
            Better Bulacan is made by volunteers. See everyone who has helped on
            the{' '}
            <Link
              href={`${REPO_URL}/graphs/contributors`}
              className={TEXT_LINK_CLASS}
            >
              GitHub contributors page
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-ink text-2xl font-semibold">Disclaimer</h2>
          <p className="text-ink-2 mt-3 max-w-2xl text-[17px]">
            This is a community project, not an official government website. We
            are independent of any politician, party, or government office. For
            official transactions, use the office or website named in the
            source.
          </p>
        </section>

        <section>
          <h2 className="text-ink text-2xl font-semibold">How to contribute</h2>
          <p className="text-ink-2 mt-3 max-w-2xl text-[17px]">
            Anyone can help gather data, write, design, or code. Start with the{' '}
            <Link href={CONTRIBUTE_URL} className={TEXT_LINK_CLASS}>
              contributing guide
            </Link>{' '}
            or join the conversation on{' '}
            <Link href={DISCORD_URL} className={TEXT_LINK_CLASS}>
              Discord
            </Link>
            . You can also open the project on{' '}
            <Link href={REPO_URL} className={TEXT_LINK_CLASS}>
              GitHub
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-ink text-2xl font-semibold">Found a mistake?</h2>
          <p className="text-ink-2 mt-3 max-w-2xl text-[17px]">
            Tell us and a volunteer will check it against the official source.
          </p>
          <ReportErrorLink className={TEXT_LINK_CLASS} />
        </section>
      </div>
    </main>
  );
}
