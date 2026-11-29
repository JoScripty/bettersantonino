import { Facebook, Mail, Phone } from 'lucide-react';
import { Card, CardContent } from '@bettergov/kapwa/card';
import { isPlaceholder, telHref, type Hotline } from '../../data/hotlines';
import { cn } from '../../lib/utils';

const linkClass =
  'inline-flex min-w-0 max-w-full items-center gap-1.5 text-sm font-medium text-primary-700 hover:underline focus:outline-none focus:ring-2 focus:ring-primary-300 rounded-sm';

/** A hotline card: emergency entries use red accents, others primary. */
export default function HotlineCard({ hotline }: { hotline: Hotline }) {
  const Icon = hotline.icon;
  const urgent = hotline.emergency;
  const numbers = hotline.numbers.filter(n => !isPlaceholder(n));

  return (
    <Card
      className={cn(
        'h-full border-t-4',
        urgent ? 'border-error-500' : 'border-primary-500'
      )}
    >
      <CardContent className="flex h-full items-start gap-4 p-5">
        <div
          className={cn(
            'shrink-0 rounded-md p-3',
            urgent
              ? 'bg-error-50 text-error-600'
              : 'bg-primary-100 text-primary-600'
          )}
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-gray-900">{hotline.name}</h3>
          {hotline.description && (
            <p className="text-sm text-gray-600">{hotline.description}</p>
          )}
          {numbers.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {numbers.map(number => (
                <a
                  key={number}
                  href={telHref(number)}
                  aria-label={`Call ${hotline.name} at ${number}`}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-offset-1',
                    urgent
                      ? 'bg-error-600 hover:bg-error-700 focus:ring-error-300'
                      : 'bg-primary-600 hover:bg-primary-700 focus:ring-primary-300'
                  )}
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {number}
                </a>
              ))}
            </div>
          )}
          {(hotline.facebook || hotline.email) && (
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
              {hotline.facebook && (
                <a
                  href={hotline.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                  Facebook page
                </a>
              )}
              {hotline.email && (
                <a href={`mailto:${hotline.email}`} className={linkClass}>
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 break-all">{hotline.email}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
