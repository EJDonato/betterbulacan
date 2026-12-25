'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useSyncExternalStore } from 'react';

// The URL is the only place searches and filters are kept, e.g. /services?q=amilyar.
// Reading it as a store keeps typing in step with the URL and leaves the full list in the static HTML.
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('popstate', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('popstate', listener);
  };
}

export function useUrlParams() {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => '',
  );
  return new URLSearchParams(search);
}

export function setUrlParam(key: string, value: string) {
  const params = new URLSearchParams(window.location.search);
  if (value) params.set(key, value);
  else params.delete(key);
  const query = params.toString();
  window.history.replaceState(
    null,
    '',
    query ? `?${query}` : window.location.pathname,
  );
  notify();
}

// Catches links that change the query on the same page, like the nav link back to /services.
// Render it inside <Suspense>.
export function UrlWatcher() {
  const params = useSearchParams();
  useEffect(notify, [params]);
  return null;
}
