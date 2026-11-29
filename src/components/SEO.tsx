import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router';
import { lguFullName, site } from '../config/site';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  /** Full URL of the page; defaults to the site URL plus the current path. */
  url?: string;
  type?: string;
  siteName?: string;
  /** Keep this page out of search results (used by the 404 page). */
  noindex?: boolean;
}

/** Makes a site-relative path such as "/og-image.png" absolute. */
const absolute = (pathOrUrl: string) =>
  /^https?:\/\//.test(pathOrUrl)
    ? pathOrUrl
    : `${site.websiteUrl}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;

export default function SEO({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  siteName = site.name,
  noindex = false,
}: SEOProps) {
  const { pathname } = useLocation();

  const defaultTitle = `${siteName} | Community portal for ${site.shortName}, ${site.province}`;
  const defaultDescription =
    import.meta.env.VITE_SITE_DESCRIPTION ||
    `${siteName} is an independent community guide to the services and public records of ${lguFullName}. Not an official government website.`;
  const defaultKeywords =
    import.meta.env.VITE_SITE_KEYWORDS ||
    `${site.shortName}, ${site.province}, ${site.lguName}, services, hotlines, public records, community portal`;

  const fullTitle = title ? `${title} | ${siteName}` : defaultTitle;
  const fullDescription = description || defaultDescription;
  const fullKeywords = keywords || defaultKeywords;
  // Canonical URLs have no trailing slash, except the home page.
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const fullUrl = url || absolute(path);
  const fullImage = absolute(
    image || import.meta.env.VITE_OG_IMAGE_URL || '/og-image.png'
  );
  const twitterHandle = import.meta.env.VITE_TWITTER_HANDLE || '';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={fullKeywords} />
      <meta
        name="robots"
        content={noindex ? 'noindex, follow' : 'index, follow'}
      />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="en_PH" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={fullImage} />
      {twitterHandle && <meta name="twitter:site" content={twitterHandle} />}
    </Helmet>
  );
}
