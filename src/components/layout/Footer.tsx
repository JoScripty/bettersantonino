import React from 'react';
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Clock,
  Globe,
  HandCoins,
  Github,
} from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { footerNavigation } from '../../data/navigation';
import { site } from '../../config/site';

const socialIcons: Record<string, React.ReactNode> = {
  Facebook: <Facebook className="h-5 w-5" />,
  Twitter: <Twitter className="h-5 w-5" />,
  Instagram: <Instagram className="h-5 w-5" />,
  YouTube: <Youtube className="h-5 w-5" />,
};

const isExternal = (href: string) => /^https?:\/\//.test(href);

const linkClass = 'text-sm text-white/70 transition-colors hover:text-white';
const headingClass =
  'mb-4 text-xs font-semibold uppercase tracking-wider text-white';

const Footer: React.FC = () => {
  const { t } = useTranslation('common');
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-primary-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="group mb-4 inline-flex items-center gap-3">
              {/* Grayscale until hovered or focused, then full color. */}
              <img
                src="/images/logo.webp"
                alt=""
                width={256}
                height={285}
                loading="lazy"
                className="h-12 w-auto shrink-0 grayscale transition duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0"
              />
              <span>
                <span className="block font-bold">{site.name}</span>
                <span className="block text-xs text-white/70">
                  Community portal for {site.shortName}, {site.province}
                </span>
              </span>
            </Link>
            <p className="mb-5 max-w-sm text-sm text-white/70">
              {site.disclaimer}
            </p>
            {site.email && (
              <p className="mb-5 flex gap-2 text-sm text-white/70">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <a
                  href={`mailto:${site.email}`}
                  className="break-all hover:text-white"
                >
                  {site.email}
                </a>
              </p>
            )}
            <div className="inline-flex items-center gap-2.5 rounded-lg bg-white/10 px-3 py-2 text-sm font-medium leading-tight ring-1 ring-white/20">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/15">
                <HandCoins className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                {t('footer.cost', {
                  place: site.shortName,
                  defaultValue: 'Cost to the people of {{place}}:',
                })}{' '}
                <span className="font-bold text-success-300">₱0.00</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-2 xl:grid-cols-4">
            <div>
              <h2 className={headingClass}>Municipal Hall</h2>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  {site.lguAddress}
                </li>
                <li className="flex gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <a
                    href={`tel:${site.lguPhone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-white"
                  >
                    {site.lguPhone}
                  </a>
                </li>
                <li className="flex gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  {site.officeHours}
                </li>
                <li className="flex gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <a
                    href={`mailto:${site.lguEmail}`}
                    className="break-all hover:text-white"
                  >
                    {site.lguEmail}
                  </a>
                </li>
                <li className="flex gap-2">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <a
                    href={site.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Official website: santonino.gov.ph
                  </a>
                </li>
              </ul>
            </div>

            {footerNavigation.mainSections.map(section => (
              <div key={section.title}>
                <h2 className={headingClass}>{section.title}</h2>
                <ul className="space-y-2.5">
                  {section.links.map(link => (
                    <li key={link.label}>
                      {isExternal(link.href) ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.href} className={linkClass}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container mx-auto flex flex-col items-center gap-3 px-4 text-center py-5 text-xs text-white/70 md:flex-row md:justify-between md:text-left">
          <p>
            © {year} {site.name}. {t('footer.rights', 'All rights reserved.')}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={site.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden />
              View on GitHub
            </a>
            {footerNavigation.socialLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="text-white/70 transition-colors hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                {socialIcons[link.label]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
