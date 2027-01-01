import { applePhotosYearInReviewCopy, APPLE_PHOTOS_YEAR_IN_REVIEW_PAGE } from './apple-photos-year-in-review';
import { annualRewindCopy } from './annual-rewind';
import { faqItems, homeFaqItems, type FaqItem } from './faq';
import { aso, copy, pricing, site, sitePath, type Locale } from './site';
import { releases } from './releases';

export const CANONICAL_ORIGIN = 'https://www.recapmoments.app';
export const HREFLANG = { en: 'en', zh: 'zh-CN', xDefault: 'x-default' } as const;
export const SITEMAP_LASTMOD = '2027-01-01';
export const BILINGUAL_PAGES = ['', 'annual-rewind', 'privacy', 'terms', 'credits', 'changelog', 'contact', 'faq'] as const;
export const ENGLISH_ONLY_PAGES = [APPLE_PHOTOS_YEAR_IN_REVIEW_PAGE] as const;
export const INDEXABLE_PAGES = [...BILINGUAL_PAGES, ...ENGLISH_ONLY_PAGES] as const;

export function absoluteUrl(locale: Locale, page = '') {
  return `${site.origin}${sitePath(locale, page)}`;
}

export function shareImage(locale: Locale, page = '') {
  if (page === 'annual-rewind') {
    return `${site.origin}${locale === 'zh' ? '/og-annual-rewind-zh.jpg' : '/og-annual-rewind.jpg'}`;
  }
  return `${site.origin}${locale === 'zh' ? '/og-home-zh.jpg' : '/og-home.jpg'}`;
}

