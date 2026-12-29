import Link from 'next/link';
import { SourceLastChecked } from '@/components/source-last-checked';
import type { Budget } from '@/lib/data';
import { CONTAINER_CLASS } from '@/lib/site';
import { cn } from '@/lib/utils';

// Colour-blind-safe categorical colours, checked against this section's background.
// Each part is also named in the list, so colour is never the only way to tell them apart.
const COLORS = [
  'bg-[#257de0]',
  'bg-[#f47230]',
  'bg-[#00b894]',
  'bg-[#f2a600]',
  'bg-[#ee7fac]',
  'bg-[#008a17]',
];
// Light grey: the part not shown here.
const REST = 'bg-rule';

const amount = (s: string) => Number(s.replaceAll(',', ''));
const percent = (n: number) => `${n.toFixed(1)}%`;

export function BudgetBreakdown({
  budget,
  textLink,
  h2,
}: {
  budget: Budget;
  textLink: string;
  h2: string;
}) {
  const total = amount(budget.total);
  const parts = budget.lines.map((l, i) => ({
    ...l,
    share: (amount(l.amount) / total) * 100,
    color: COLORS[i],
  }));
  const rest = 100 - parts.reduce((n, p) => n + p.share, 0);
  // Not printed in the budget: the total minus the lines above, counted in centavos to avoid rounding errors.
  const restCentavos =
    Math.round(total * 100) -
    parts.reduce((n, p) => n + Math.round(amount(p.amount) * 100), 0);
  const restAmount = (restCentavos / 100).toLocaleString('en-US', {
    minimumFractionDigits: 2,
  });

  return (
    <section
      aria-labelledby="budget"
      className="border-rule bg-paper-2 border-t"
    >
      <div
        className={cn(
          CONTAINER_CLASS,
          'flex flex-wrap gap-x-16 gap-y-6 py-[26px] md:py-[71px]',
        )}
      >
        <div className="flex flex-[1_1_360px] flex-col gap-2 md:gap-3">
          <h2 id="budget" className={h2}>
            Where the Province&apos;s money goes
          </h2>
          <p className="mt-4 font-mono text-[0.8125rem] font-medium tracking-wider uppercase md:mt-6 md:text-sm">
            {budget.year} · Annual Budget · Provincial Government
          </p>
          {/* Rounded for reading at a glance. The exact total, as written, is in the sentence below. */}
          <p className="font-heading leading-none font-bold tracking-tight">
            <span className="text-[3rem] md:text-[4.5rem]">
              ₱{(total / 1e9).toFixed(2)}
            </span>{' '}
            <span className="text-2xl md:text-[2.125rem]">billion</span>
          </p>
          <p className="text-ink-2 mt-2 max-w-[34em] text-base md:text-[1.0625rem]">
            The Provincial Government of Bulacan&apos;s own budget for{' '}
            {budget.year}: ₱{budget.total} in total. Each city and town has a
            separate budget, not counted here.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6">
            <a
              href={budget.url}
              rel="noreferrer"
              className="bg-navy hover:bg-navy-2 active:bg-navy-2 inline-flex min-h-12 items-center px-5 font-semibold text-white"
            >
              Open the full budget (PDF)
            </a>
            <Link href="/transparency" className={textLink}>
              Browse all documents
            </Link>
          </div>
        </div>

        <div className="min-w-0 flex-[1_1_520px]">
          {/* The list below says the same in text, so screen readers skip the bar. */}
          <div aria-hidden="true" className="flex h-3">
            {parts.map((p) => (
              <span
                key={p.name}
                title={`${p.name}: ${percent(p.share)}`}
                className={p.color}
                style={{ width: `${p.share}%` }}
              />
            ))}
            <span
              title={`Everything else: ${percent(rest)}`}
              className={cn(REST, 'flex-1')}
            />
          </div>

          <p className="text-ink-2 mt-5 text-sm">
            The {parts.length} largest lines, with names and amounts as written
            in the budget, and each one&apos;s share of the total.
            &ldquo;Everything else&rdquo; is the total minus these lines.
          </p>
          <ul className="border-ink mt-2 border-t-2">
            {parts.map((p) => (
              <li
                key={p.name}
                className="border-rule flex min-h-12 items-center gap-3 border-b py-2"
              >
                <span
                  aria-hidden="true"
                  className={cn('size-3.5 flex-none', p.color)}
                />
                <span className="min-w-0 flex-1 leading-snug">
                  {p.name}
                  <span className="text-ink-2 block font-mono text-sm tabular-nums">
                    ₱{p.amount}
                  </span>
                </span>
                <span className="font-mono text-[0.9375rem] font-medium tabular-nums">
                  {percent(p.share)}
                </span>
              </li>
            ))}
            <li className="border-rule flex min-h-12 items-center gap-3 border-b py-2">
              <span
                aria-hidden="true"
                className={cn('size-3.5 flex-none', REST)}
              />
              <span className="min-w-0 flex-1 leading-snug">
                Everything else.{' '}
                <a
                  href={budget.url}
                  rel="noreferrer"
                  className="text-navy font-semibold underline underline-offset-4"
                >
                  See every line in the PDF
                </a>
                <span className="text-ink-2 block font-mono text-sm tabular-nums">
                  ₱{restAmount}
                </span>
              </span>
              <span className="font-mono text-[0.9375rem] font-medium tabular-nums">
                {percent(rest)}
              </span>
            </li>
          </ul>
          <div className="mt-3">
            <SourceLastChecked
              sourceName={`Annual Budget ${budget.year}, p. 7–9`}
              sourceUrl={budget.url}
              lastChecked={budget.last_checked}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
