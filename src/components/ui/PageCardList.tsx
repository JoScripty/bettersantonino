import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@bettergov/kapwa/card';
import { Link } from 'react-router';
import { Text } from './Text';
import { cn } from '../../lib/utils';
import type { Subcategory } from '../../data/yamlLoader';

interface PageCardListProps {
  pages: Subcategory[];
  /** Route of the parent listing, e.g. `/services/social-welfare`. */
  basePath: string;
  /** `list` = one column, `grid` = two columns from `sm`. */
  layout?: 'grid' | 'list';
}

/**
 * Cards for the pages of a category (Services and Government listings).
 * Same card style as the Home category cards: top border, whole card is
 * one link, and every card in a row has the same height.
 */
export default function PageCardList({
  pages,
  basePath,
  layout = 'list',
}: PageCardListProps) {
  return (
    <ul
      className={cn(
        'grid grid-cols-1 gap-4',
        layout === 'grid' && 'sm:grid-cols-2'
      )}
    >
      {pages.map(page => (
        <li key={page.slug}>
          <Card hoverable className="h-full border-t-4 border-primary-500">
            <Link
              to={`${basePath}/${page.slug}`}
              className="flex h-full rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
            >
              <CardContent className="flex h-full w-full flex-col p-6">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  {page.name}
                </h3>
                {page.description && (
                  <Text className="max-w-none text-gray-800">
                    {page.description}
                  </Text>
                )}
                <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-primary-600">
                  View details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </CardContent>
            </Link>
          </Card>
        </li>
      ))}
    </ul>
  );
}
