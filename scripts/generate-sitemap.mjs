/**
 * Writes dist/sitemap.xml after `vite build`, listing every page of the site.
 *
 * Pages come from the same YAML files the app reads:
 *   src/data/{services,government}.yaml   → category pages
 *   content/{services,government}/<category>/index.yaml → document pages
 * plus the fixed routes and transparency sections below.
 *
 * The site address comes from VITE_WEBSITE_URL (default
 * https://bettersantonino.org), matching src/config/site.ts.
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as yaml from 'js-yaml';
import 'dotenv/config';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = (
  process.env.VITE_WEBSITE_URL || 'https://bettersantonino.org'
).replace(/\/+$/, '');

const readYaml = path => yaml.load(readFileSync(join(ROOT, path), 'utf8'));

const paths = [
  '/',
  '/services',
  '/government',
  '/transparency',
  '/hotlines',
  '/about',
  '/contribute',
  // Keep in sync with transparencySections in src/data/navigation.ts.
  '/transparency/full-disclosure',
  '/transparency/bids',
  '/transparency/ordinances',
  '/transparency/citizens-charter',
];

for (const section of ['services', 'government']) {
  const { categories = [] } = readYaml(`src/data/${section}.yaml`);
  for (const { slug } of categories) {
    paths.push(`/${section}/${slug}`);
    const index = `content/${section}/${slug}/index.yaml`;
    if (!existsSync(join(ROOT, index))) continue;
    const { pages = [] } = readYaml(index) ?? {};
    for (const page of pages) paths.push(`/${section}/${slug}/${page.slug}`);
  }
}

const escape = text =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...new Set(paths)]
  .map(
    path =>
      `  <url><loc>${escape(SITE + (path === '/' ? '/' : path))}</loc></url>`
  )
  .join('\n')}
</urlset>
`;

const out = join(ROOT, 'dist', 'sitemap.xml');
if (!existsSync(dirname(out))) {
  console.error('dist/ not found. Run `vite build` first.');
  process.exit(1);
}
writeFileSync(out, xml);
console.log(`Wrote dist/sitemap.xml (${new Set(paths).size} URLs)`);
