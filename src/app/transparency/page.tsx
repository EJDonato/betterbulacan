import type { Metadata } from 'next';
import { FilterableList, type ListItem } from '@/components/filterable-list';
import { PageMasthead } from '@/components/page-masthead';
import { documents, lguName } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Transparency',
  description:
    "Public documents from Bulacan, including Citizen's Charters and budget disclosures, with their official sources.",
};

const items: ListItem[] = documents.map((d) => ({
  id: d.id,
  title: d.title,
  href: d.url,
  external: true,
  lines: [
    lguName(d.lgu),
    [d.document_type, d.year].filter(Boolean).join(', '),
    d.notes ?? '',
  ].filter(Boolean),
  filters: {
    LGU: lguName(d.lgu),
    Year: d.year ? String(d.year) : '',
    Type: d.document_type ?? '',
  },
  footer: {
    label: 'Official source',
    url: d.source_url,
    note: `Added ${d.date_added}`,
  },
}));

export default function TransparencyPage() {
  return (
    <main>
      <PageMasthead
        title="Transparency"
        lede="Citizen's Charters, budgets, and other public documents, with a link to each official source. This library is still being filled in."
      />
      <div className="mx-auto max-w-[1040px] px-[18px] py-10 md:px-6 md:py-12 lg:px-8">
        <FilterableList
          items={items}
          filterNames={['LGU', 'Year', 'Type']}
          emptyText="No documents match your search. Try a different word or clear a filter."
        />
      </div>
    </main>
  );
}
