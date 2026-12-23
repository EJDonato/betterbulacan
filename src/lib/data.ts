import documentsJson from "../../data/documents.json";
import lgusJson from "../../data/lgus.json";
import servicesJson from "../../data/services.json";

export type Lgu = {
  id: string;
  name: string;
  type: "city" | "municipality";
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

// The JSON files are checked against data/schema/ by `npm run validate:data`.
export const lgus = lgusJson as Lgu[];
export const services = servicesJson as Service[];
export const documents = documentsJson as Document[];

// "province" marks documents of the Provincial Government, which isn't in lgus.json.
export const lguName = (id: string) =>
  id === "province"
    ? "Provincial Government of Bulacan"
    : (lgus.find((l) => l.id === id)?.name ?? id);
export const typeLabel = (t: Lgu["type"]) => (t === "city" ? "City" : "Municipality");
