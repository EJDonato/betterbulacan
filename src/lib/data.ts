import documentsJson from '../../data/documents.json';
import hotlinesJson from '../../data/hotlines.json';
import lgusJson from '../../data/lgus.json';
import servicesJson from '../../data/services.json';

export type Lgu = {
  id: string;
  name: string;
  type: 'city' | 'municipality';
  website?: string;
  better_lgu_url?: string | null;
  contact?: string;
  notes?: string;
  source_url: string;
  last_checked: string;
};

export type Service = {
  id: string;
  name: string;
  category?: string;
  requirements?: string[];
  steps?: string[];
  fees?: string;
  processing_time?: string;
  office?: string;
  contact?: string;
  notes?: string;
  source_url: string;
  source_page?: string;
  last_checked: string;
};

export type Document = {
  id: string;
  title: string;
  lgu: string;
  year?: number;
  document_type?: string;
  url: string;
  notes?: string;
  source_url: string;
  date_added: string;
};

export type Hotline = {
  id: string;
  name: string;
  lgu: string;
  category: 'Rescue' | 'Police' | 'Fire' | 'Medical';
  numbers: string[];
  notes?: string;
  source_url: string;
  last_checked: string;
};

// The JSON files are checked against data/schema/ by `npm run validate:data`.
export const lgus = lgusJson as Lgu[];
export const services = servicesJson as Service[];
export const documents = documentsJson as Document[];
export const hotlines = hotlinesJson as Hotline[];

// "province" marks entries of the Provincial Government, which isn't in lgus.json.
export const lguName = (id: string) =>
  id === 'province'
    ? 'Provincial Government of Bulacan'
    : (lgus.find((l) => l.id === id)?.name ?? id);
export const typeLabel = (t: Lgu['type']) =>
  t === 'city' ? 'City' : 'Municipality';

export type Update = {
  href: string;
  title: string;
  detail: string;
  label: string;
  date: string;
};

// The newest entries across all data files. Entries from the same day keep this order.
export const latestUpdates = (count: number): Update[] =>
  [
    ...documents.map((d) => ({
      href: d.url,
      title: d.title,
      detail: [lguName(d.lgu), d.year].filter(Boolean).join(', '),
      label: 'Added',
      date: d.date_added,
    })),
    ...services.map((s) => ({
      href: `/services/${s.id}`,
      title: s.name,
      detail: 'Provincial service',
      label: 'Checked',
      date: s.last_checked,
    })),
    ...lgus.map((l) => ({
      href: `/lgus/${l.id}`,
      title: l.name,
      detail: typeLabel(l.type),
      label: 'Checked',
      date: l.last_checked,
    })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, count);
