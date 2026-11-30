import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ChevronDown, ExternalLink, FileText } from 'lucide-react';
import { Card, CardContent } from '@bettergov/kapwa/card';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import SEO from '../components/SEO';
import SuggestEdit from '../components/ui/SuggestEdit';
import CategoryGrid from '../components/home/CategoryGrid';
import RecordTable, {
  DownloadLink,
} from '../components/transparency/RecordTable';
import { transparencySections } from '../data/navigation';
import { site } from '../config/site';
import {
  bids,
  charterOffices,
  disclosureDocuments,
  formatDate,
  formatPeso,
  measures,
  type Bid,
  type Measure,
} from '../lib/transparencyLoader';
import { cn } from '../lib/utils';
import { getIcon, type IconType } from '../lib/icons';
import NotFound from './NotFound';

type SectionSlug = (typeof transparencySections)[number]['slug'];

/** Lucide icon for each section, resolved once at module load. */
const sectionIcons = Object.fromEntries(
  transparencySections.map(s => [s.slug, getIcon(s.icon, FileText)])
) as Record<SectionSlug, IconType>;

const linkClass =
  'font-medium text-primary-700 underline hover:text-primary-800';

const bidStatusStyle: Record<Bid['status'], string> = {
  Open: 'bg-success-50 text-success-700',
  Closed: 'bg-gray-100 text-gray-700',
  Awarded: 'bg-primary-50 text-primary-700',
};

const measureStatusStyle = (status: Measure['status']) =>
  status === 'Approved'
    ? 'bg-success-50 text-success-700'
    : status === 'Issued'
      ? 'bg-primary-50 text-primary-700'
      : 'bg-warning-50 text-warning-800';

function StatusPill({
  className,
  children,
}: {
  className: string;
  children: string;
}) {
  return (
    <span
      className={cn(
        'inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold',
        className
      )}
    >
      {children}
    </span>
  );
}

function SourceNote() {
  return (
    <>
      <p className="mt-8 text-xs text-gray-500">
        Records and files from the {site.lguName} website (santonino.gov.ph).
        Download links open the files on that site.
      </p>
      <SuggestEdit title="Transparency records" className="mt-4" />
    </>
  );
}

function FullDisclosure() {
  return (
    <>
      <Text className="mb-6 max-w-3xl text-gray-700">
        Under the DILG Full Disclosure Policy, the municipality posts its
        budget, finances, and procurement reports in conspicuous places and
        online. The same reports are also on the{' '}
        <a
          href="https://fdpp.dilg.gov.ph"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          DILG Full Disclosure Policy Portal
        </a>
        .
      </Text>
      <RecordTable
        rows={disclosureDocuments}
        rowKey={d => `${d.title}-${d.year}-${d.period}`}
        searchText={d => `${d.title} ${d.category}`}
        title={d => d.title}
        file={d => d.file}
        filters={[
          { key: 'year', label: 'Years', value: d => String(d.year) },
          { key: 'category', label: 'Categories', value: d => d.category },
        ]}
        columns={[
          {
            label: 'Document',
            render: d => d.title,
            className: 'px-4 py-3 font-medium text-gray-900',
          },
          { label: 'Category', render: d => d.category },
          { label: 'Year', render: d => d.year },
          { label: 'Period', render: d => d.period },
        ]}
      />
    </>
  );
}

function Bids() {
  const open = bids.filter(b => b.status === 'Open').length;
  return (
    <>
      <Text className="mb-6 max-w-3xl text-gray-700">
        Projects the municipality puts up for public bidding. Procurement
        follows RA 12009 (New Government Procurement Act), and every opportunity
        is also posted on{' '}
        <a
          href="https://www.philgeps.gov.ph"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          PhilGEPS
        </a>
        .
      </Text>
      {open === 0 && (
        <p className="mb-6 rounded-lg border border-dashed border-gray-300 p-4 text-sm text-gray-700">
          No open bids are posted on the official site right now. Past
          invitations are listed below.
        </p>
      )}
      <RecordTable
        rows={bids}
        rowKey={b => b.reference}
        searchText={b => `${b.reference} ${b.title} ${b.awardee ?? ''}`}
        title={b => b.title}
        file={b => b.file}
        filters={[
          { key: 'status', label: 'Statuses', value: b => b.status },
          { key: 'type', label: 'Types', value: b => b.type },
        ]}
        columns={[
          {
            label: 'Project',
            render: b => (
              <>
                <span className="block font-medium text-gray-900">
                  {b.title}
                </span>
                <span className="text-xs text-gray-500">
                  {b.reference} · {b.type}
                  {b.awardee && ` · Awarded to ${b.awardee}`}
                </span>
              </>
            ),
            className: 'px-4 py-3',
          },
          { label: 'Budget (ABC)', render: b => formatPeso(b.abc) },
          { label: 'Posted', render: b => formatDate(b.posted) },
          { label: 'Deadline', render: b => formatDate(b.deadline) },
          {
            label: 'Status',
            render: b => (
              <StatusPill className={bidStatusStyle[b.status]}>
                {b.status}
              </StatusPill>
            ),
          },
        ]}
      />
    </>
  );
}

