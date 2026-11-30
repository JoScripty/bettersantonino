import { Card, CardContent } from '@bettergov/kapwa/card';
import { useTranslation } from 'react-i18next';
import {
  Camera,
  CheckCircle2,
  FilePlus2,
  HandHeart,
  Info,
  Languages,
  Mail,
  PencilLine,
  Share2,
  type LucideIcon,
} from 'lucide-react';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import SEO from '../components/SEO';
import { contributeMailto, site } from '../config/site';

interface Way {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Where the card links: a pre-filled e-mail, or an outside page. */
  href: string;
  action: string;
}

const ways: Way[] = [
  {
    title: 'Report an error or outdated info',
    description:
      'A wrong fee, requirement, phone number, office hour, or official’s name. Tell us which page and what the correct information is.',
    icon: PencilLine,
    href: contributeMailto(
      'Correction',
      'Page link:\n\nWhat is wrong:\n\nThe correct information:\n\nHow I know (for example: posted notice, office staff, Citizen’s Charter):\n'
    ),
    action: 'E-mail a correction',
  },
  {
    title: 'Share missing information',
    description:
      'Know a barangay hotline, an office’s schedule, or a requirement that is not on the site yet? Send it to us.',
    icon: FilePlus2,
    href: contributeMailto(
      'Missing information',
      'What is missing:\n\nWhere it should go (page link, if any):\n\nHow I know:\n'
    ),
    action: 'E-mail the details',
  },
  {
    title: 'Send photos',
    description:
      'Photos of your barangay, tourist spots, local products, or posted notices and schedules. Send only photos you took or have permission to share.',
    icon: Camera,
    href: contributeMailto(
      'Photos for the site',
      'What the photos show:\n\nWhere they were taken:\n\nTaken by (name to credit, or "no credit"):\n\nI took these photos or have permission to share them: yes\n'
    ),
    action: 'E-mail your photos',
  },
  {
    title: 'Help translate',
    description:
      'The site is only in English for now. Help us bring it to Filipino, Ilocano, or Ibanag so more residents can use it.',
    icon: Languages,
    href: contributeMailto(
      'Help translate',
      'Language I can help with:\n\nHow much time I can give:\n'
    ),
    action: 'Offer to translate',
  },
  {
    title: 'Spread the word',
    description:
      'Share the site with family, neighbors, and your barangay group chat so people know where to find requirements and hotlines.',
    icon: Share2,
    href: site.social.facebook || contributeMailto('I want to help'),
    action: site.social.facebook ? 'Follow us on Facebook' : 'Get in touch',
  },
];

const checklist = [
  'The link or name of the page',
  'What is wrong or missing',
  'The correct information',
  'How you know it: a posted notice, a photo of a signboard, office staff, or an official document',
];

const linkClass =
  'font-medium text-primary-700 underline-offset-2 hover:underline';

export default function Contribute() {
  const { t } = useTranslation('common');
  const description = t(
    'contribute.description',
    'You do not need to know how to code. Tell us what is wrong or missing, and we will check it and update the site.'
  );
  const isExternal = (href: string) => href.startsWith('http');

  return (
    <>
      <SEO
        title={t('contribute.title', 'Help improve this site')}
        description={description}
        keywords="contribute, volunteer, report an error, suggest, help, BetterSantoNiño.org"
      />
      <Section>
        <Breadcrumbs className="mb-8" />
        <header className="mb-10 flex items-start gap-4">
          <div className="shrink-0 rounded-md bg-primary-100 p-3 text-primary-600">
            <HandHeart className="h-8 w-8" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <Heading className="mb-2 leading-tight">
              {t('contribute.title', 'Help improve this site')}
            </Heading>
            <Text className="max-w-2xl text-gray-600">{description}</Text>
          </div>
        </header>

        <p className="mb-4 max-w-3xl text-gray-700">
          {site.name} is run by volunteers from the community. Residents know
          things no website does: which window to go to, what the office really
          asks for, and which numbers actually answer. Every correction helps
          the next person who needs a service.
        </p>

        <div className="mb-10 flex max-w-3xl gap-3 rounded-lg border border-warning-200 bg-warning-50 p-4 text-warning-900">
          <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="text-sm">
            <span className="font-semibold">Not an official website.</span>{' '}
            {site.disclaimer} To file a request or complaint with the
            municipality, contact the Municipal Hall directly.
          </p>
        </div>

        <section aria-labelledby="ways" className="mb-12">
          <Heading level={2} className="text-2xl md:text-3xl lg:text-3xl">
            <span id="ways">Ways you can help</span>
          </Heading>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ways.map(way => (
              <Card
                key={way.title}
                hoverable
                className="h-full border-t-4 border-primary-500"
              >
                <a
                  href={way.href}
                  {...(isExternal(way.href) && {
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  })}
                  className="flex h-full rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
                >
                  <CardContent className="flex h-full w-full flex-col p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="shrink-0 rounded-md bg-primary-100 p-3 text-primary-600">
                        <way.icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="min-w-0 break-words text-lg font-semibold text-gray-900">
                        {way.title}
                      </h3>
                    </div>
                    <Text className="text-gray-800">{way.description}</Text>
                    <span className="mt-auto pt-3 text-sm font-semibold text-primary-700">
                      {way.action} →
                    </span>
                  </CardContent>
                </a>
              </Card>
            ))}
          </div>
        </section>

        <div className="mb-12 grid gap-8 md:grid-cols-2">
          <section aria-labelledby="include">
            <h2
              id="include"
              className="mb-4 text-lg font-semibold text-gray-900"
            >
              What to include in your message
            </h2>
            <ul className="space-y-2">
              {checklist.map(item => (
                <li key={item} className="flex gap-2 text-gray-700">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-success-600"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="next">
            <h2 id="next" className="mb-4 text-lg font-semibold text-gray-900">
              What happens next
            </h2>
            <p className="mb-3 text-gray-700">
              We check what you send against official sources before changing
              anything, so updates can take a few days. We read every message
              but may not be able to reply to each one.
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Keep it safe:</span> please do not
              send IDs, birth certificates, or other personal documents.
            </p>
          </section>
        </div>

        <div className="mb-10 flex max-w-3xl items-start gap-3 rounded-lg border border-gray-200 p-4">
          <Mail
            className="mt-0.5 h-5 w-5 shrink-0 text-primary-600"
            aria-hidden="true"
          />
          <p className="text-gray-700">
            You can also write to us anytime at{' '}
            <a href={`mailto:${site.email}`} className={linkClass}>
              {site.email}
            </a>
            .
          </p>
        </div>

        <p className="text-sm text-gray-500">
          Comfortable with GitHub? You can edit pages directly by following the{' '}
          <a
            href={`${site.repoUrl}/blob/main/CONTENT-MANAGEMENT.md`}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            content editing guide
          </a>
          , or open an issue or pull request on the{' '}
          <a
            href={site.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            project’s repository
          </a>
          .
        </p>
      </Section>
    </>
  );
}
