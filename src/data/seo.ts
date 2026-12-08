import { faqItems, homeFaqItems, type FaqItem } from './faq';
import { aso, copy, pricing, site, sitePath, type Locale } from './site';
import { releases } from './releases';

export const CANONICAL_ORIGIN = 'https://www.recapmoments.app';
export const HREFLANG = { en: 'en', zh: 'zh-CN', xDefault: 'x-default' } as const;
export const SITEMAP_LASTMOD = '2026-12-08';
export const INDEXABLE_PAGES = ['', 'privacy', 'terms', 'credits', 'changelog', 'contact', 'faq'] as const;

export function absoluteUrl(locale: Locale, page = '') {
  return `${site.origin}${sitePath(locale, page)}`;
}

export function shareImage(locale: Locale) {
  return `${site.origin}${locale === 'zh' ? '/og-home-zh.jpg' : '/og-home.jpg'}`;
}

export function sitemapRoutes() {
  const pages = INDEXABLE_PAGES.filter((page) => site.legalApproved || !['privacy', 'terms'].includes(page));
  return pages.flatMap((page) => (['en', 'zh'] as Locale[]).map((locale) => ({ locale, page, loc: absoluteUrl(locale, page) })));
}

function howToSteps(locale: Locale) {
  return [...copy[locale].install.steps];
}

function faqPageNode(locale: Locale, canonical: string, items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    inLanguage: locale === 'zh' ? HREFLANG.zh : HREFLANG.en,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function structuredData(locale: Locale, page: string, title: string, description: string, canonical: string) {
  const t = copy[locale];
  const origin = site.origin;
  const inLanguage = locale === 'zh' ? HREFLANG.zh : HREFLANG.en;
  const organizationId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  const organization = {
    '@type': 'Organization',
    '@id': organizationId,
    name: 'Recap',
    url: `${origin}/`,
    logo: `${origin}/app-icon.png`,
    ...(site.contactEmail ? {
      email: site.contactEmail,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: site.contactEmail,
        availableLanguage: ['English', 'Chinese'],
      },
    } : {}),
    sameAs: ['https://github.com/Jeffery-Ho/Recap-landing', site.developer.url, site.discordUrl],
  };
  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${origin}/`,
    name: 'Recap',
    inLanguage: locale === 'zh' ? [HREFLANG.en, HREFLANG.zh] : HREFLANG.en,
    publisher: { '@id': organizationId },
  };
  const webpage = {
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    inLanguage,
    isPartOf: { '@id': websiteId },
  };
  const graph: Record<string, unknown>[] = [organization, website, webpage];
  if (page === 'faq') {
    graph.push(faqPageNode(locale, canonical, faqItems(locale)));
    return { '@context': 'https://schema.org', '@graph': graph };
  }
  if (page !== '') return { '@context': 'https://schema.org', '@graph': graph };

  const paid = pricing[locale];
  const currency = locale === 'zh' ? 'CNY' : 'USD';
  const priceValue = (raw: string) => raw.replace(/[^0-9.]/g, '');
  const app = {
    '@type': ['SoftwareApplication', 'MobileApplication'],
    '@id': `${origin}/#application`,
    name: aso.appName[locale],
    alternateName: 'Recap',
    slogan: aso.subtitle[locale],
    keywords: aso.keywords[locale].join(', '),
    description: t.description,
    url: `${origin}/`,
    applicationCategory: 'PhotoApplication',
    operatingSystem: 'iOS 18.6 or later',
    isAccessibleForFree: true,
    softwareVersion: releases[0]?.version,
    ...(site.testflightUrl ? { downloadUrl: site.testflightUrl, installUrl: site.testflightUrl } : {}),
    screenshot: locale === 'zh' ? `${origin}/onboarding/week-zh.jpg` : `${origin}/onboarding/week-en.jpg`,
    image: `${origin}/app-icon.png`,
    featureList: t.pricingCopy.free.features,
    offers: [
      { '@type': 'Offer', name: t.pricingCopy.free.name, price: '0', priceCurrency: currency, description: t.pricingCopy.free.description, url: `${canonical}#pricing` },
      { '@type': 'Offer', name: t.pricingCopy.yearly.name, price: priceValue(paid[1].price), priceCurrency: currency, description: t.pricingCopy.yearly.description, url: `${canonical}#pricing` },
      { '@type': 'Offer', name: t.pricingCopy.lifetime.name, price: priceValue(paid[2].price), priceCurrency: currency, description: t.pricingCopy.lifetime.description, url: `${canonical}#pricing` },
    ],
    publisher: { '@id': organizationId },
  };
  graph.push(app, faqPageNode(locale, canonical, homeFaqItems(locale)));
  const steps = howToSteps(locale);
  if (steps.length >= 2) {
    graph.push({
      '@type': 'HowTo',
      '@id': `${canonical}#install`,
      name: t.install.help,
      description: t.install.lead,
      inLanguage,
      step: steps.map((text, index) => ({ '@type': 'HowToStep', position: index + 1, text })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
