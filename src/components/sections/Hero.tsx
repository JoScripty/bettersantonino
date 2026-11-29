import { Fragment, useId, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Search } from 'lucide-react';
import { site } from '../../config/site';
import { homeFacts, popularLinks } from '../../data/home';
import { localSearch } from '../../lib/localSearch';

/** Light theme tints that stay readable on the blue hero, one per fact. */
const factColors = [
  'text-warning-300',
  'text-success-300',
  'text-secondary-300',
  'text-primary-200',
];

/** "BetterSantoNiño.org" → ["Better", "Santo", "Niño", ".org"], so the
 *  name can wrap between words instead of in the middle of one. */
const nameParts: string[] = String(site.name).split(/(?=[A-Z.])/);

export default function Hero() {
  const { t } = useTranslation('common');
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const listId = useId();

  const suggestions = useMemo(() => localSearch(query, 5), [query]);
  const showSuggestions = focused && query.trim() && suggestions.length > 0;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <div className="relative bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
      <div className="container relative mx-auto px-4 py-16 md:py-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="min-w-0 animate-fade-in">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-white/80">
              {t('hero.welcome')}
            </p>
            <h1 className="mb-4 break-words text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl">
              {nameParts.map((part, i) => (
                <Fragment key={i}>
                  {i > 0 && <wbr />}
                  {part}
                </Fragment>
              ))}
            </h1>
            <p className="max-w-xl text-white/90">{t('hero.subtitle')}</p>

            <dl className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {homeFacts.map((fact, i) => (
                <div
                  key={fact.label}
                  title={fact.note}
                  className="min-w-0 rounded-lg bg-white/10 px-3 py-3 ring-1 ring-white/20"
                >
                  <dt className="text-xs text-white/80">{fact.label}</dt>
                  <dd
                    className={`break-words text-xl font-bold leading-tight ${
                      factColors[i % factColors.length]
                    }`}
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-white/70">
              {t('hero.factsSource')}{' '}
              <Link
                to="/government/about-santo-nino"
                className="inline-flex items-center gap-1 font-medium text-white underline-offset-2 hover:underline focus:outline-none focus:ring-2 focus:ring-white/60"
              >
                {t('hero.factsLink')}
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </p>
          </div>

          <div className="min-w-0 rounded-2xl bg-white/10 p-5 shadow-2xl shadow-primary-900/40 ring-1 ring-white/20 backdrop-blur sm:p-7">
            <h2 className="mb-4 text-lg font-semibold">
              {t('hero.cardTitle', 'Find a service')}
            </h2>
            <form role="search" onSubmit={submit} className="relative">
              <label htmlFor="hero-search" className="sr-only">
                Search the website
              </label>
              <div className="flex rounded-lg bg-white p-1.5 ring-2 ring-transparent transition focus-within:shadow-lg focus-within:shadow-primary-900/30 focus-within:ring-primary-300 [&:focus-within_svg]:text-primary-600">
                <Search
                  className="ml-3 h-5 w-5 shrink-0 self-center text-gray-400"
                  aria-hidden="true"
                />
                <input
                  id="hero-search"
                  type="search"
                  autoComplete="off"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setTimeout(() => setFocused(false), 150)}
                  placeholder={t('hero.searchPlaceholder')}
                  aria-controls={listId}
                  aria-expanded={Boolean(showSuggestions)}
                  className="min-w-0 flex-1 bg-transparent px-3 py-2 text-gray-900 placeholder:text-gray-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-md bg-primary-600 px-5 py-2 font-semibold text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-300"
                >
                  {t('hero.searchButton')}
                </button>
              </div>
              {showSuggestions && (
                <ul
                  id={listId}
                  className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-lg bg-white text-left shadow-xl ring-1 ring-black/5"
                >
                  {suggestions.map(s => (
                    <li key={s.href + s.title}>
                      <Link
                        to={s.href}
                        className="block px-4 py-3 hover:bg-primary-50 focus:bg-primary-50 focus:outline-none"
                      >
                        <span className="block text-sm font-medium text-gray-900">
                          {s.title}
                        </span>
                        <span className="text-xs text-gray-500">
                          {s.section}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </form>

            <p className="mt-6 mb-3 text-sm text-white/80">
              {t('hero.popular')}
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
              {popularLinks.map(({ label, to, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className="flex min-w-0 items-center gap-2 rounded-lg bg-white/10 px-2.5 py-2.5 font-medium leading-tight ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/60 sm:gap-2.5 sm:px-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/15 sm:h-8 sm:w-8">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 break-words">{label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
