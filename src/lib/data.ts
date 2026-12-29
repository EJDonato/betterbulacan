import budgetsJson from '../../data/budgets.json';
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

export type Budget = {
  id: string;
  lgu: string;
  year: number;
  column: string;
  total: string;
  lines: { name: string; amount: string; source_page: string }[];
  notes?: string;
  url: string;
  source_url: string;
  last_checked: string;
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
export const budgets = budgetsJson as Budget[];

// The 2026 Citizen's Charter. Its cover, public/charter-cover.jpg, is shown wherever it's the source.
export const CHARTER_URL =
  'https://bulacan.gov.ph/wp-content/uploads/2026/03/CitizensCharterHandbook2026_1stEdition.pdf';

// The Charter writes "Wala" (none) for services without a fee.
export const isFree = (fees?: string) => fees === 'Wala';

// "province" marks entries of the Provincial Government, which isn't in lgus.json.
export const lguName = (id: string) =>
  id === 'province'
    ? 'Provincial Government of Bulacan'
    : (lgus.find((l) => l.id === id)?.name ?? id);
export const typeLabel = (t: Lgu['type']) =>
  t === 'city' ? 'City' : 'Municipality';
