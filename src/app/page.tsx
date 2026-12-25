import type { Metadata } from 'next';
import Link from 'next/link';
import { Compass, MapPin } from 'lucide-react';
import { latestUpdates } from '@/lib/data';
import { formatDate } from '@/lib/format-date';
import {
  CONTRIBUTE_URL,
  DISCORD_URL,
  REPO_URL,
  TEXT_LINK_CLASS,
} from '@/lib/site';

export const metadata: Metadata = {
  description:
    'Find Bulacan government services and public information in one simple community site.',
};

const QUICK_LINKS = [
  {
    href: '/services',
    title: 'Provincial Services',
    text: "Requirements, fees, and processing time from the Citizen's Charter.",
  },
  {
    href: '/lgus',
    title: 'Municipalities & Cities',
    text: 'Find your city or town and its official website.',
  },
  {
    href: '/transparency',
    title: 'Transparency',
    text: "Budgets, Citizen's Charters, and other public documents.",
  },
  {
    href: '/hotlines',
    title: 'Emergency Hotlines',
    text: 'Rescue, police, fire, and hospital numbers you can tap to call.',
  },
];

const heroButton =
  'inline-flex min-h-12 items-center gap-2 px-5 text-base font-semibold hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

const wrap = 'mx-auto max-w-[1040px] px-[18px] py-10 md:px-6 md:py-12 lg:px-8';

export default function HomePage() {
  return (
    <main>
      <section className="from-navy-2 to-navy-ink flex min-h-[calc(100svh-6rem)] items-center bg-linear-to-br text-white">
        <div className="mx-auto w-full max-w-[1040px] px-[18px] py-12 md:px-6 lg:px-8">
          <p className="text-sm font-bold tracking-[0.12em] uppercase md:text-base">
            Built by Bulakeños, for Bulakeños
          </p>
          <h1 className="font-heading mt-5 text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-bold tracking-tight break-words">
            Find Bulacan government information in one place.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed md:text-xl">
            Better Bulacan is a community project that gathers provincial
            services, city and town links, and public documents. We are not an
            official government website.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/services"
              className={`${heroButton} text-navy-ink bg-white`}
            >
              <Compass aria-hidden="true" className="size-5" />
              Browse Provincial Services
            </Link>
            <Link
              href="/lgus"
              className={`${heroButton} border-2 border-white text-white`}
            >
              <MapPin aria-hidden="true" className="size-5" />
              Find your city or town
            </Link>
          </div>
        </div>
      </section>

      <section className={wrap} aria-labelledby="start">
        <h2 id="start" className="text-ink text-2xl font-semibold">
          Where do you want to start?
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {QUICK_LINKS.map(({ href, title, text }) => (
            <li key={href}>
              <Link
                href={href}
                className="border-rule hover:border-navy hover:bg-navy-tint focus-visible:outline-navy group flex h-full min-h-11 flex-col border p-5 focus-visible:outline-2"
              >
                <span className="text-ink text-xl font-semibold">{title}</span>
                <span className="text-ink-2 mt-2 flex-1">{text}</span>
                <span className="text-navy mt-4 font-semibold">
                  Open <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} pt-0 md:pt-0`} aria-labelledby="updates">
        <h2 id="updates" className="text-ink text-2xl font-semibold">
          Latest updates
        </h2>
        <ul className="border-rule mt-4 border-t">
          {latestUpdates(5).map(({ href, title, detail, label, date }) => (
            <li key={href} className="border-rule border-b py-3">
              <Link href={href} className={TEXT_LINK_CLASS}>
                {title}
              </Link>
              <p className="text-ink-2 text-sm">
                {detail} · {label} {formatDate(date)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="border-rule bg-paper-2 border-y"
        aria-labelledby="about"
      >
        <div className={wrap}>
          <h2 id="about" className="text-ink text-2xl font-semibold">
            Where the information comes from
          </h2>
          <p className="text-ink-2 mt-3 max-w-2xl text-[17px]">
            Volunteers copy details from official sources and show the link and
            the date they last checked it. Spotted a mistake? Every page has a
            &ldquo;Report an error&rdquo; link.{' '}
            <Link href="/about" className={TEXT_LINK_CLASS}>
              Read more about the project
            </Link>
            .
          </p>
        </div>
      </section>

      <section className={wrap} aria-labelledby="help">
        <h2 id="help" className="text-ink text-2xl font-semibold">
          Help build it
        </h2>
        <p className="text-ink-2 mt-3 max-w-2xl text-[17px]">
          You don&apos;t need to code. Checking a link or copying a figure from
          an official document helps too.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <Link href={CONTRIBUTE_URL} className={TEXT_LINK_CLASS}>
            How to contribute
          </Link>
          <Link href={REPO_URL} className={TEXT_LINK_CLASS}>
            GitHub
          </Link>
          <Link href={DISCORD_URL} className={TEXT_LINK_CLASS}>
            Discord
          </Link>
        </div>
      </section>
    </main>
  );
}
