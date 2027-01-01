import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { releaseEnvironment } from './scripts/environment.mjs';

// Production is always the site root. SITE_BASE remains only for local sub-path experiments.
const env = releaseEnvironment();
const base = env.SITE_BASE || '/';
const origin = 'https://www.recapmoments.app';
const sitemapLastmod = '2027-01-01';
// One canonical sitemap: /sitemap.xml (urlset + hreflang including x-default). Do not also emit sitemap-index.xml.

function recapSitemapXml() {
  return {
    name: 'recap-sitemap-xml',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const legalOk = (releaseEnvironment().LEGAL_CONTENT_APPROVED ?? 'true') === 'true';
        const bilingualPages = ['', 'annual-rewind', 'privacy', 'terms', 'credits', 'changelog', 'contact', 'faq']
          .filter((page) => legalOk || !['privacy', 'terms'].includes(page));
        const englishOnlyPages = ['apple-photos-year-in-review'];
        const loc = (locale, page) => `${origin}${locale === 'zh' ? '/zh/' : '/'}${page ? `${page}/` : ''}`;
        const bilingualLinks = (page) => [
          `    <xhtml:link rel="alternate" hreflang="en" href="${loc('en', page)}"/>`,
          `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${loc('zh', page)}"/>`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${loc('en', page)}"/>`,
        ].join('\n');
        const englishOnlyLinks = (page) => [
          `    <xhtml:link rel="alternate" hreflang="en" href="${loc('en', page)}"/>`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${loc('en', page)}"/>`,
        ].join('\n');
        const url = (locale, page, links) => `  <url>\n    <loc>${loc(locale, page)}</loc>\n    <lastmod>${sitemapLastmod}</lastmod>\n${links}\n  </url>`;
        const body = [
          ...bilingualPages.flatMap((page) => [url('en', page, bilingualLinks(page)), url('zh', page, bilingualLinks(page))]),
          ...englishOnlyPages.map((page) => url('en', page, englishOnlyLinks(page))),
        ].join('\n');
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
        writeFileSync(fileURLToPath(new URL('sitemap.xml', dir)), xml);
      },
    },
  };
}

export default defineConfig({
  site: origin,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [recapSitemapXml()],
});
