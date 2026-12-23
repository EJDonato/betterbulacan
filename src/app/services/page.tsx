import type { Metadata } from 'next';
import { FilterableList, type ListItem } from '@/components/filterable-list';
import { PageMasthead } from '@/components/page-masthead';
import { services } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Provincial Services',
  description:
    "Provincial services from the Bulacan Citizen's Charter, including requirements, fees, and processing time.",
};

const items: ListItem[] = services.map((s) => ({
  id: s.id,
  title: s.name,
  href: `/services/${s.id}`,
  lines: [
    s.category,
    s.fees && `Fees: ${s.fees}`,
    s.processing_time && `Processing time: ${s.processing_time}`,
  ].filter((l): l is string => !!l),
  searchText: [...(s.requirements ?? []), ...(s.steps ?? [])].join(' '),
  filters: { Category: s.category ?? '' },
}));

export default function ServicesPage() {
  return (
    <main>
      <PageMasthead
        title="Provincial Services"
        lede="Requirements, steps, fees, and processing time from the provincial Citizen's Charter. This page is still being filled in."
      />
      <div className="mx-auto max-w-[1040px] px-[18px] py-10 md:px-6 md:py-12 lg:px-8">
        <FilterableList
          items={items}
          filterNames={['Category']}
          emptyText="No services match your search. Try a different word or clear the category."
        />
      </div>
    </main>
  );
}
