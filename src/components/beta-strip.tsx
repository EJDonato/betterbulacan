import { BETTERGOV_URL } from '@/lib/site';

const MESSAGE =
  'Better Bulacan is built by volunteers of BetterGov.ph, a civic technology and open-source movement.';

export function BetaStrip() {
  return (
    <div className="bg-navy-2 text-white">
      <div className="flex items-center gap-x-4 px-[18px] py-1 text-sm md:px-6 lg:px-8">
        <span className="text-navy-2 shrink-0 bg-white px-3 py-0.5 font-mono text-xs font-bold tracking-[0.2em]">
          BETA
        </span>

        {/* Phone: the text scrolls past and is the link. Reduced motion: it wraps instead. */}
        <a
          href={BETTERGOV_URL}
          rel="noreferrer"
          className="min-w-0 flex-1 overflow-hidden py-1 md:hidden"
        >
          <span className="animate-marquee flex w-max motion-reduce:w-auto">
            <span className="pr-12 whitespace-nowrap motion-reduce:whitespace-normal">
              {MESSAGE}
            </span>
            <span
              aria-hidden="true"
              className="pr-12 whitespace-nowrap motion-reduce:hidden"
            >
              {MESSAGE}
            </span>
          </span>
        </a>

        <p className="hidden min-w-0 flex-1 md:block xl:whitespace-nowrap">
          {MESSAGE}
        </p>
        <a
          href={BETTERGOV_URL}
          rel="noreferrer"
          className="bg-navy-ink hidden min-h-7 items-center px-3 font-semibold text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:inline-flex"
        >
          Learn more about BetterGov
        </a>
      </div>
    </div>
  );
}
