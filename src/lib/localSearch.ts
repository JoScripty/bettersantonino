/**
 * Client-side search over everything bundled with the site: service and
 * government pages, transparency records, hotlines, and the About page.
 * Used when Meilisearch is not configured, and for instant suggestions in
 * the hero.
 */
import { getAllPageEntries } from '../data/yamlLoader';
import { transparencySections } from '../data/navigation';
import { charterOffices, measures } from './transparencyLoader';

export interface LocalSearchResult {
  title: string;
  description?: string;
  href: string;
  section: string;
}

const entries: LocalSearchResult[] = [
  ...getAllPageEntries(),
  ...transparencySections.map(s => ({
    title: s.label,
    description: s.description,
    href: `/transparency/${s.slug}`,
    section: 'Transparency',
  })),
  ...charterOffices.flatMap(office =>
    office.services.map(service => ({
      title: service.name,
      description: [
        office.office,
        service.classification,
        `Fee: ${service.fee}`,
      ]
        .filter(Boolean)
        .join(' · '),
      href: `/transparency/citizens-charter`,
      section: "Citizen's Charter",
    }))
  ),
  ...measures.map(m => ({
    title: m.title,
    description: `${m.number} · ${m.type}`,
    href: `/transparency/ordinances?q=${encodeURIComponent(m.number)}`,
    section: 'Ordinances & Executive Orders',
  })),
  {
    title: 'Emergency Hotlines',
    description:
      'Police, fire, ambulance, MDRRMO, and municipal office numbers.',
    href: '/hotlines',
    section: 'Hotlines',
  },
  {
    title: 'About',
    description:
      'About this community portal and the Municipality of Santo Niño, Cagayan.',
    href: '/about',
    section: 'About',
  },
  {
    title: 'Help improve this site',
    description:
      'Contribute or volunteer: report an error, suggest missing information, send photos, or help translate.',
    href: '/contribute',
    section: 'About',
  },
];

// Strip accents so "nino" matches "Niño".
const DIACRITICS = /[\u0300-\u036f]/g;
export const normalize = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(DIACRITICS, '');

const indexed = entries.map(entry => ({
  entry,
  title: normalize(entry.title),
  text: normalize(`${entry.title} ${entry.description ?? ''} ${entry.section}`),
}));

export function localSearch(query: string, limit = 20): LocalSearchResult[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  return indexed
    .filter(({ text }) => terms.every(term => text.includes(term)))
    .map(({ entry, title }) => ({
      entry,
      score: terms.reduce(
        (sum, term) => sum + (title.includes(term) ? 2 : 1),
        title.startsWith(terms[0]) ? 1 : 0
      ),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => entry);
}
