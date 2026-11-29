import { useTranslation } from 'react-i18next';
import { Phone } from 'lucide-react';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import SEO from '../components/SEO';
import HotlineCard from '../components/hotlines/HotlineCard';
import { hotlineGroups, telHref } from '../data/hotlines';
import { site } from '../config/site';

export default function Hotlines() {
  const { t } = useTranslation('common');
  return (
    <>
      <SEO
        title={t('hotlines.title')}
        description="Emergency and public service hotlines of Santo Niño, Cagayan: MDRRMO, rescue, police, fire, health, and municipal offices."
        keywords="Santo Niño hotlines, MDRRMO, rescue, police, fire, ambulance, emergency"
      />
      <Section>
        <Breadcrumbs className="mb-8" />
        <header className="mb-8 flex items-start gap-4">
          <div className="shrink-0 rounded-md bg-error-50 p-3 text-error-600">
            <Phone className="h-8 w-8" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <Heading className="mb-2 leading-tight">
              {t('hotlines.title')}
            </Heading>
            <Text className="max-w-2xl text-gray-600">
              {t('hotlines.description')}
            </Text>
          </div>
        </header>

        <div className="mb-10 rounded-lg bg-error-600 p-6 text-white md:flex md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/80">
              Life-threatening emergency?
            </p>
            <p className="text-2xl font-bold">Call 911 right away.</p>
          </div>
          <a
            href="tel:911"
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-lg font-bold text-error-700 hover:bg-error-50 focus:outline-none focus:ring-2 focus:ring-white md:mt-0"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call 911
          </a>
        </div>

        {hotlineGroups.map(group => (
          <section key={group.title} className="mb-10">
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              {group.title}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.hotlines.map(hotline => (
                <HotlineCard key={hotline.name} hotline={hotline} />
              ))}
            </div>
          </section>
        ))}

        <p className="text-xs text-gray-500">
          Numbers are from the {site.lguName} website (santonino.gov.ph). If a
          number does not work, call the municipal hotline at{' '}
          <a
            href={telHref(site.lguPhone)}
            className="font-medium text-primary-700 underline"
          >
            {site.lguPhone}
          </a>
          .
        </p>
      </Section>
    </>
  );
}
