/**
 * Loads the transparency data files in content/transparency/.
 * Edit those YAML files to publish documents; no code changes are needed.
 */
import * as yaml from 'js-yaml';
import fullDisclosureYaml from '../../content/transparency/full-disclosure.yaml?raw';
import bidsYaml from '../../content/transparency/bids.yaml?raw';
import ordinancesYaml from '../../content/transparency/ordinances.yaml?raw';
import charterYaml from '../../content/transparency/citizens-charter.yaml?raw';

export interface DisclosureDocument {
  title: string;
  category: string;
  year: number;
  period: string;
  file?: string;
}

export interface Bid {
  reference: string;
  title: string;
  type: string;
  abc: number;
  status: 'Open' | 'Closed' | 'Awarded';
  posted: string;
  deadline: string;
  awardee?: string;
  file?: string;
}

export interface Measure {
  number: string;
  type: 'Ordinance' | 'Resolution' | 'Executive Order';
  title: string;
  date: string;
  author?: string;
  status: string;
  file?: string;
}

export interface CharterService {
  name: string;
  /** Simple | Complex | Highly Technical, when the Charter states it. */
  classification?: string;
  who?: string;
  requirements: string[];
  steps: string[];
  fee: string;
  time: string;
}

export interface CharterOffice {
  office: string;
  /** URL of the office's Citizen's Charter PDF. */
  file?: string;
  /** Internal link to the matching Services (or Government) page. */
  link?: string;
  services: CharterService[];
}

/** js-yaml turns unquoted dates into Date objects; normalize to YYYY-MM-DD. */
const toDate = (value: unknown) =>
  value instanceof Date
    ? value.toISOString().slice(0, 10)
    : String(value ?? '');

const load = <T>(raw: string): T => (yaml.load(raw) ?? {}) as T;

export const disclosureDocuments: DisclosureDocument[] = (
  load<{ documents?: DisclosureDocument[] }>(fullDisclosureYaml).documents ?? []
).sort((a, b) => b.year - a.year || b.period.localeCompare(a.period));

export const bids: Bid[] = (load<{ bids?: Bid[] }>(bidsYaml).bids ?? [])
  .map(bid => ({
    ...bid,
    posted: toDate(bid.posted),
    deadline: toDate(bid.deadline),
  }))
  .sort((a, b) => b.posted.localeCompare(a.posted));

export const measures: Measure[] = (
  load<{ measures?: Measure[] }>(ordinancesYaml).measures ?? []
)
  .map(measure => ({ ...measure, date: toDate(measure.date) }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const charterOffices: CharterOffice[] =
  load<{ offices?: CharterOffice[] }>(charterYaml).offices ?? [];

/** File type label from a URL, e.g. "PDF" or "XLSX". */
export const fileType = (url: string) =>
  (url.split('?')[0].match(/\.([a-z0-9]+)$/i)?.[1] ?? 'file').toUpperCase();

export const formatPeso = (amount: number) =>
  new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(amount);

/** "2023-01-04" → "Jan 4, 2023"; a month-only "2023-01" → "Jan 2023". */
export const formatDate = (iso: string) => {
  if (/^\d{4}-\d{2}$/.test(iso)) {
    const month = new Date(`${iso}-01T00:00:00`);
    return Number.isNaN(month.getTime())
      ? iso
      : new Intl.DateTimeFormat('en-PH', {
          year: 'numeric',
          month: 'short',
        }).format(month);
  }
  const date = new Date(`${iso}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? iso
    : new Intl.DateTimeFormat('en-PH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(date);
};
