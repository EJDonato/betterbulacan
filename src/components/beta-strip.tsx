import { BETTERGOV_URL } from "@/lib/site";

export function BetaStrip() {
  return (
    <div className="bg-navy-2 text-white">
      <div className="mx-auto flex max-w-[1040px] flex-wrap items-center gap-x-4 gap-y-2 px-[18px] py-2 text-sm md:px-6 lg:px-8">
        <span className="text-navy-2 bg-white px-3 py-1 font-mono text-xs font-bold tracking-[0.2em]">
          BETA
        </span>
        <p className="min-w-0 flex-1 basis-64">
          Better Bulacan is built by volunteers of BetterGov.ph, a civic technology and open-source
          movement.
        </p>
        <a
          href={BETTERGOV_URL}
          rel="noreferrer"
          className="bg-navy-ink inline-flex min-h-11 items-center px-4 font-semibold text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Learn more about BetterGov
        </a>
      </div>
    </div>
  );
}