function Ordinances() {
  return (
    <>
      <Text className="mb-6 max-w-3xl text-gray-700">
        Ordinances enacted by the Sangguniang Bayan and executive orders issued
        by the Municipal Mayor. For certified copies, ask the Office of the
        Sangguniang Bayan Secretary or the Office of the Mayor.
      </Text>
      <RecordTable
        rows={measures}
        rowKey={m => m.number}
        searchText={m => `${m.number} ${m.title} ${m.author ?? ''}`}
        title={m => m.title}
        file={m => m.file}
        filters={[
          { key: 'type', label: 'Types', value: m => m.type },
          { key: 'year', label: 'Years', value: m => m.date.slice(0, 4) },
        ]}
        columns={[
          {
            label: 'Title',
            render: m => (
              <>
                <span className="block font-medium text-gray-900">
                  {m.title}
                </span>
                <span className="text-xs text-gray-500">
                  {m.number}
                  {m.author && ` · ${m.author}`}
                </span>
              </>
            ),
            className: 'px-4 py-3',
          },
          { label: 'Type', render: m => m.type },
          { label: 'Date', render: m => formatDate(m.date) },
          {
            label: 'Status',
            render: m => (
              <StatusPill className={measureStatusStyle(m.status)}>
                {m.status}
              </StatusPill>
            ),
          },
        ]}
      />
    </>
  );
}

