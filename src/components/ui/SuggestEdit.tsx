import { Link, useLocation } from 'react-router';
import { PencilLine } from 'lucide-react';
import { contributeMailto, site } from '../../config/site';
import { cn } from '../../lib/utils';

interface SuggestEditProps {
  /** Name of the page, used in the e-mail subject. */
  title: string;
  className?: string;
}

const linkClass =
  'font-medium text-primary-700 underline-offset-2 hover:underline';

/** "See something wrong?" line with a pre-filled e-mail about this page. */
export default function SuggestEdit({ title, className }: SuggestEditProps) {
  const { pathname, search } = useLocation();
  const href = contributeMailto(
    `Suggestion: ${title}`,
    `Page: ${site.websiteUrl}${pathname}${search}\n\nWhat is wrong or missing:\n\nThe correct information:\n\nHow I know:\n`
  );

  return (
    <p
      className={cn(
        'flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-600',
        className
      )}
    >
      <PencilLine className="h-4 w-4 text-primary-600" aria-hidden="true" />
      <span>See something wrong or missing on this page?</span>
      <a href={href} className={linkClass}>
        Suggest an edit
      </a>
      <span aria-hidden="true">·</span>
      <Link to="/contribute" className={linkClass}>
        Other ways to help
      </Link>
    </p>
  );
}
