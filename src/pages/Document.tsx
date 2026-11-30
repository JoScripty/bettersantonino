import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Banner } from '@bettergov/kapwa/banner';
import { useParams } from 'react-router';
import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  loadMarkdownContent,
  type MarkdownContent,
} from '../lib/markdownLoader';
import { createMarkdownComponents } from '../lib/markdownComponents';
import { Card, CardHeader } from '@bettergov/kapwa/card';
import { getTypographyTheme } from '../lib/typographyThemes';
import { serviceCategories, governmentCategories } from '../data/yamlLoader';
import SEO from '../components/SEO';
import SuggestEdit from '../components/ui/SuggestEdit';
import NotFound from './NotFound';

interface DocumentProps {
  theme?: string;
  categoryType?: 'service' | 'government';
}

type LoadState =
  | { key: string; status: 'ready'; content: MarkdownContent }
  | { key: string; status: 'error' };

export default function Document({
  theme: initialTheme = 'default',
  categoryType,
}: DocumentProps) {
  const { documentSlug, category } = useParams();
  // Results are tagged with the page they belong to, so the previous page is
  // never shown while the next one loads.
  const pageKey = `${categoryType}/${category}/${documentSlug}`;
  const [state, setState] = useState<LoadState | null>(null);

  const markdownComponents = createMarkdownComponents(
    getTypographyTheme(initialTheme)
  );

  useEffect(() => {
    if (!documentSlug || !category || !categoryType) return;
    let active = true;
    loadMarkdownContent(documentSlug, category, categoryType)
      .then(content => {
        if (active) setState({ key: pageKey, status: 'ready', content });
      })
      .catch(() => {
        if (active) setState({ key: pageKey, status: 'error' });
      });
    return () => {
      active = false;
    };
  }, [documentSlug, category, categoryType, pageKey]);

  if (!documentSlug || !category || !categoryType) {
    return <NotFound />;
  }

  const current = state && state.key === pageKey ? state : null;

  if (!current) {
    return (
      <Section className="pb-16">
        <Banner type="info" description="Loading document..." />
      </Section>
    );
  }

  if (current.status === 'error') {
    return <NotFound />;
  }

  const markdownContent = current.content;
  const isGovernment = categoryType === 'government';
  const sectionHref = isGovernment ? '/government' : '/services';
  const categoryData = (
    isGovernment ? governmentCategories : serviceCategories
  ).categories.find(c => c.slug === category);
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: isGovernment ? 'Government' : 'Services', href: sectionHref },
    {
      label: categoryData?.category ?? category,
      href: `${sectionHref}/${category}`,
    },
    {
      label: markdownContent.title ?? documentSlug,
      href: `${sectionHref}/${category}/${documentSlug}`,
    },
  ];

  return (
    <>
      <SEO
        title={markdownContent.title || documentSlug}
        description={
          markdownContent.description ||
          `Government service information for ${documentSlug}`
        }
        keywords={`${documentSlug}, government services, public services, local government`}
      />
      <Section className="pb-16">
        <div className="mx-auto max-w-4xl">
          <Breadcrumbs className="mb-8" items={breadcrumbs} />
          <Card className="markdown-content">
            <CardHeader>
              {/* skipHtml drops raw HTML such as <!-- TODO --> comments, which
                react-markdown otherwise prints as literal text. */}
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
                skipHtml
              >
                {markdownContent.content}
              </ReactMarkdown>
            </CardHeader>
          </Card>
          <SuggestEdit
            title={markdownContent.title || documentSlug}
            className="mt-6"
          />
        </div>
      </Section>
    </>
  );
}