function CitizensCharter() {
  return (
    <>
      <Text className="mb-6 max-w-3xl text-gray-700">
        Every frontline service with its requirements, steps, fees, and
        processing time, as required by the Ease of Doing Business Act (RA
        11032). Simple transactions: 3 working days. Complex: 7. Highly
        technical: 20.
      </Text>
      <div className="space-y-10">
        {charterOffices.map(office => (
          <section key={office.office} aria-label={office.office}>
            <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                {office.office}
              </h3>
              <div className="flex shrink-0 flex-wrap items-center gap-3 text-sm">
                {office.file && (
                  <a
                    href={office.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-primary-700 hover:underline"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Charter PDF
                  </a>
                )}
                {office.link && (
                  <Link
                    to={office.link}
                    className="inline-flex items-center gap-1 font-medium text-primary-700 hover:underline"
                  >
                    Service guides
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
            <div className="space-y-2">
              {office.services.map(service => (
                <details
                  key={service.name}
                  className="group rounded-lg border border-gray-200 bg-white open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-4 [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="block font-medium text-gray-900">
                        {service.name}
                      </span>
                      <span className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
                        {service.classification && (
                          <span>{service.classification}</span>
                        )}
                        <span>Fee: {service.fee}</span>
                        <span>Time: {service.time}</span>
                      </span>
                    </span>
                    <ChevronDown
                      className="mt-1 h-5 w-5 shrink-0 text-gray-500 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="grid gap-6 border-t border-gray-100 p-4 text-sm md:grid-cols-2">
                    <div>
                      {service.who && (
                        <p className="mb-3 text-gray-700">
                          <span className="font-semibold">Who may avail:</span>{' '}
                          {service.who}
                        </p>
                      )}
                      <p className="mb-1 font-semibold text-gray-900">
                        Requirements
                      </p>
                      <ul className="list-disc space-y-1 pl-5 text-gray-700">
                        {service.requirements.map(r => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-1 font-semibold text-gray-900">Steps</p>
                      <ol className="list-decimal space-y-1 pl-5 text-gray-700">
                        {service.steps.map(s => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

const sectionViews: Record<SectionSlug, React.ReactElement> = {
  'full-disclosure': <FullDisclosure />,
  bids: <Bids />,
  ordinances: <Ordinances />,
  'citizens-charter': <CitizensCharter />,
};

const charterServiceCount = charterOffices.reduce(
  (n, o) => n + o.services.length,
  0
);

const sectionCounts: Record<SectionSlug, string> = {
  'full-disclosure': `${disclosureDocuments.length} documents`,
  bids: `${bids.length} ${bids.length === 1 ? 'project' : 'projects'}`,
  ordinances: `${measures.length} records`,
  'citizens-charter': `${charterServiceCount} services`,
};

/** Transparency sections in the shape CategoryGrid expects. */
const sectionCards = transparencySections.map(s => ({
  category: s.label,
  slug: s.slug,
  description: s.description,
  icon: s.icon,
}));

function RecentList<T>({
  title,
  items,
  itemKey,
  render,
  file,
  fileName,
  moreHref,
  moreLabel,
}: {
  title: string;
  items: T[];
  itemKey: (item: T) => string;
  render: (item: T) => React.ReactNode;
  file: (item: T) => string | undefined;
  /** Document name for the download button's accessible label. */
  fileName: (item: T) => string;
  moreHref: string;
  moreLabel: string;
}) {
  return (
    <div>
      <h2 className="mb-4 text-xl font-bold text-gray-900">{title}</h2>
      <Card>
        <CardContent className="p-0">
          <ul className="divide-y divide-gray-200">
            {items.map(item => (
              <li
                key={itemKey(item)}
                className="flex items-center justify-between gap-4 p-4"
              >
                <span className="min-w-0">{render(item)}</span>
                <DownloadLink href={file(item)} name={fileName(item)} />
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <Link
        to={moreHref}
        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary-700 hover:underline"
      >
        {moreLabel}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

function Overview() {
  const { t } = useTranslation('common');
  const latestDocs = disclosureDocuments.slice(0, 4);
  const latestMeasures = measures.slice(0, 4);

  return (
    <>
      <SEO
        title={t('transparency.title')}
        description={t('transparency.description')}
        keywords="Santo Niño full disclosure, budget, bids, procurement, ordinances, executive orders, citizen's charter"
      />
      <Section>
        <Breadcrumbs className="mb-8" />
        <Heading>{t('transparency.title')}</Heading>
        <Text className="mb-8 max-w-2xl text-gray-600">
          {t('transparency.description')}
        </Text>
        <CategoryGrid
          categories={sectionCards}
          basePath="/transparency"
          badges={sectionCounts}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <RecentList
            title="Latest disclosures"
            items={latestDocs}
            itemKey={d => `${d.title}-${d.year}-${d.period}`}
            file={d => d.file}
            fileName={d => `${d.title}, ${d.period} ${d.year}`}
            render={d => (
              <>
                <span className="block font-medium text-gray-900">
                  {d.title}
                </span>
                <span className="text-xs text-gray-500">
                  {d.period} {d.year} · {d.category}
                </span>
              </>
            )}
            moreHref="/transparency/full-disclosure"
            moreLabel="All Full Disclosure reports"
          />
          <RecentList
            title="Latest ordinances and executive orders"
            items={latestMeasures}
            itemKey={m => m.number}
            file={m => m.file}
            fileName={m => m.number}
            render={m => (
              <>
                <span className="block font-medium text-gray-900">
                  {m.title}
                </span>
                <span className="text-xs text-gray-500">
                  {m.number} · {formatDate(m.date)}
                </span>
              </>
            )}
            moreHref="/transparency/ordinances"
            moreLabel="All ordinances and executive orders"
          />
        </div>

        <div className="mt-10 rounded-lg bg-gray-50 p-6">
          <h2 className="mb-2 text-lg font-semibold text-gray-900">
            Can&apos;t find a document?
          </h2>
          <p className="text-sm text-gray-700">
            You can ask the municipality at{' '}
            <a href={`mailto:${site.lguEmail}`} className={linkClass}>
              {site.lguEmail}
            </a>
            , see{' '}
            <Link
              to="/government/public-participation/feedback-and-complaints"
              className={linkClass}
            >
              Feedback and Complaints
            </Link>
            , or file a Freedom of Information request on{' '}
            <a
              href="https://www.foi.gov.ph"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(linkClass, 'inline-flex items-center gap-0.5')}
            >
              foi.gov.ph
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            .
          </p>
        </div>
        <SourceNote />
      </Section>
    </>
  );
}

export default function Transparency() {
  const { section } = useParams();

  if (!section) return <Overview />;

  const meta = transparencySections.find(s => s.slug === section);
  if (!meta) return <NotFound />;

  const Icon = sectionIcons[meta.slug];

  return (
    <>
      <SEO title={meta.label} description={meta.description} />
      <Section>
        <Breadcrumbs
          className="mb-8"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Transparency', href: '/transparency' },
            { label: meta.label },
          ]}
        />
        <header className="mb-6 flex items-start gap-4">
          {Icon && (
            <div className="shrink-0 rounded-md bg-primary-100 p-3 text-primary-600">
              <Icon className="h-8 w-8" />
            </div>
          )}
          <div className="min-w-0">
            <Heading className="mb-2 leading-tight">{meta.label}</Heading>
            <Text className="max-w-2xl text-gray-600">{meta.description}</Text>
          </div>
        </header>

        <nav
          className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1"
          aria-label="Transparency sections"
        >
          {transparencySections.map(s => (
            <Link
              key={s.slug}
              to={`/transparency/${s.slug}`}
              aria-current={s.slug === meta.slug ? 'page' : undefined}
              className={cn(
                'shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium',
                s.slug === meta.slug
                  ? 'border-primary-600 bg-primary-600 text-white'
                  : 'border-gray-300 text-gray-700 hover:border-primary-500 hover:text-primary-700'
              )}
            >
              {s.label}
            </Link>
          ))}
        </nav>

        {sectionViews[meta.slug]}
        <SourceNote />
      </Section>
    </>
  );
}
