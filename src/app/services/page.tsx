import type { Metadata } from "next";
import { PageMasthead } from "@/components/page-masthead";

export const metadata: Metadata = {
  title: "Provincial Services",
  description:
    "Provincial services from the Bulacan Citizen's Charter, including requirements, fees, and processing time.",
};

export default function Page() {
  return (
    <main>
      <PageMasthead
        title="Provincial Services"
        lede="Requirements, steps, fees, and processing time from the provincial Citizen's Charter. This page is still being filled in."
      />
    </main>
  );
}
