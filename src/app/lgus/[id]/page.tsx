import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageMasthead } from '@/components/page-masthead';
import { ReportErrorLink } from '@/components/report-error-link';
import { SourceLastChecked } from '@/components/source-last-checked';
import { lgus, typeLabel } from '@/lib/data';
import { TEXT_LINK_CLASS } from '@/lib/site';

export const generateStaticParams = () => lgus.map(({ id }) => ({ id }));

export async function generateMetadata({
  params,
}: PageProps<'/lgus/[id]'>): Promise<Metadata> {
  const { id } = await params;
  const lgu = lgus.find((l) => l.id === id);
  return {
    title: lgu?.name,
    description:
      lgu &&
      `${typeLabel(lgu.type)} of Bulacan: official website and contact details.`,
  };
}

export default async function LguPage({ params }: PageProps<'/lgus/[id]'>) {
  const { id } = await params;
  const lgu = lgus.find((l) => l.id === id);
  if (!lgu) notFound();

  // Prefer the Better LGU portal; fall back to the official website.
  const link = lgu.better_lgu_url
    ? { href: lgu.better_lgu_url, label: 'Open its Better LGU portal' }
    : lgu.website
      ? { href: lgu.website, label: 'Open its official website' }
      : null;

  return (
    <main>
      <PageMasthead
        title={lgu.name}
        lede={`${typeLabel(lgu.type)} in Bulacan`}
      />
      <div className="mx-auto flex max-w-[1040px] flex-col gap-8 px-[18px] py-10 md:px-6 md:py-12 lg:px-8">
        {link ? (
          <a href={link.href} className={TEXT_LINK_CLASS} rel="noreferrer">
            {link.label}
          </a>
        ) : null}
        {lgu.contact ? (
          <section>
            <h2 className="text-ink text-2xl font-semibold">Contact</h2>
            <p className="text-ink-2 mt-3 max-w-2xl text-[17px] break-words">
              {lgu.contact}
            </p>
          </section>
        ) : null}
        {lgu.notes ? <p className="text-ink-2 max-w-2xl">{lgu.notes}</p> : null}
        <div className="flex flex-col gap-2">
          <SourceLastChecked
            sourceName="Official source"
            sourceUrl={lgu.source_url}
            lastChecked={lgu.last_checked}
          />
          <ReportErrorLink className={TEXT_LINK_CLASS} />
        </div>
      </div>
    </main>
  );
}
