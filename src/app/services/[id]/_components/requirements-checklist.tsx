'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

// Lines ending in ":" introduce the items under them, like "Kahit alin sa mga sumusunod:",
// so they're shown as text, not as something to tick.
export function RequirementsChecklist({ items }: { items: string[] }) {
  const [ticked, setTicked] = useState<Set<number>>(new Set());

  function flip(n: number) {
    const next = new Set(ticked);
    if (!next.delete(n)) next.add(n);
    setTicked(next);
  }

  return (
    <ul lang="fil" className="flex flex-col gap-2">
      {items.map((item, n) =>
        item.trim().endsWith(':') ? (
          <li key={n} className="text-ink-2 pt-2 first:pt-0">
            {item}
          </li>
        ) : (
          <li key={n}>
            <label
              className={cn(
                'border-rule-2 flex min-h-14 cursor-pointer items-center gap-3.5 border px-3.5 py-2 md:min-h-15 md:gap-4 md:px-4',
                ticked.has(n) && 'bg-navy-tint',
              )}
            >
              <input
                type="checkbox"
                checked={ticked.has(n)}
                onChange={() => flip(n)}
                className="accent-navy size-6 flex-none"
              />
              <span className="text-lg leading-snug font-semibold break-words">
                {item}
              </span>
            </label>
          </li>
        ),
      )}
    </ul>
  );
}
