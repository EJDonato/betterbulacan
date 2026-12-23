import Link from 'next/link';
import { ReportErrorLink } from '@/components/report-error-link';
import { CONTRIBUTE_URL, REPO_URL, TEXT_LINK_CLASS } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="border-rule bg-paper-2 border-t">
      <div className="text-ink-2 mx-auto flex max-w-[1040px] flex-col gap-2 px-[18px] py-4 md:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p className="max-w-xl py-2">
          Better Bulacan is a community project, not an official government
          website.
        </p>
        <div className="flex flex-wrap gap-x-4">
          <Link href={REPO_URL} className={TEXT_LINK_CLASS}>
            GitHub
          </Link>
          <Link href={CONTRIBUTE_URL} className={TEXT_LINK_CLASS}>
            Contribute
          </Link>
          <ReportErrorLink className={TEXT_LINK_CLASS} />
        </div>
      </div>
    </footer>
  );
}
