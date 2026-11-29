import {
  Building2,
  Clock,
  Facebook,
  FileDown,
  FileText,
  Mail,
  Phone,
  UserRound,
} from 'lucide-react';
import { Card, CardContent } from '@bettergov/kapwa/card';
import { site } from '../../config/site';
import type { FormLink, OfficeInfo } from '../../data/yamlLoader';

const telHref = (number: string) => `tel:${number.replace(/[^\d+]/g, '')}`;

const linkClass =
  'font-medium text-primary-600 hover:text-primary-700 hover:underline focus:outline-none focus:ring-2 focus:ring-primary-300 rounded-sm';

function Row({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-3">
      <Icon
        className="mt-0.5 h-4 w-4 shrink-0 text-primary-600"
        aria-hidden="true"
      />
      <div className="min-w-0 break-words">{children}</div>
    </li>
  );
}

/** "Office in charge" side panel on a service category page. */
export default function OfficePanel({
  office,
  forms = [],
}: {
  office?: OfficeInfo;
  forms?: FormLink[];
}) {
  return (
    <Card className="border-t-4 border-primary-500">
      <CardContent className="p-6 text-sm text-gray-800">
        {office && (
          <section aria-labelledby="office-heading">
            <h2
              id="office-heading"
              className="mb-4 text-lg font-semibold text-gray-900"
            >
              Office in charge
            </h2>
            <ul className="space-y-3">
              <Row icon={Building2}>
                <span className="font-semibold text-gray-900">
                  {office.name}
                </span>
              </Row>
              {office.head && (
                <Row icon={UserRound}>
                  {office.head}
                  {office.headTitle && (
                    <span className="block text-gray-600">
                      {office.headTitle}
                    </span>
                  )}
                </Row>
              )}
              {office.phone && (
                <Row icon={Phone}>
                  <a href={telHref(office.phone)} className={linkClass}>
                    {office.phone}
                  </a>
                </Row>
              )}
              {office.facebook && (
                <Row icon={Facebook}>
                  <a
                    href={office.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Office Facebook page
                  </a>
                </Row>
              )}
              {office.charter && (
                <Row icon={FileText}>
                  <a
                    href={office.charter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Citizen&apos;s Charter (PDF)
                  </a>
                </Row>
              )}
            </ul>
          </section>
        )}

        {forms.length > 0 && (
          <section
            aria-labelledby="forms-heading"
            className="mt-6 border-t border-gray-200 pt-6"
          >
            <h2
              id="forms-heading"
              className="mb-4 text-lg font-semibold text-gray-900"
            >
              Forms
            </h2>
            <ul className="space-y-3">
              {forms.map(form => (
                <Row key={form.url} icon={FileDown}>
                  <a
                    href={form.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {form.name}
                  </a>
                </Row>
              ))}
            </ul>
          </section>
        )}

        <section
          aria-labelledby="hall-heading"
          className={
            office || forms.length > 0
              ? 'mt-6 border-t border-gray-200 pt-6'
              : ''
          }
        >
          <h2
            id="hall-heading"
            className="mb-4 text-lg font-semibold text-gray-900"
          >
            Municipal Hall
          </h2>
          <ul className="space-y-3">
            <Row icon={Clock}>{site.officeHours}</Row>
            <Row icon={Phone}>
              <a href={telHref(site.lguPhone)} className={linkClass}>
                {site.lguPhone}
              </a>
            </Row>
            {site.lguEmail && (
              <Row icon={Mail}>
                <a href={`mailto:${site.lguEmail}`} className={linkClass}>
                  {site.lguEmail}
                </a>
              </Row>
            )}
          </ul>
        </section>

        <p className="mt-6 text-xs text-gray-500">
          Office details are from the {site.lguName} website (santonino.gov.ph).
        </p>
      </CardContent>
    </Card>
  );
}
