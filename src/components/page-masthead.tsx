import Link from 'next/link';
import type { ReactNode } from 'react';
import { CONTAINER_CLASS } from '@/lib/site';
import { cn } from '@/lib/utils';

type PageMastheadProps = {
  title: string;
  lede?: string;
  // A link back to the list this page belongs to, shown above the title.
  back?: { href: string; label: string };
  // Shown beside the title on wide screens and under it on phones, like a search box.
  children?: ReactNode;
};

// The slim navy title bar of every inner page. No photo, so the content shows right away.
export function PageMasthead({
  title,
  lede,
  back,
  children,
}: PageMastheadProps) {
  return (
    <section className="band bg-navy-ink text-white">
      <div
        className={cn(
          CONTAINER_CLASS,
          'flex flex-wrap items-center justify-between gap-x-16 gap-y-4 py-5 md:py-6',
        )}
      >
        <div className="min-w-0 flex-[1_1_480px]">
          {back ? (
            <Link
              href={back.href}
              className="inline-flex min-h-11 items-center text-base underline underline-offset-4 md:min-h-8"
            >
              {back.label}
            </Link>
          ) : null}
          <h1 className="text-[clamp(1.875rem,3vw,2.625rem)] leading-[1.08] font-bold tracking-tight break-words">
            {title}
          </h1>
          {lede ? (
            <p className="mt-1.5 max-w-[38em] text-[1.0625rem] leading-snug">
              {lede}
            </p>
          ) : null}
        </div>
        {children ? (
          <div className="max-w-[560px] min-w-0 flex-[1_1_420px]">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
