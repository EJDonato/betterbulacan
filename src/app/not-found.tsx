import type { Metadata } from 'next';
import Link from 'next/link';
import { PageMasthead } from '@/components/page-masthead';
import { CONTAINER_CLASS, TEXT_LINK_CLASS } from '@/lib/site';
import { cn } from '@/lib/utils';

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
      <div className={cn(CONTAINER_CLASS, 'py-12')}>
        <Link href="/" className={TEXT_LINK_CLASS}>
          Back to Home
        </Link>
      </div>
    </main>
  );
}