export function sitemapRoutes() {
  const bilingual = BILINGUAL_PAGES.filter((page) => site.legalApproved || !['privacy', 'terms'].includes(page));
  return [
    ...bilingual.flatMap((page) => (['en', 'zh'] as Locale[]).map((locale) => ({ locale, page, loc: absoluteUrl(locale, page) }))),
    ...ENGLISH_ONLY_PAGES.map((page) => ({ locale: 'en' as Locale, page, loc: absoluteUrl('en', page) })),
  ];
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

function breadcrumbName(locale: Locale, page: string) {
  const t = copy[locale];
  const map: Record<string, string> = {
    'annual-rewind': annualRewindCopy[locale].navLabel,
    [APPLE_PHOTOS_YEAR_IN_REVIEW_PAGE]: applePhotosYearInReviewCopy.crumbCurrent,
    faq: t.nav.faq,
    changelog: t.updates.title,
    contact: t.contact,
    privacy: t.privacy,
    terms: t.terms,
    credits: t.credits,
  };
  return map[page] ?? page;
}

function breadcrumbNode(locale: Locale, page: string, canonical: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Recap', item: absoluteUrl(locale) },
      { '@type': 'ListItem', position: 2, name: breadcrumbName(locale, page), item: canonical },
    ],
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
    alternateName: 'Recap Moments',
    description: t.description,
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
    alternateName: 'Recap Moments',
    description: t.description,
    inLanguage: [HREFLANG.en, HREFLANG.zh],
    publisher: { '@id': organizationId },
  };
  const webpage = {
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    inLanguage,
    dateModified: SITEMAP_LASTMOD,
    isPartOf: { '@id': websiteId },
    ...(page !== '' ? { breadcrumb: { '@id': `${canonical}#breadcrumb` } } : {}),
    ...(page === 'annual-rewind' || page === APPLE_PHOTOS_YEAR_IN_REVIEW_PAGE ? {
      primaryImageOfPage: shareImage(locale, page),
      mainEntity: { '@id': `${canonical}#article` },
    } : {}),
  };
  const graph: Record<string, unknown>[] = [organization, website, webpage];
  if (page !== '') {
    graph.push(breadcrumbNode(locale, page, canonical));
  }
  if (page === 'faq') {
    graph.push(faqPageNode(locale, canonical, faqItems(locale)));
    return { '@context': 'https://schema.org', '@graph': graph };
  }
  if (page === APPLE_PHOTOS_YEAR_IN_REVIEW_PAGE) {
    const guide = applePhotosYearInReviewCopy;
    graph.push(
      {
        '@type': 'Article',
        '@id': `${canonical}#article`,
        url: canonical,
        headline: guide.heading,
        description: guide.description,
        inLanguage,
        datePublished: guide.meta.publishedDate,
        dateModified: SITEMAP_LASTMOD,
        image: shareImage(locale, page),
        keywords: guide.keywords.join(', '),
        author: {
          '@type': 'Person',
          name: site.developer.name,
          url: site.developer.url,
        },
        publisher: { '@id': organizationId },
        mainEntityOfPage: { '@id': `${canonical}#webpage` },
      },
      {
        '@type': 'HowTo',
        '@id': `${canonical}#howto`,
        name: guide.howToTitle,
        description: guide.howToLead,
        inLanguage,
        step: guide.steps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.title,
          text: step.body,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        inLanguage,
        mainEntity: guide.faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    );
    return { '@context': 'https://schema.org', '@graph': graph };
  }
  if (page === 'annual-rewind') {
    const rewind = annualRewindCopy[locale];
    graph.push(
      {
        '@type': 'Article',
        '@id': `${canonical}#article`,
        url: canonical,
        headline: rewind.heading,
        description: rewind.description,
        inLanguage,
        datePublished: rewind.meta.publishedDate,
        dateModified: SITEMAP_LASTMOD,
        image: shareImage(locale, page),
        keywords: rewind.keywords.join(', '),
        author: {
          '@type': 'Person',
          name: site.developer.name,
          url: site.developer.url,
        },
        publisher: { '@id': organizationId },
        mainEntityOfPage: { '@id': `${canonical}#webpage` },
      },
      {
        '@type': 'HowTo',
        '@id': `${canonical}#howto`,
        name: rewind.howToTitle,
        description: rewind.howToLead,
        inLanguage,
        step: rewind.steps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.title,
          text: step.body,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        inLanguage,
        mainEntity: rewind.faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    );
    return { '@context': 'https://schema.org', '@graph': graph };
  }
  if (page !== '') return { '@context': 'https://schema.org', '@graph': graph };

  const paid = pricing[locale];
  const currency = locale === 'zh' ? 'CNY' : 'USD';
  const priceValue = (raw: string) => raw.replace(/[^0-9.]/g, '');
  const proFeatures = t.pricingCopy.yearly.features.flatMap((item) => (typeof item === 'string' ? [] : [item.label]));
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
    applicationSubCategory: locale === 'zh' ? '相册整理与回顾' : 'Photo Organizer & Memory Recap',
    operatingSystem: 'iOS 18.6 or later',
    inLanguage: [HREFLANG.en, HREFLANG.zh],
    isAccessibleForFree: true,
    softwareVersion: releases[0]?.version,
    dateModified: releases[0]?.date ?? SITEMAP_LASTMOD,
    releaseNotes: absoluteUrl(locale, 'changelog'),
    softwareHelp: absoluteUrl(locale, 'faq'),
    ...(site.appStoreUrl ? { downloadUrl: site.appStoreUrl, installUrl: site.appStoreUrl } : {}),
    screenshot: locale === 'zh' ? `${origin}/onboarding/week-zh.jpg` : `${origin}/onboarding/week-en.jpg`,
    image: `${origin}/app-icon.png`,
    featureList: [...t.pricingCopy.free.features, ...proFeatures],
    author: {
      '@type': 'Person',
      name: site.developer.name,
      url: site.developer.url,
    },
    offers: [
      { '@type': 'Offer', name: t.pricingCopy.free.name, price: '0', priceCurrency: currency, availability: 'https://schema.org/InStock', description: t.pricingCopy.free.description, url: `${canonical}#pricing` },
      { '@type': 'Offer', name: t.pricingCopy.yearly.name, price: priceValue(paid[1].price), priceCurrency: currency, availability: 'https://schema.org/InStock', description: t.pricingCopy.yearly.description, url: `${canonical}#pricing` },
      { '@type': 'Offer', name: t.pricingCopy.lifetime.name, price: priceValue(paid[2].price), priceCurrency: currency, availability: 'https://schema.org/InStock', description: t.pricingCopy.lifetime.description, url: `${canonical}#pricing` },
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
