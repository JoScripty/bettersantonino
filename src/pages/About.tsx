import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Info } from 'lucide-react';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import SEO from '../components/SEO';
import CategoryGrid from '../components/home/CategoryGrid';
import { lguFullName, site } from '../config/site';
import { homeFacts } from '../data/home';

/** The sections of this site, in the shape CategoryGrid expects. */
const offerings = [
  {
    slug: 'services',
    category: 'Services',
    description:
      'Requirements, steps, fees, and offices for municipal services, from the Citizen’s Charter.',
    icon: 'LayoutGrid',
  },
  {
    slug: 'government',
    category: 'Government',
    description: 'Officials, offices, barangays, plans, and ways to take part.',
    icon: 'Landmark',
  },
  {
    slug: 'transparency',
    category: 'Transparency',
    description:
      'Full Disclosure reports, bids, ordinances, executive orders, and the Citizen’s Charter.',
    icon: 'FileSpreadsheet',
  },
  {
    slug: 'hotlines',
    category: 'Hotlines',
    description: 'Emergency and office numbers you can call right away.',
    icon: 'Phone',
  },
];

const facts = [
  { label: 'Province', value: site.province },
  { label: 'Region', value: site.region },
  ...homeFacts.map(fact => ({ label: fact.label, value: fact.value })),
];

const moreLinks = [
  { to: '/government/about-santo-nino/history', label: 'History' },
  {
    to: '/government/about-santo-nino/municipal-profile',
    label: 'Municipal profile',
  },
  { to: '/government/barangays', label: 'The 31 barangays' },
  {
    to: '/government/about-santo-nino/tourism',
    label: 'Tourist spots and local products',
  },
];

const linkClass =
  'font-medium text-primary-700 underline-offset-2 hover:underline';

const telHref = (number: string) => `tel:${number.replace(/[^\d+]/g, '')}`;

export default function About() {
  const { t } = useTranslation('common');
  const description = t(
    'about.description',
    'About this community portal and the Municipality of Santo Niño, Cagayan.'
  );
  return (
    <>
      <SEO
        title={t('about.title', 'About')}
        description={description}
        keywords="about, BetterSantoNiño.org, Santo Niño, Cagayan, community portal"
      />
      <Section>
        <Breadcrumbs className="mb-8" />
        <header className="mb-10 flex items-start gap-4">
          <div className="shrink-0 rounded-md bg-primary-100 p-3 text-primary-600">
            <Info className="h-8 w-8" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <Heading className="mb-2 leading-tight">
              {t('about.title', 'About')}
            </Heading>
            <Text className="max-w-2xl text-gray-600">{description}</Text>
          </div>
        </header>

        {/* About this website */}
        <section aria-labelledby="about-site" className="mb-14">
          <Heading level={2} className="text-2xl md:text-3xl lg:text-3xl">
            <span id="about-site">About {site.name}</span>
          </Heading>
          <p className="mb-4 max-w-3xl text-gray-700">
            {site.name} is an independent, community-run portal that gathers
            information about the services, offices, and public records of the{' '}
            {lguFullName} in one place, written in plain language and easy to
            use on a phone.
          </p>
          <p className="mb-6 max-w-3xl text-gray-700">
            The information comes from the {site.lguName} website (
            <a
              href={site.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              santonino.gov.ph
            </a>
            ) and its Citizen’s Charter. Each page says where its information
            came from, and documents link to the files on the municipality’s
            site.
          </p>

          <div className="mb-8 flex max-w-3xl gap-3 rounded-lg border border-warning-200 bg-warning-50 p-4 text-warning-900">
            <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="text-sm">
              <span className="font-semibold">Not an official website.</span>{' '}
              {site.disclaimer} For official transactions, visit or call the
              Municipal Hall, or go to the official website at{' '}
              <a
                href={site.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline"
              >
                santonino.gov.ph
              </a>
              .
            </p>
          </div>

          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            What you will find here
          </h3>
          <CategoryGrid categories={offerings} basePath="" />

          {site.email ? (
            <Text className="mt-8 text-gray-700">
              Spotted an error or outdated information? Let us know at{' '}
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
              , or see{' '}
              <Link to="/contribute" className={linkClass}>
                other ways to help improve this site
              </Link>
              .
            </Text>
          ) : (
            <p className="mt-8 max-w-3xl text-gray-700">
              For official concerns, contact the Municipal Hall at{' '}
              <a href={telHref(site.lguPhone)} className={linkClass}>
                {site.lguPhone}
              </a>{' '}
              or{' '}
              <a href={`mailto:${site.lguEmail}`} className={linkClass}>
                {site.lguEmail}
              </a>
              .
            </p>
          )}
        </section>

        {/* About the municipality */}
        <section aria-labelledby="about-lgu">
          <Heading level={2} className="text-2xl md:text-3xl lg:text-3xl">
            <span id="about-lgu">About {site.shortName}</span>
          </Heading>
          <p className="mb-6 max-w-3xl text-gray-700">
            The {lguFullName} is a municipality in {site.region}, about 50
            kilometers west of Tuguegarao City. The town was first known as
            Tabang and later Kabarungan. Its founder, Gobernadorcillo Manuel
            Faire, built the church of Santo Niño, and the town was officially
            established on November 27, 1897. It was renamed Faire in 1914 and
            took back the name Santo Niño in 1969. Today it has 31 barangays
            along the Chico and Cagayan rivers, and most residents make a living
            from farming.
          </p>

          <dl className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {facts.map(fact => (
              <div
                key={fact.label}
                className="min-w-0 rounded-lg border border-gray-200 px-4 py-3"
              >
                <dt className="text-xs text-gray-500">{fact.label}</dt>
                <dd className="break-words text-lg font-bold leading-tight text-gray-900">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mb-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {moreLinks.map(link => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="inline-flex items-center gap-1 font-medium text-primary-700 hover:underline"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            Municipal Hall
          </h3>
          <dl className="grid gap-3 text-sm sm:grid-cols-[10rem_1fr]">
            <dt className="font-semibold text-gray-700">Address</dt>
            <dd className="mb-2 text-gray-700 sm:mb-0">{site.lguAddress}</dd>
            <dt className="font-semibold text-gray-700">Phone</dt>
            <dd className="mb-2 sm:mb-0">
              <a href={telHref(site.lguPhone)} className={linkClass}>
                {site.lguPhone}
              </a>
            </dd>
            <dt className="font-semibold text-gray-700">E-mail</dt>
            <dd className="mb-2 sm:mb-0">
              <a href={`mailto:${site.lguEmail}`} className={linkClass}>
                {site.lguEmail}
              </a>
            </dd>
            <dt className="font-semibold text-gray-700">Office hours</dt>
            <dd className="text-gray-700">{site.officeHours}</dd>
          </dl>

          <p className="mt-8 text-xs text-gray-500">
            Figures are from the {site.lguName} website (santonino.gov.ph).
          </p>
        </section>
      </Section>
    </>
  );
}
