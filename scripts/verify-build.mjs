import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'parse5';

const root = 'dist';
const origin = 'https://www.recapmoments.app';
const APP_STORE_URL = 'https://apps.apple.com/app/id6806902034';
const APP_STORE_EVENT_URL = 'https://apps.apple.com/app/id6806902034?eventid=6846076375';
const APP_STORE_EVENT_ENDS_AT = Date.parse('2027-01-16T15:30:00.000Z');
const expectedRewindStoreUrl = Date.now() < APP_STORE_EVENT_ENDS_AT ? APP_STORE_EVENT_URL : APP_STORE_URL;
const EN_REWIND_TITLE = 'Recap 2026: Photo Year in Review on iPhone — Annual Rewind';
const ZH_REWIND_TITLE = 'Recap 2026 年度回顾：iPhone 年度照片回顾与快闪视频';
const EN_REWIND_DESCRIPTION = 'Does Apple Photos do a 2026 year in review? It makes Memories, but no year-end recap. Recap 2026 lets you pick 4 to 24 photos and make a slideshow on iPhone.';
const ZH_REWIND_DESCRIPTION = '系统「照片」会自动生成回忆，但没有单独的年度回顾。Recap 2026 让你按月份挑 4 至 24 张，在 iPhone 上做成幻灯片和快闪视频。';
const GUIDE_ROUTE = '/apple-photos-year-in-review/';
const EN_GUIDE_TITLE = 'Does Apple Photos Have a 2026 Year in Review (or Wrapped)?';
const EN_GUIDE_DESCRIPTION = 'Apple Photos has Memories, not a 2026 Wrapped. See what it can do natively, then make a customizable photo year in review on iPhone with Recap.';
const routes = ['/', '/zh/', '/annual-rewind/', '/zh/annual-rewind/', '/privacy/', '/zh/privacy/', '/terms/', '/zh/terms/', '/credits/', '/zh/credits/', '/changelog/', '/zh/changelog/', '/contact/', '/zh/contact/', '/faq/', '/zh/faq/', GUIDE_ROUTE];
const distFile = (urlPath) => join(root, String(urlPath).replace(/^\//, ''));
const pathFor = (url) => distFile(`${url}index.html`);
const documents = new Map();
const all = (node) => [node, ...(node.childNodes ?? []).flatMap(all)];
const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value;
const mentionsRetiredV2 = (value) => /(?:^|\/\/|https?:\/\/[^/]+)?\/v2(?:\/|$|\?|#)/.test(value ?? '');
const mentionsApexHost = (value) => /https:\/\/recapmoments\.app(?![\w.-])/.test(value ?? '');
const jsonLd = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const htmlText = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const stripFaqLinks = (html) => html.replace(/<a href="[^"]*">|<\/a>/g, '');
const hasFaqAnswer = (html, text) => {
  const escaped = htmlText(text);
  if (html.includes(`>${escaped}</p>`)) return true;
  return [...html.matchAll(/<div class="faq-answer"><p>([\s\S]*?)<\/p>/g)]
    .some((match) => stripFaqLinks(match[1]) === escaped);
};
const faqHomeHashes = new Set(['features', 'feature-week', 'feature-places', 'feature-memories', 'feature-cleanup', 'browse', 'browse-random', 'browse-print', 'browse-rewind', 'share', 'privacy', 'install', 'installation', 'stats', 'recap-assistant', 'pricing']);

for (const route of routes) {
  assert(existsSync(pathFor(route)), `Missing route: ${route}`);
  const html = readFileSync(pathFor(route), 'utf8');
  const nodes = all(parse(html));
  documents.set(route, nodes);
  assert.equal(attr(nodes.find((node) => node.tagName === 'html'), 'lang'), route.startsWith('/zh/') ? 'zh-CN' : 'en');
  assert.equal(nodes.filter((node) => node.tagName === 'h1').length, 1, `${route}: exactly one h1`);
  const canonical = attr(nodes.find((node) => attr(node, 'rel') === 'canonical'), 'href');
  assert.equal(canonical, `${origin}${route}`, `${route}: canonical`);
  assert(!mentionsRetiredV2(canonical), `${route}: canonical must not use /v2/`);
  assert(!mentionsApexHost(canonical), `${route}: canonical must use www`);
  const hreflangLanguages = route === GUIDE_ROUTE ? ['en', 'x-default'] : ['en', 'zh-CN', 'x-default'];
  for (const language of hreflangLanguages) {
    const alternate = nodes.find((node) => attr(node, 'hreflang') === language && attr(node, 'rel') === 'alternate');
    assert(alternate, `${route}: ${language} alternate`);
    assert(!mentionsRetiredV2(attr(alternate, 'href')), `${route}: ${language} hreflang must not use /v2/`);
    assert(!mentionsApexHost(attr(alternate, 'href')), `${route}: ${language} hreflang must use www`);
  }
  if (route === GUIDE_ROUTE) {
    assert(!nodes.some((node) => attr(node, 'hreflang') === 'zh-CN' && attr(node, 'rel') === 'alternate'), `${route}: must not emit a zh-CN hreflang to a missing translation`);
  }
  const ogUrl = attr(nodes.find((node) => attr(node, 'property') === 'og:url'), 'href') ?? attr(nodes.find((node) => attr(node, 'property') === 'og:url'), 'content');
  assert.equal(ogUrl, canonical, `${route}: og:url`);
  assert.equal(attr(nodes.find((node) => attr(node, 'property') === 'og:image:width'), 'content'), '1200', `${route}: og:image:width`);
  assert.equal(attr(nodes.find((node) => attr(node, 'property') === 'og:image:height'), 'content'), route === '/' ? '1200' : '630', `${route}: og:image:height`);
  assert(attr(nodes.find((node) => attr(node, 'property') === 'og:image:alt'), 'content'), `${route}: og:image:alt`);
  assert.equal(attr(nodes.find((node) => attr(node, 'name') === 'twitter:card'), 'content'), route === '/' ? 'summary' : 'summary_large_image', `${route}: twitter:card`);
  assert(attr(nodes.find((node) => attr(node, 'name') === 'twitter:image:alt'), 'content'), `${route}: twitter:image:alt`);
  const image = attr(nodes.find((node) => attr(node, 'property') === 'og:image'), 'content');
  const imageFile = route === '/'
    ? 'og-home-preview.jpg'
    : route === '/annual-rewind/'
      ? 'og-annual-rewind.jpg'
      : route === '/zh/annual-rewind/'
        ? 'og-annual-rewind-zh.jpg'
        : route.startsWith('/zh/') ? 'og-home-zh.jpg' : 'og-home.jpg';
  assert.equal(image, `${origin}/${imageFile}`, `${route}: locale share image`);
  const ogType = attr(nodes.find((node) => attr(node, 'property') === 'og:type'), 'content');
  assert.equal(ogType, route.includes('annual-rewind') || route === GUIDE_ROUTE ? 'article' : 'website', `${route}: og:type`);
  assert.equal(attr(nodes.find((node) => attr(node, 'name') === 'apple-itunes-app'), 'content'), 'app-id=6806902034', `${route}: Apple Smart App Banner`);
  const rewindNav = route.startsWith('/zh/') ? '/zh/annual-rewind/' : '/annual-rewind/';
  assert(nodes.some((node) => node.tagName === 'a' && attr(node, 'class') === 'header-link' && attr(node, 'href') === rewindNav), `${route}: header nav links to Annual Rewind`);
  assert.equal(attr(nodes.find((node) => attr(node, 'name') === 'twitter:image'), 'content'), image, `${route}: sharing tags use the same image`);
  assert(!nodes.some((node) => attr(node, 'name') === 'robots' && /noindex/.test(attr(node, 'content') ?? '')), `${route}: root canonical pages must be indexable`);
  const graph = jsonLd(html)['@graph'];
  assert(graph.some((node) => [].concat(node['@type']).includes('Organization')), `${route}: Organization`);
  assert(graph.some((node) => node['@type'] === 'WebSite'), `${route}: WebSite`);
  assert(graph.some((node) => node['@type'] === 'WebPage' && node.url === canonical), `${route}: WebPage`);
  if (route !== '/' && route !== '/zh/') {
    assert(graph.some((node) => node['@type'] === 'BreadcrumbList'), `${route}: BreadcrumbList`);
  }
  assert(nodes.some((node) => node.tagName === 'link' && attr(node, 'rel') === 'alternate' && attr(node, 'type') === 'text/plain' && attr(node, 'href') === `${origin}/llms.txt`), `${route}: llms.txt discovery link`);
  assert.ok(!graph.some((node) => node.aggregateRating), `${route}: no unearned aggregateRating`);
  assert.ok(!graph.some((node) => [].concat(node['@type']).includes('VideoObject')), `${route}: no VideoObject for decorative demos`);
  assert(!mentionsApexHost(html), `${route}: HTML must not advertise the apex host`);

  const ids = nodes.map((node) => attr(node, 'id')).filter(Boolean);
  assert.equal(ids.length, new Set(ids).size, `${route}: duplicate IDs`);
  for (const image of nodes.filter((node) => node.tagName === 'img')) {
    assert.notEqual(attr(image, 'alt'), undefined, `${route}: image alt`);
    assert(Number(attr(image, 'width')) > 0 && Number(attr(image, 'height')) > 0, `${route}: image dimensions`);
    assert(!mentionsRetiredV2(attr(image, 'src')), `${route}: image ${attr(image, 'src')} must not use /v2/`);
    assert(existsSync(distFile(attr(image, 'src'))), `${route}: missing image ${attr(image, 'src')}`);
  }
}

let checkedLinks = 0;
for (const [route, nodes] of documents) {
  for (const anchor of nodes.filter((node) => node.tagName === 'a')) {
    const href = attr(anchor, 'href');
    assert(href && href !== '#', `${route}: empty link`);
    assert(!mentionsRetiredV2(href), `${route}: internal link ${href} must not use /v2/`);
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const url = new URL(href, `${origin}${route}`);
    assert(documents.has(url.pathname), `${route}: missing linked page ${url.pathname}`);
    if (url.hash) assert(documents.get(url.pathname).some((node) => attr(node, 'id') === decodeURIComponent(url.hash.slice(1))), `${route}: missing anchor ${href}`);
    checkedLinks++;
  }
}

const englishCtas = documents.get('/').filter((node) => attr(node, 'data-beta-cta') !== undefined);
const chineseCtas = documents.get('/zh/').filter((node) => attr(node, 'data-beta-cta') !== undefined);
// Header, hero, install and closing.
assert.equal(englishCtas.length, 4);
assert.equal(chineseCtas.length, 4);
const ctas = [...englishCtas, ...chineseCtas];
assert.equal(new Set(ctas.map((node) => node.tagName === 'a' ? attr(node, 'href') : 'pending')).size, 1, 'All beta CTAs must have the same destination/state');
const appStoreHref = ctas.find((node) => node.tagName === 'a') ? attr(ctas.find((node) => node.tagName === 'a'), 'href') : null;
for (const node of ctas) {
  if (node.tagName === 'a') {
    assert.match(attr(node, 'href'), /^https:\/\/apps\.apple\.com\/.+$/);
    assert.equal(attr(node, 'href'), APP_STORE_URL, 'homepage download CTAs stay on the plain App Store listing');
  } else assert.equal(attr(node, 'role'), 'status', 'Pending downloads must not be dead buttons');
}
assert(appStoreHref, 'Primary App Store download buttons must be live links');
for (const route of ['/', '/zh/']) {
  const pricing = documents.get(route).find((node) => node.tagName === 'section' && attr(node, 'id') === 'pricing');
  const pricingLinks = all(pricing).filter((node) => node.tagName === 'a');
  assert.equal(pricingLinks.length, 3, `${route}: three pricing CTAs`);
  for (const link of pricingLinks) {
    assert.equal(attr(link, 'href'), appStoreHref, `${route}: pricing CTA must use the primary App Store URL, not #install`);
    assert.equal(attr(link, 'data-beta-cta'), undefined, `${route}: pricing CTA keeps its own label and is not a header/hero download button`);
  }
}
for (const route of ['/', '/zh/']) {
  const nodes = documents.get(route);
  for (const id of ['features', 'pricing', 'install', 'faq', 'updates', 'privacy']) assert(nodes.some((node) => attr(node, 'id') === id), `${route}: #${id} section`);
  assert.equal(nodes.filter((node) => node.tagName === 'details' && !['menu', 'language-control'].includes(attr(node, 'class'))).length, 6, `${route}: native, script-free FAQ`);
  assert(nodes.some((node) => node.tagName === 'img' && attr(node, 'fetchpriority') === 'high'), `${route}: prioritized hero image`);
  assert(nodes.some((node) => node.tagName === 'img' && attr(node, 'loading') === 'lazy'), `${route}: lazy secondary images`);
  // Every photograph appears once per page (the brand icon is exempt), like hive.ink's one-image-per-slot rule.
  const photoUses = new Map();
  // Device frames and app screen captures (data-frame) are not photographs and may repeat; the hero wall's loop copies and week-card thumbnails (data-loop-copy) repeat its own photos by design.
  for (const image of nodes.filter((node) => node.tagName === 'img' && attr(node, 'src').startsWith('/_astro/') && attr(node, 'data-frame') === undefined && attr(node, 'data-loop-copy') === undefined)) {
    const key = attr(image, 'src').replace(/_[^_]+$/, '');
    photoUses.set(key, (photoUses.get(key) ?? 0) + 1);
  }
  for (const [key, count] of photoUses) assert.equal(count, 1, `${route}: photo ${key} is used ${count} times`);
  for (const image of nodes.filter((node) => node.tagName === 'img' && attr(node, 'src').startsWith('/_astro/'))) {
    assert(attr(image, 'srcset') && attr(image, 'sizes'), `${route}: responsive image`);
  }
}
for (const file of ['404.html', '_redirects', '_headers', 'robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt', 'og-home.jpg', 'og-home-zh.jpg', 'og-annual-rewind.jpg', 'og-annual-rewind-zh.jpg']) assert(existsSync(join(root, file)), `Missing ${file}`);
assert(!existsSync(join(root, 'sitemap-index.xml')), 'must not emit sitemap-index.xml; canonical sitemap is sitemap.xml');
assert(!existsSync(join(root, 'sitemap-0.xml')), 'must not emit sitemap-0.xml; canonical sitemap is sitemap.xml');
for (const [route, nodes] of documents) {
  for (const node of nodes) {
    for (const name of ['href', 'src', 'srcset', 'content', 'action']) {
      const value = attr(node, name);
      if (value) assert(!mentionsRetiredV2(value), `${route}: ${name}=${value} must not use /v2/`);
    }
  }
}
const notFound = readFileSync(join(root, '404.html'), 'utf8');
assert(!mentionsRetiredV2(notFound), '404 page must not use /v2/');
const sitemapXml = readFileSync(distFile('sitemap.xml'), 'utf8');
assert.match(sitemapXml, /<urlset /);
assert.doesNotMatch(sitemapXml, /<sitemapindex/);
assert.match(sitemapXml, /<lastmod>2027-01-01<\/lastmod>/);
assert.match(sitemapXml, /hreflang="en"/);
assert.match(sitemapXml, /hreflang="zh-CN"/);
assert.match(sitemapXml, /hreflang="x-default"/);
assert(!mentionsRetiredV2(sitemapXml), 'sitemap must not list /v2/ URLs');
assert(!mentionsApexHost(sitemapXml), 'sitemap must use www');
assert.equal([...sitemapXml.matchAll(/<loc>/g)].length, routes.length, `sitemap.xml must list all ${routes.length} EN/ZH URLs once`);
for (const route of routes) {
  assert(sitemapXml.includes(`${origin}${route}`), `sitemap missing ${route}`);
}
assert.doesNotMatch(sitemapXml, /\/zh\/apple-photos-year-in-review\//, 'sitemap must not list a Chinese counterpart for the English-only guide');
assert.equal(readFileSync(distFile('og-home-preview.jpg')).readUInt16BE(0), 0xffd8, 'og-home-preview.jpg is JPEG');
assert.equal(readFileSync(distFile('og-home.jpg')).readUInt16BE(0), 0xffd8, 'og-home.jpg is JPEG');
assert.equal(readFileSync(distFile('og-home-zh.jpg')).readUInt16BE(0), 0xffd8, 'og-home-zh.jpg is JPEG');
assert.equal(readFileSync(distFile('og-annual-rewind.jpg')).readUInt16BE(0), 0xffd8, 'og-annual-rewind.jpg is JPEG');
assert.equal(readFileSync(distFile('og-annual-rewind-zh.jpg')).readUInt16BE(0), 0xffd8, 'og-annual-rewind-zh.jpg is JPEG');
const indexNowKey = 'b2bae20472e2a1921cde6ea477bb2c3d';
assert.equal(readFileSync(distFile(`${indexNowKey}.txt`), 'utf8').trim(), indexNowKey, 'IndexNow key file');
assert.match(readFileSync(distFile('_headers'), 'utf8'), new RegExp(`/${indexNowKey}\\.txt`));

const fontPreloads = (nodes) => nodes.filter((node) => node.tagName === 'link' && attr(node, 'rel') === 'preload' && attr(node, 'as') === 'font');
const zhFont = fontPreloads(documents.get('/zh/'));
assert.equal(zhFont.length, 1, 'zh home preloads the title font');
const fontHref = attr(zhFont[0], 'href');
assert(fontHref.endsWith('.woff2'), 'title font is woff2');
assert(!mentionsRetiredV2(fontHref), 'title font must not use /v2/');
const fontFile = distFile(fontHref);
assert(existsSync(fontFile), 'preloaded title font exists');
const fontBytes = readFileSync(fontFile).length;
assert(fontBytes < 80_000, `title font is ${fontBytes} bytes; keep the subset small`);
assert.equal(fontPreloads(documents.get('/zh/annual-rewind/')).length, 1, 'zh Annual Rewind preloads the title font');
assert.equal(attr(fontPreloads(documents.get('/zh/annual-rewind/'))[0], 'href'), fontHref, 'zh Annual Rewind preloads the same title font');
for (const route of ['/', '/privacy/', '/zh/privacy/', '/zh/changelog/', '/annual-rewind/', GUIDE_ROUTE]) {
  assert.equal(fontPreloads(documents.get(route)).length, 0, `${route} must not preload the zh title font`);
}
const stylesheet = attr(documents.get('/zh/').find((node) => node.tagName === 'link' && attr(node, 'rel') === 'stylesheet'), 'href');
assert(!mentionsRetiredV2(stylesheet), 'stylesheet must not use /v2/');
const css = readFileSync(distFile(stylesheet), 'utf8');
assert(css.includes('Noto Serif SC'), 'stylesheet declares Noto Serif SC');
assert(css.includes(fontHref), 'stylesheet and preload use the same font file');
assert(/font-weight:500/.test(css), 'zh titles request weight 500');
const zhHomeHtml = readFileSync(pathFor('/zh/'), 'utf8');
const enHomeHtml = readFileSync(pathFor('/'), 'utf8');
for (const badge of ['整理', '发现', '分享']) {
  assert(zhHomeHtml.includes(`<p class="section-kicker">${badge}</p>`), `zh home has the ${badge} badge`);
  assert(!enHomeHtml.includes(`<p class="section-kicker">${badge}</p>`), `english home does not show the zh ${badge} badge`);
}
for (const badge of ['Organize', 'Explore', 'Share']) {
  assert(enHomeHtml.includes(`<p class="section-kicker">${badge}</p>`), `english home has the ${badge} badge`);
}

const robots = readFileSync(distFile('robots.txt'), 'utf8');
assert.match(robots, /Disallow: \/v2\//);
assert.match(robots, /^Sitemap: https:\/\/www\.recapmoments\.app\/sitemap\.xml$/m);
assert.doesNotMatch(robots, /Sitemap:.*\/v2/);
assert(!mentionsApexHost(robots), 'robots.txt sitemap must use www');
assert(existsSync(distFile('google30243403f461dda3.html')), 'Search Console verification file');

const llmsFull = readFileSync(distFile('llms-full.txt'), 'utf8');
assert(llmsFull.includes('v1.0.2') && llmsFull.includes('简体中文') && !mentionsApexHost(llmsFull), 'llms-full.txt has bilingual release notes on www');
const llms = readFileSync(distFile('llms.txt'), 'utf8');
assert.match(llms, /^# Recap$/m);
assert.match(llms, /https:\/\/www\.recapmoments\.app\//);
assert.match(llms, /https:\/\/www\.recapmoments\.app\/annual-rewind\//);
assert.match(llms, /https:\/\/www\.recapmoments\.app\/apple-photos-year-in-review\//);
assert.match(llms, /https:\/\/www\.recapmoments\.app\/faq\//);
assert(llmsFull.includes('/annual-rewind/'), 'llms-full.txt links to the Annual Rewind page');
assert(llmsFull.includes('/apple-photos-year-in-review/'), 'llms-full.txt links to the Apple Photos year in review guide');
assert(llmsFull.includes('/faq/'), 'llms-full.txt links to the FAQ page');
assert.doesNotMatch(llms, /polaris-ai\.work|Chrome Web Store|aggregateRating/i);

for (const rewindRoute of ['/annual-rewind/', '/zh/annual-rewind/']) {
  const rewindHtml = readFileSync(pathFor(rewindRoute), 'utf8');
  const rewindGraph = jsonLd(rewindHtml)['@graph'];
  assert(rewindGraph.some((node) => node['@type'] === 'BreadcrumbList'), `${rewindRoute}: BreadcrumbList`);
  assert(rewindGraph.some((node) => node['@type'] === 'Article' && node.headline), `${rewindRoute}: Article`);
  assert(rewindGraph.some((node) => node['@type'] === 'HowTo' && node.step.length === 4), `${rewindRoute}: HowTo with 4 steps`);
  const rewindFaq = rewindGraph.find((node) => node['@type'] === 'FAQPage');
  assert(rewindFaq && rewindFaq.mainEntity.length === 6, `${rewindRoute}: FAQPage with 6 items`);
  for (const question of rewindFaq.mainEntity) {
    assert.ok(rewindHtml.includes(question.name), `${rewindRoute}: visible FAQ ${question.name}`);
    assert.doesNotMatch(question.acceptedAnswer.text, /<\/?[a-z]/i, `${rewindRoute}: FAQ JSON-LD answers stay plain text`);
    assert.ok(hasFaqAnswer(rewindHtml, question.acceptedAnswer.text), `${rewindRoute} answer: ${question.name}`);
  }
  const rewindCtas = documents.get(rewindRoute).filter((node) => attr(node, 'data-beta-cta') !== undefined);
  assert.equal(rewindCtas.length, 3, `${rewindRoute}: header + page download CTAs`);
  for (const cta of rewindCtas) {
    assert.equal(attr(cta, 'href'), expectedRewindStoreUrl, `${rewindRoute}: Annual Rewind CTA uses the live App Store event URL`);
  }
  const rewindDescription = attr(documents.get(rewindRoute).find((node) => attr(node, 'name') === 'description'), 'content');
  const rewindOgDescription = attr(documents.get(rewindRoute).find((node) => attr(node, 'property') === 'og:description'), 'content');
  const rewindTwitterDescription = attr(documents.get(rewindRoute).find((node) => attr(node, 'name') === 'twitter:description'), 'content');
  const rewindTitle = rewindHtml.match(/<title>([^<]*)<\/title>/)[1];
  const rewindImgs = documents.get(rewindRoute).filter((node) => node.tagName === 'img' && attr(node, 'src').startsWith('/_astro/'));
  assert(rewindImgs.length >= 4, `${rewindRoute}: editorial figures rendered via astro:assets`);
  for (const image of rewindImgs) {
    assert(attr(image, 'srcset') && attr(image, 'sizes'), `${rewindRoute}: responsive image`);
  }
  const rewindVideo = documents.get(rewindRoute).find((node) => node.tagName === 'video');
  assert(rewindVideo, `${rewindRoute}: hero walkthrough video`);
  assert(existsSync(distFile(attr(rewindVideo, 'src'))), `${rewindRoute}: missing video ${attr(rewindVideo, 'src')}`);
  assert(existsSync(distFile(attr(rewindVideo, 'poster'))), `${rewindRoute}: missing poster ${attr(rewindVideo, 'poster')}`);
  assert.match(rewindHtml, /<title>[^<]*Recap 2026/, `${rewindRoute}: title names Recap 2026`);
  assert.match(rewindHtml, /<h1 class="journal-title(?: journal-title-inline)?">[\s\S]*?Recap 2026/, `${rewindRoute}: h1 names Recap 2026`);
  assert.match(rewindHtml, /<p class="journal-dek">[\s\S]*?Recap 2026/, `${rewindRoute}: opening copy names Recap 2026`);
  const rewindArticle = rewindGraph.find((node) => node['@type'] === 'Article');
  assert.equal(rewindArticle.url, `${origin}${rewindRoute}`, `${rewindRoute}: Article url`);
  assert.match(rewindArticle.headline, /Recap 2026/, `${rewindRoute}: Article headline names Recap 2026`);
  assert.match(rewindArticle.keywords, /Recap 2026/, `${rewindRoute}: Article keywords include Recap 2026`);
  assert.equal(rewindArticle.dateModified, '2027-01-01', `${rewindRoute}: Article dateModified matches sitemap`);
  const rewindPage = rewindGraph.find((node) => node['@type'] === 'WebPage');
  assert.match(rewindPage.name, /Recap 2026/, `${rewindRoute}: WebPage name names Recap 2026`);
  const ogTitle = attr(documents.get(rewindRoute).find((node) => attr(node, 'property') === 'og:title'), 'content');
  assert.match(ogTitle, /Recap 2026/, `${rewindRoute}: og:title names Recap 2026`);
  assert.equal(rewindOgDescription, rewindDescription, `${rewindRoute}: og:description matches meta description`);
  assert.equal(rewindTwitterDescription, rewindDescription, `${rewindRoute}: twitter:description matches meta description`);
  assert.equal(rewindArticle.description, rewindDescription, `${rewindRoute}: Article description matches meta description`);
  assert.equal(rewindPage.description, rewindDescription, `${rewindRoute}: WebPage description matches meta description`);
  if (rewindRoute === '/annual-rewind/') {
    assert.equal(rewindTitle, EN_REWIND_TITLE, 'EN Annual Rewind title is unchanged');
    assert.equal(rewindDescription, EN_REWIND_DESCRIPTION, 'EN Annual Rewind meta description answers Apple Photos year-in-review');
    assert.equal(rewindFaq.mainEntity[0].name, 'Does Apple Photos do a year in review?');
    assert.match(rewindFaq.mainEntity[0].acceptedAnswer.text, /Not as a separate year-end recap/);
    assert.match(rewindFaq.mainEntity[0].acceptedAnswer.text, /Apple Photos/);
  }
  if (rewindRoute === '/zh/annual-rewind/') {
    assert.equal(rewindTitle, ZH_REWIND_TITLE, 'ZH Annual Rewind title is unchanged');
    assert.equal(rewindDescription, ZH_REWIND_DESCRIPTION, 'ZH Annual Rewind meta description answers 苹果相册 year-in-review');
    assert.equal(rewindFaq.mainEntity[0].name, '苹果相册有年度回顾吗？');
    assert.match(rewindFaq.mainEntity[0].acceptedAnswer.text, /系统「照片」没有单独的年度回顾/);
    assert.equal(rewindArticle.headline, '把这一年，做成你的 Recap 2026。', 'zh Article headline matches visible H1');
  }
}
assert.match(readFileSync(pathFor('/zh/annual-rewind/'), 'utf8'), /Recap 2026 年度回顾/, 'zh Annual Rewind keeps Recap 2026 beside 年度回顾');
assert.match(
  readFileSync(pathFor('/zh/annual-rewind/'), 'utf8'),
  /<h1 class="journal-title journal-title-inline">\s*把这一年，做成你的 Recap 2026。\s*<\/h1>/,
  'zh Annual Rewind H1 is one heading with a space before Recap 2026',
);
assert.match(
  readFileSync(pathFor('/zh/annual-rewind/'), 'utf8'),
  /<p class="journal-dek">[\s\S]*年底再翻相册[\s\S]*Recap 2026/,
  'zh Annual Rewind lead uses the literary opening',
);
assert.match(llms, /Recap 2026/);
assert.match(llmsFull, /Recap 2026/);
assert.match(llmsFull, /把这一年，做成你的 Recap 2026。/);
assert.match(llmsFull, /是全年的那一份。/);

const guideHtml = readFileSync(pathFor(GUIDE_ROUTE), 'utf8');
const guideNodes = documents.get(GUIDE_ROUTE);
const guideGraph = jsonLd(guideHtml)['@graph'];
const guideTitle = guideHtml.match(/<title>([^<]*)<\/title>/)[1];
const guideDescription = attr(guideNodes.find((node) => attr(node, 'name') === 'description'), 'content');
const guideCanonical = attr(guideNodes.find((node) => attr(node, 'rel') === 'canonical'), 'href');
assert.equal(guideTitle, EN_GUIDE_TITLE, 'Apple Photos guide title');
assert.equal(guideDescription, EN_GUIDE_DESCRIPTION, 'Apple Photos guide meta description');
assert.equal(guideCanonical, `${origin}${GUIDE_ROUTE}`, 'Apple Photos guide canonical');
assert.match(guideHtml, /<h1 class="journal-title journal-title-inline">[\s\S]*Does Apple Photos have a[\s\S]*2026 Year in Review\?/, 'Apple Photos guide H1');
assert.match(guideHtml, /No dedicated Wrapped/);
assert(guideGraph.some((node) => node['@type'] === 'Article' && node.headline === 'Does Apple Photos have a 2026 Year in Review?'), 'Apple Photos guide Article');
assert(guideGraph.some((node) => node['@type'] === 'HowTo' && node.step.length === 4), 'Apple Photos guide HowTo with 4 steps');
const guideFaq = guideGraph.find((node) => node['@type'] === 'FAQPage');
assert(guideFaq && guideFaq.mainEntity.length === 4, 'Apple Photos guide FAQPage with 4 items');
for (const question of guideFaq.mainEntity) {
  assert.ok(guideHtml.includes(question.name), `Apple Photos guide visible FAQ ${question.name}`);
  assert.doesNotMatch(question.acceptedAnswer.text, /<\/?[a-z]/i, 'Apple Photos guide FAQ JSON-LD answers stay plain text');
  assert.ok(hasFaqAnswer(guideHtml, question.acceptedAnswer.text), `Apple Photos guide answer: ${question.name}`);
}
assert(guideGraph.some((node) => node['@type'] === 'BreadcrumbList'), 'Apple Photos guide BreadcrumbList');
const guideArticle = guideGraph.find((node) => node['@type'] === 'Article');
assert.equal(guideArticle.url, `${origin}${GUIDE_ROUTE}`);
assert.equal(guideArticle.description, EN_GUIDE_DESCRIPTION);
assert.equal(guideArticle.dateModified, '2027-01-01');
assert.doesNotMatch(guideHtml, /\$1\.99|\/ month|monthly plan/i, 'Apple Photos guide does not mention a monthly plan');
const guideMain = guideHtml.match(/<main[\s\S]*?<\/main>/)[0];
assert.match(guideMain, /<a href="\/annual-rewind\/">/, 'Apple Photos guide links to Annual Rewind');
assert.match(guideMain, /<a href="\/faq\/">/, 'Apple Photos guide links to FAQ');
const guideCtas = guideNodes.filter((node) => attr(node, 'data-beta-cta') !== undefined);
assert.equal(guideCtas.length, 3, 'Apple Photos guide: header + page download CTAs');
for (const cta of guideCtas) {
  assert.equal(attr(cta, 'href'), expectedRewindStoreUrl, 'Apple Photos guide CTA uses the live App Store event URL');
}
const guideZhSwitch = guideNodes.find((node) => node.tagName === 'a' && attr(node, 'hreflang') === 'zh-CN' && attr(node, 'data-language-switch') === 'true');
assert.equal(attr(guideZhSwitch, 'href'), '/zh/', 'Apple Photos guide Chinese language switch goes to the Chinese homepage, not a 404');
assert.equal(attr(guideNodes.find((node) => attr(node, 'property') === 'og:description'), 'content'), guideDescription, 'Apple Photos guide og:description matches meta description');
assert.equal(attr(guideNodes.find((node) => attr(node, 'name') === 'twitter:description'), 'content'), guideDescription, 'Apple Photos guide twitter:description matches meta description');

const homeHtml = readFileSync(pathFor('/'), 'utf8');
const zhHome = readFileSync(pathFor('/zh/'), 'utf8');
const mainHtml = (html) => html.match(/<main[\s\S]*?<\/main>/)[0];
assert.match(mainHtml(homeHtml), /<a href="\/annual-rewind\/">Recap 2026<\/a>/, 'EN homepage in-content link to Annual Rewind');
assert.match(mainHtml(zhHome), /<a href="\/zh\/annual-rewind\/">Recap 2026<\/a> 是全年的那一份。/, 'ZH homepage Recap 2026 in-content link uses the revised after copy');
assert.match(homeHtml, /data-nosnippet/);
const homeGraph = jsonLd(homeHtml)['@graph'];
const faq = homeGraph.find((node) => node['@type'] === 'FAQPage');
assert.equal(faq.mainEntity.length, 6, 'homepage FAQPage size');
for (const question of faq.mainEntity) {
  assert.ok(homeHtml.includes(question.name), question.name);
  assert.doesNotMatch(question.acceptedAnswer.text, /<\/?[a-z]/i, 'FAQ JSON-LD answers stay plain text');
  assert.ok(hasFaqAnswer(homeHtml, question.acceptedAnswer.text), `answer: ${question.name}`);
}
const faqHtml = readFileSync(pathFor('/faq/'), 'utf8');
const zhFaqHtml = readFileSync(pathFor('/zh/faq/'), 'utf8');
const faqPageGraph = jsonLd(faqHtml)['@graph'].find((node) => node['@type'] === 'FAQPage');
assert.equal(faqPageGraph.mainEntity.length, 14, 'FAQ page FAQPage size');
for (const question of faqPageGraph.mainEntity) {
  assert.ok(faqHtml.includes(question.name), question.name);
  assert.doesNotMatch(question.acceptedAnswer.text, /<\/?[a-z]/i, 'FAQ JSON-LD answers stay plain text');
  assert.ok(hasFaqAnswer(faqHtml, question.acceptedAnswer.text), `answer: ${question.name}`);
}
for (const [route, expected] of [['/', 6], ['/zh/', 6], ['/faq/', 14], ['/zh/faq/', 14]]) {
  const homePath = route.includes('/zh') ? '/zh/' : '/';
  const rewindPath = route.includes('/zh') ? '/zh/annual-rewind/' : '/annual-rewind/';
  const answers = documents.get(route).filter((node) => node.tagName === 'div' && attr(node, 'class') === 'faq-answer');
  assert.equal(answers.length, expected, `${route}: FAQ answer count`);
  answers.forEach((answer, index) => {
    const links = all(answer).filter((node) => node.tagName === 'a');
    assert.ok(links.length >= 1, `${route} FAQ ${index}: descriptive internal link`);
    for (const link of links) {
      const href = attr(link, 'href');
      const url = new URL(href, `${origin}${route}`);
      if (url.pathname === rewindPath) continue;
      if (url.pathname === GUIDE_ROUTE) {
        assert.equal(route, '/faq/', `${route} FAQ ${index}: English-only guide is only linked from /faq/`);
        continue;
      }
      assert.equal(url.pathname, homePath, `${route} FAQ ${index}: link ${href} must point at the matching homepage or annual-rewind page`);
      assert.ok(faqHomeHashes.has(decodeURIComponent(url.hash.slice(1))), `${route} FAQ ${index}: unexpected hash ${href}`);
    }
  });
}
assert.match(faqHtml, /Apple Photos has no separate year-end recap, but it does make Memories automatically/, 'EN FAQ annual-photo-recap opens with the Apple Photos answer');
assert.match(faqHtml, /<a href="\/apple-photos-year-in-review\/">Apple Photos year in review guide<\/a>/, 'EN FAQ links to the Apple Photos year in review guide');
assert.doesNotMatch(zhFaqHtml, /apple-photos-year-in-review/, 'zh FAQ does not link the English-only guide');
assert.match(zhFaqHtml, /系统「照片」没有单独的年度回顾，只有自动生成的「回忆」/, 'zh FAQ annual-photo-recap opens with the Apple Photos answer');
assert.match(zhFaqHtml, /不一定是你想留下的那几张/, 'zh FAQ annual-photo-recap uses the literary answer');
assert.match(zhFaqHtml, /不少在线年度总结要你注册账号/, 'zh FAQ year-in-review-privacy uses the literary answer');
const zhFaqPage = jsonLd(zhFaqHtml)['@graph'].find((node) => node['@type'] === 'FAQPage');
assert.equal(zhFaqPage.inLanguage, 'zh-CN');
assert.equal(zhFaqPage.mainEntity.length, 14, 'zh FAQ page FAQPage size');
assert.equal(documents.get('/faq/').filter((node) => node.tagName === 'details' && !['menu', 'language-control'].includes(attr(node, 'class'))).length, 14, '/faq/: native, script-free FAQ');
assert.equal(documents.get('/zh/faq/').filter((node) => node.tagName === 'details' && !['menu', 'language-control'].includes(attr(node, 'class'))).length, 14, '/zh/faq/: native, script-free FAQ');
assert(homeHtml.includes('See all FAQs'), 'homepage FAQ see-all link');
assert(zhHome.includes('查看全部常见问题'), 'zh homepage FAQ see-all link');
assert.equal(faq.mainEntity[0].name, 'How do I organize tens of thousands of photos on my iPhone?');
const homeFaqNames = faq.mainEntity.map((question) => question.name);
const faqPageNames = faqPageGraph.mainEntity.map((question) => question.name);
assert.equal(faqPageNames.length, 14);
for (const name of homeFaqNames) assert.ok(faqPageNames.includes(name), `homepage FAQ also on /faq/: ${name}`);
assert.ok(!homeHtml.includes('My iPhone or iCloud storage is still full after deleting photos'), 'homepage hides non-priority FAQs');
assert.ok(faqHtml.includes('My iPhone or iCloud storage is still full after deleting photos'), 'FAQ page includes the full set');
assert.ok(faqHtml.includes('does not upload or duplicate your photos or videos to iCloud or any server'), 'EN FAQ storage answer covers photos/videos, not a blanket no-sync claim');
assert.ok(faqHtml.includes('Unfinished Weekly and Annual Rewind drafts can sync lightweight selection records through your own iCloud Drive'), 'EN FAQ notes iCloud Drive Rewind draft sync');
assert.ok(zhFaqHtml.includes('不会把照片或视频上传或再存一份到 iCloud 或任何服务器'), 'zh FAQ storage answer covers photos/videos, not a blanket no-sync claim');
assert.ok(zhFaqHtml.includes('未完成的每周回顾和年度回顾草稿可以通过你自己的 iCloud 云盘同步轻量的选片记录'), 'zh FAQ notes iCloud Drive Rewind draft sync');
assert.doesNotMatch(homeHtml, /nothing leaves your device|everything stays on your phone/);
assert.ok(homeHtml.includes('your photos and videos are never uploaded to any Recap server'), 'EN homepage privacy lead names photos and videos');
assert.doesNotMatch(zhHome, /整理照片不需要把任何东西传出去|一切都在手机本地完成/);
assert.ok(zhHome.includes('照片和视频不会上传到任何 Recap 服务器'), 'zh homepage privacy lead names photos and videos');
const privacyHtml = readFileSync(pathFor('/privacy/'), 'utf8');
const zhPrivacyHtml = readFileSync(pathFor('/zh/privacy/'), 'utf8');
assert.match(privacyHtml, /<time datetime="2026-12-30">December 30, 2026<\/time>/);
assert.match(zhPrivacyHtml, /<time datetime="2026-12-30">2026 年 12 月 30 日<\/time>/);
assert.doesNotMatch(privacyHtml, /does not currently provide its own cross-device cloud sync/);
assert.doesNotMatch(zhPrivacyHtml, /当前 Recap 不提供自建的跨设备云同步/);
assert.ok(privacyHtml.includes('Documents/Rewind Drafts/'), 'EN privacy names the iCloud Drive Rewind Drafts path');
assert.ok(privacyHtml.includes('PHCloudIdentifier') && privacyHtml.includes('isRemoved'), 'EN privacy names draft fields');
assert.ok(privacyHtml.includes('We cannot access them') || privacyHtml.includes('we cannot access'), 'EN privacy states drafts are inaccessible to Recap');
assert.ok(zhPrivacyHtml.includes('Documents/Rewind Drafts/'), 'zh privacy names the iCloud Drive Rewind Drafts path');
assert.ok(zhPrivacyHtml.includes('PHCloudIdentifier') && zhPrivacyHtml.includes('isRemoved'), 'zh privacy names draft fields');
assert.ok(llms.includes('iCloud Drive Rewind draft sync'), 'llms.txt documents iCloud Drive Rewind draft sync');
const app = homeGraph.find((node) => [].concat(node['@type']).includes('SoftwareApplication'));
assert.equal(app.isAccessibleForFree, true);
assert.ok(app.offers.some((offer) => offer.price === '0'));
assert.equal(app.operatingSystem, 'iOS 18.6 or later');
assert.ok(app.description.length >= 100, 'EN homepage description should be substantive for SEO/GEO');
assert.ok(app.featureList.length >= 10, 'SoftwareApplication featureList covers both Free and Pro/Absolute');
assert.equal(app.releaseNotes, `${origin}/changelog/`);
assert.equal(app.softwareHelp, `${origin}/faq/`);
const howTo = homeGraph.find((node) => node['@type'] === 'HowTo');
assert.ok(howTo, 'homepage HowTo');
for (const step of howTo.step) assert.ok(homeHtml.includes(step.text), step.text);
const zhFaq = jsonLd(zhHome)['@graph'].find((node) => node['@type'] === 'FAQPage');
assert.equal(zhFaq.inLanguage, 'zh-CN');
assert.match(zhFaq.mainEntity[0].name, /[\u4e00-\u9fff]/);

const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
assert.equal(vercel.trailingSlash, true, 'vercel.json must enforce trailingSlash to match Astro canonical URLs');
assert.equal(vercel.rewrites, undefined, '/v2/ must not be rewritten as duplicate content');
const vercelHeaders = vercel.headers ?? [];
const globalVercelHeaders = vercelHeaders.find((rule) => rule.source === '/(.*)')?.headers ?? [];
assert(globalVercelHeaders.some((h) => h.key === 'X-Content-Type-Options' && h.value === 'nosniff'), 'vercel.json global X-Content-Type-Options');
assert(globalVercelHeaders.some((h) => h.key === 'Referrer-Policy' && h.value === 'strict-origin-when-cross-origin'), 'vercel.json global Referrer-Policy');
assert(vercelHeaders.some((rule) => rule.source === '/sitemap.xml' && rule.headers?.some((h) => h.key === 'Content-Type' && h.value === 'application/xml; charset=utf-8')), 'vercel.json sitemap Content-Type');
const redirects = vercel.redirects ?? [];
assert(redirects.some((rule) => rule.source === '/v2' && rule.destination === '/' && rule.permanent === true), 'permanent /v2 -> /');
assert(redirects.some((rule) => rule.source === '/v2/' && rule.destination === '/' && rule.permanent === true), 'permanent /v2/ -> /');
assert(redirects.some((rule) => rule.source === '/v2/:path(.*)' && rule.destination === '/:path' && rule.permanent === true), 'permanent /v2/:path(.*) -> /:path');
assert(!redirects.some((rule) => String(rule.destination).includes('/v2')), 'v2 redirects must not loop back to /v2/');

const hostedRedirects = readFileSync(distFile('_redirects'), 'utf8');
assert.match(hostedRedirects, /^\/v2 \/ 301$/m);
assert.match(hostedRedirects, /^\/v2\/ \/ 301$/m);
assert.match(hostedRedirects, /^\/v2\/\* \/:splat 301$/m);
assert.match(hostedRedirects, /^\/sitemap-index\.xml \/sitemap\.xml 301$/m);
assert.match(hostedRedirects, /^\/sitemap-0\.xml \/sitemap\.xml 301$/m);
assert.match(hostedRedirects, /^https:\/\/recapmoments\.app\/\* https:\/\/www\.recapmoments\.app\/:splat 301$/m);
assert.doesNotMatch(hostedRedirects, /https:\/\/www\.recapmoments\.app\/\* https:\/\/recapmoments\.app/);
assert(redirects.some((rule) => rule.source === '/sitemap-index.xml' && rule.destination === '/sitemap.xml' && rule.permanent === true), 'permanent /sitemap-index.xml -> /sitemap.xml');
assert(redirects.some((rule) => rule.source === '/sitemap-0.xml' && rule.destination === '/sitemap.xml' && rule.permanent === true), 'permanent /sitemap-0.xml -> /sitemap.xml');

console.log(`Verified ${routes.length} static routes, ${checkedLinks} local links, consistent beta CTAs, SEO, responsive assets, script-free FAQ markup, the zh title font, and retired /v2/ redirects.`);
