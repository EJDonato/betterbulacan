import Image from 'next/image';
import Link from 'next/link';
import { ReportErrorLink } from '@/components/report-error-link';
import { BETTERGOV_URL, CONTAINER_CLASS, REPO_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

const link = 'flex min-h-11 items-center underline underline-offset-4';

export function SiteFooter() {
  return (
    <footer className="band bg-navy-ink text-[0.9375rem] text-white">
      <div
        className={cn(
          CONTAINER_CLASS,
          'flex flex-wrap items-center justify-between gap-x-8 gap-y-1 pt-5 pb-6 md:pb-7',
        )}
      >
        <div className="basis-full pb-2">
          <Link href="/" className="inline-flex min-h-11 items-center">
            <Image
              src="/logos/better-bulacan-logo-white.svg"
              alt="Better Bulacan"
              width={121}
              height={48}
              className="h-12 w-auto"
            />
          </Link>
        </div>
        <p>
          Better Bulacan is a community project, not an official government
          website. Built by volunteers of{' '}
          <a
            href={BETTERGOV_URL}
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            BetterGov.ph
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-x-5 md:gap-x-6">
          <Link href={REPO_URL} className={link}>
            GitHub
          </Link>
          <Link href="/about#help" className={link}>
            Contribute
          </Link>
          <ReportErrorLink className={link} />
        </div>
      </div>
    </footer>
  );
}
