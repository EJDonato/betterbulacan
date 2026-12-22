import type { Metadata } from "next";
import { PageMasthead } from "@/components/page-masthead";
import { SourceLastChecked } from "@/components/source-last-checked";
import lgus from "../../../data/lgus.json";

export const metadata: Metadata = {
  title: "Municipalities & Cities",
  description:
    "A directory of Bulacan cities and municipalities, with links to official sites and Better LGU portals.",
};

export default function Page() {
  return (
    <main>
      <PageMasthead
        title="Municipalities & Cities"
        lede="Find each Bulacan city and town, then open its official site or Better LGU portal. Real listings are still being collected."
      />
      <section className="mx-auto max-w-[1040px] px-[18px] py-10 md:px-6 md:py-12 lg:px-8">
        <ul className="divide-rule border-rule divide-y border-y">
          {lgus.map((lgu) => (
            <li key={lgu.id} className="py-5">
              <h2 className="text-ink text-lg font-semibold">{lgu.name}</h2>
              <p className="text-ink-2 mt-1 text-sm capitalize">{lgu.type}</p>
              <div className="mt-2">
                <SourceLastChecked
                  sourceName="Example source"
                  sourceUrl={lgu.source_url}
                  lastChecked={lgu.last_checked}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
