import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/page-masthead";
import { CONTRIBUTE_URL, TEXT_LINK_CLASS } from "@/lib/site";

export const metadata: Metadata = {
  description:
    "Find Bulacan government services and public information in one simple community site.",
};

export default function Home() {
  return (
    <main>
      <PageMasthead
        variant="hero"
        title="Find Bulacan government information in one place"
        lede="Better Bulacan is a community project that gathers provincial services, city and town links, and public documents. We are not an official government website."
      />
      <section className="mx-auto max-w-[1040px] px-[18px] py-10 md:px-6 md:py-12 lg:px-8">
        <p className="text-ink-2 max-w-2xl text-[17px]">
          Want to help? Read{" "}
          <Link href={CONTRIBUTE_URL} className={TEXT_LINK_CLASS}>
            how to contribute
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
