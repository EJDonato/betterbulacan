import { BETTERGOV_URL } from "@/lib/site";

export function BetaStrip() {
  return (
    <div className="bg-navy-2 text-white">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-[18px] py-1 text-sm md:px-6 lg:px-8">
        <span className="text-navy-2 bg-white px-3 py-0.5 font-mono text-xs font-bold tracking-[0.2em]">
          BETA
        </span>
        <p className="min-w-0 flex-1 basis-64 xl:whitespace-nowrap">
          Better Bulacan is built by volunteers of BetterGov.ph, a civic technology and open-source
          movement.
        </p>
        <a
          href={BETTERGOV_URL}
          rel="noreferrer"
          className="bg-navy-ink inline-flex min-h-11 items-center px-3 font-semibold text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:min-h-7"
        >
          Learn more about BetterGov
        </a>
      </div>
    </div>
  );
}
