import type { Metadata } from "next";
import { PageMasthead } from "@/components/page-masthead";

export const metadata: Metadata = {
  title: "Transparency",
  description:
    "Public documents from Bulacan, including Citizen's Charters and budget disclosures, with their official sources.",
};

export default function Page() {
  return (
    <main>
      <PageMasthead
        title="Transparency"
        lede="Citizen's Charters, budgets, and other public documents, with a link to each official source. This library is still being filled in."
      />
    </main>
  );
}
