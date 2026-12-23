import type { Metadata } from 'next';
import Link from 'next/link';
import { PageMasthead } from '@/components/page-masthead';
import { TEXT_LINK_CLASS } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Page not found',
  description:
    'The page you asked for is not on Better Bulacan. Go back to the home page.',
};

export default function NotFound() {
  return (
    <main>
      <PageMasthead
        title="Page not found"
        lede="That address is not on this site. Check the link, or go back to the home page."
      />
      <div className="mx-auto max-w-[1040px] px-[18px] py-12 md:px-6 lg:px-8">
        <Link href="/" className={TEXT_LINK_CLASS}>
          Back to Home
        </Link>
      </div>
    </main>
  );
}
