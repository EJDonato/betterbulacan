'use client';

import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { REPORT_ERROR_URL, SITE_URL } from '@/lib/site';

function reportHref(pageUrl: string) {
  return `${REPORT_ERROR_URL}&title=${encodeURIComponent(`[Data error] ${pageUrl}`)}&page=${encodeURIComponent(pageUrl)}`;
}

function subscribe() {
  return () => {};
}

export function ReportErrorLink({ className }: { className?: string }) {
  const pathname = usePathname();
  const origin = useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => SITE_URL,
  );
  const pageUrl = `${origin}${pathname}`;

  return (
    <a href={reportHref(pageUrl)} className={className}>
      Report an error
    </a>
  );
}
