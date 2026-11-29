import * as LucideIcons from 'lucide-react';
import { Card, CardContent } from '@bettergov/kapwa/card';
import { Link } from 'react-router';
import { Text } from '../ui/Text';
import type { Category } from '../../data/yamlLoader';

type IconType = React.ComponentType<{ className?: string }>;

interface CategoryGridProps {
  categories: Category[];
  /** Route prefix, e.g. `/services` or `/government`. */
  basePath: string;
  /** Optional short text per slug shown at the bottom, e.g. "58 documents". */
  badges?: Record<string, string>;
}

/** Card grid for Services, Government, and Transparency categories. */
export default function CategoryGrid({
  categories,
  basePath,
  badges,
}: CategoryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {categories.map(category => {
        const Icon = LucideIcons[category.icon as keyof typeof LucideIcons] as
          IconType | undefined;

        return (
          <Card
            key={category.slug}
            hoverable
            className="h-full border-t-4 border-primary-500"
          >
            <Link
              to={`${basePath}/${category.slug}`}
              className="flex h-full rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
            >
              <CardContent className="flex h-full w-full flex-col p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="shrink-0 rounded-md bg-primary-100 p-3 text-primary-600">
                    {Icon && <Icon className="h-6 w-6" />}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {category.category}
                  </h3>
                </div>
                <Text className="text-gray-800">{category.description}</Text>
                {badges?.[category.slug] && (
                  <span className="mt-auto pt-3 text-xs font-semibold uppercase tracking-wide text-primary-700">
                    {badges[category.slug]}
                  </span>
                )}
              </CardContent>
            </Link>
          </Card>
        );
      })}
    </div>
  );
}
