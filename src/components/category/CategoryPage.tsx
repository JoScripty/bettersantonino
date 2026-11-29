import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Banner } from '@bettergov/kapwa/banner';
import Section from '../ui/Section';
import Breadcrumbs from '../ui/Breadcrumbs';
import { Heading } from '../ui/Heading';
import { Text } from '../ui/Text';
import PageCardList from '../ui/PageCardList';
import OfficePanel from '../services/OfficePanel';
import SEO from '../SEO';
import { normalize } from '../../lib/localSearch';
import { icons } from '../../lib/icons';
import {
  getCategorySubcategories,
  type Category,
  type CategoryIndex,
} from '../../data/yamlLoader';

interface CategoryPageProps {
  /** Slug from the URL. */
  slug: string;
  categories: Category[];
  /** Route prefix, e.g. `/services` or `/government`. */
  basePath: string;
  /** Extra SEO keywords for this section. */
  keywords: string;
}

/**
 * A category page (Services or Government): icon header, the category's
 * pages as cards (optionally filterable), and the "Office in charge" panel.
 */
export default function CategoryPage({
  slug,
  categories,
  basePath,
  keywords,
}: CategoryPageProps) {
  // The loaded index is tagged with its slug, so a stale index from the
  // previous category is never shown while the next one loads.
  const [loaded, setLoaded] = useState<{
    slug: string;
    index: CategoryIndex;
  } | null>(null);
  const [query, setQuery] = useState('');

  const categoryData = categories.find(c => c.slug === slug);
  // A lookup, not a call, so the linter knows no component is created here.
  const Icon = categoryData ? icons[categoryData.icon] : undefined;
  const categoryIndex = loaded && loaded.slug === slug ? loaded.index : null;

  useEffect(() => {
    if (!categoryData) return;
    let active = true;
    getCategorySubcategories(slug)
      .then(index => {
        if (active) setLoaded({ slug, index });
      })
      .catch(console.error);
    return () => {
      active = false;
    };
  }, [slug, categoryData]);

  const pages = useMemo(() => {
    const all = categoryIndex?.pages ?? [];
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return all;
    return all.filter(page => {
      const text = normalize(`${page.name} ${page.description ?? ''}`);
      return terms.every(term => text.includes(term));
    });
  }, [categoryIndex, query]);

  if (!categoryData) {
    return (
      <Section>
        <Breadcrumbs className="mb-8" />
        <Banner
          type="error"
          title="Category not found"
          description="The category you are looking for does not exist."
          icon
        />
      </Section>
    );
  }

  return (
    <>
      <SEO
        title={categoryData.category}
        description={categoryData.description}
        keywords={`${categoryData.category}, Santo Niño, ${keywords}`}
      />
      <Section>
        <Breadcrumbs className="mb-8" />

        <header className="mb-8 flex items-start gap-4">
          {Icon && (
            <div className="shrink-0 rounded-md bg-primary-100 p-3 text-primary-600">
              <Icon className="h-8 w-8" />
            </div>
          )}
          <div className="min-w-0">
            <Heading className="mb-2 leading-tight">
              {categoryData.category}
            </Heading>
            <Text className="max-w-2xl text-gray-600">
              {categoryData.description}
            </Text>
          </div>
        </header>

        {!categoryIndex ? (
          <Text className="text-gray-600">Loading…</Text>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="min-w-0">
              {categoryIndex.title && (
                <Heading level={3}>{categoryIndex.title}</Heading>
              )}
              {categoryIndex.description && (
                <Text className="mb-4 max-w-2xl text-gray-600">
                  {categoryIndex.description}
                </Text>
              )}
              {categoryIndex.searchable && (
                <label className="relative mb-4 block">
                  <span className="sr-only">
                    Filter {categoryData.category}
                  </span>
                  <Search
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder={`Search ${categoryIndex.pages.length} ${categoryData.category.toLowerCase()}…`}
                    className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </label>
              )}
              {pages.length > 0 ? (
                <PageCardList
                  pages={pages}
                  basePath={`${basePath}/${slug}`}
                  layout={categoryIndex.layout}
                />
              ) : (
                <Text className="text-gray-600">
                  Nothing matches “{query}”.
                </Text>
              )}
            </div>
            <aside className="lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto">
              <OfficePanel
                office={categoryIndex.office}
                forms={categoryIndex.forms}
              />
            </aside>
          </div>
        )}
      </Section>
    </>
  );
}
