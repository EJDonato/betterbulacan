import Link from "next/link";
import { CONTRIBUTE_URL, REPO_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>Better Bulacan is a community project, not an official government website.</p>
        <div className="flex gap-4">
          <Link href={REPO_URL} className="underline underline-offset-4">
            GitHub
          </Link>
          <Link href={CONTRIBUTE_URL} className="underline underline-offset-4">
            Contribute
          </Link>
        </div>
      </div>
    </footer>
  );
}
