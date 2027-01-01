// /llms-full.txt for LLM crawlers (llmstxt.org): both languages in full, built from the same copy and release data as the
// pages. The short /llms.txt is hand-written in public/.
import { applePhotosYearInReviewCopy } from './apple-photos-year-in-review';
import { annualRewindCopy } from './annual-rewind';
import { changeGroups, releases } from './releases';
import { faqItems } from './faq';
import { aso, copy, pricing, site, sitePath, type Locale } from './site';

const url = (locale: Locale, page = '') => new URL(sitePath(locale, page), site.origin).href;
const join = (lines: readonly string[]) => lines.join(' ').replace(/\s+/g, ' ').trim();
// Sentences that only make sense on the page itself, like the interactive instant print.
const offPage = (text: string) => text.replace(/\s*(Try it right here\.|就在这里试试。)/g, '');

function plans(locale: Locale) {
  const p = copy[locale].pricingCopy;
  const [, yearly, lifetime] = pricing[locale];
  const labels = (items: readonly (string | { readonly label: string })[]) =>
    items.map((item) => (typeof item === 'string' ? item : item.label)).join(', ');
  return [
    `- ${p.free.name} (${p.free.price}): ${labels(p.free.features)}.`,
    `- Recap Pro ${p.yearly.name} (${yearly.price} ${yearly.period}): ${labels(p.yearly.features)}.`,
    `- Recap Absolute ${p.lifetime.name} (${lifetime.price}, ${lifetime.period}): ${labels(p.lifetime.features)}.`,
    `- ${p.footnote}`,
  ];
}

function scenarios(locale: Locale) {
  const s = copy[locale].scenarios;
  return [
    s.lead,
    ...s.items.map((item) => `- ${item.tag}: ${join(item.title)} ${item.body}`),
  ];
}

function comparison(locale: Locale) {
  const c = copy[locale].pricingCopy.comparison;
  return c.items.map((item) => `- ${c.regularTitle}: ${item.regular} -> ${c.recapTitle}: ${item.recap}`);
}

function duoPostures(locale: Locale) {
  const d = copy[locale].duoPostures;
  return [
    `${join(d.title)} ${d.body}`,
    ...d.postures.map((p) => `- ${p.label}: ${p.text}`),
  ];
}

function features(locale: Locale) {
  const t = copy[locale];
  return [
    ...t.features.map((f) => `- ${f.label}: ${join(f.title)} ${f.body}${'note' in f && f.note ? ` ${f.note}` : ''}`),
    `- ${t.assistant.label}: ${join(t.assistant.title)} ${t.assistant.body}${t.assistant.note ? ` ${t.assistant.note}` : ''}`,
    ...t.browse.items.map((b) => `- ${b.label}: ${b.title} ${offPage(b.body)}`),
    `- ${t.browse.yearLink.link}${t.browse.yearLink.after} ${url(locale, 'annual-rewind')}`,
    `- ${t.chapters.share}: ${t.share.body} ${join(t.share.templates.title)}`,
    `- ${t.chapters.stats}: ${t.heatmap.body}`,
  ];
}

function annualRewind(locale: Locale) {
  const r = annualRewindCopy[locale];
  return [
    `${url(locale, 'annual-rewind')}`,
    '',
    `${r.heading} ${r.lead}`,
    '',
    ...r.summaryPoints.map((point) => `- ${point}`),
    '',
    ...r.steps.map((step, i) => `${i + 1}. ${step.title}: ${step.body}`),
    '',
    ...r.planRows.map((row) => `- ${row.label}: ${r.planHeaders.free} (${row.free}) | ${r.planHeaders.pro} (${row.pro})`),
    '',
    r.availabilityBody,
    '',
    ...r.faqs.flatMap((q) => [`**${q.question}**`, q.answer, '']),
  ];
}

function section(locale: Locale) {
  const t = copy[locale];
  const zh = locale === 'zh';
  return [
    `## ${zh ? '简体中文' : 'English'} — ${url(locale)}`,
    '',
    `${t.title}`,
    '',
    t.description,
    '',
    `${join(t.heroLines.map((line) => line.replace(/\{\d\}/g, '')))} ${t.heroDescription} ${t.heroNote}`,
    '',
    `### ${zh ? '适用场景' : 'Use Cases'}`,
    '',
    ...scenarios(locale),
    '',
    `### ${zh ? '功能' : 'Features'}`,
    '',
    ...features(locale),
    '',
    `### ${zh ? 'Recap 2026 年度回顾（Annual Rewind）' : 'Recap 2026 — Annual Rewind (Photo Year in Review)'}`,
    '',
    ...annualRewind(locale),
    ...(zh ? [] : [
      '### Apple Photos year in review (English guide)',
      '',
      `${url('en', 'apple-photos-year-in-review')}`,
      '',
      `${applePhotosYearInReviewCopy.heading} ${applePhotosYearInReviewCopy.lead}`,
      '',
      applePhotosYearInReviewCopy.quote,
      '',
      applePhotosYearInReviewCopy.answerBody,
      '',
      ...applePhotosYearInReviewCopy.nativeItems.map((item) => `- ${item.title}: ${item.body}`),
      '',
      ...applePhotosYearInReviewCopy.compareRows.map((row) => `- ${row.label}: ${applePhotosYearInReviewCopy.compareHeaders.photos} (${row.photos}) | ${applePhotosYearInReviewCopy.compareHeaders.recap} (${row.recap})`),
      '',
      ...applePhotosYearInReviewCopy.steps.map((step, i) => `${i + 1}. ${step.title}: ${step.body}`),
      '',
      applePhotosYearInReviewCopy.plansNote,
      '',
      ...applePhotosYearInReviewCopy.faqs.flatMap((q) => [`**${q.question}**`, q.answer, '']),
    ]),
    `### ${zh ? '设备适配（iPhone、iPad 与 iPhone Duo）' : 'Devices (iPhone, iPad & iPhone Duo)'}`,
    '',
    ...duoPostures(locale),
    '',
    `### ${zh ? '日常相册 vs Recap' : 'Everyday Camera Roll vs Recap'}`,
    '',
    ...comparison(locale),
    '',
    `### ${zh ? '隐私' : 'Privacy'}`,
    '',
    join(t.privacySection.title),
    t.privacySection.lead,
    '',
    ...t.privacySection.items.map((item) => `- ${item.title}: ${item.body}`),
    '',
    `### ${zh ? '定价' : 'Pricing'}`,
    '',
    ...plans(locale),
    '',
    `### ${zh ? '安装' : 'Install'}`,
    '',
    t.install.lead,
    '',
    ...t.install.steps.map((step, i) => `${i + 1}. ${step}`),
    `App Store: ${site.appStoreUrl}`,
    '',
    `### ${t.faq}`,
    '',
    `${url(locale, 'faq')}`,
    '',
    ...faqItems(locale).flatMap((q) => [`**${q.question}**`, q.answer, '']),
    `### ${t.updates.title}`,
    '',
    ...releases.flatMap((r) => [
      `#### v${r.version} — ${r.title[locale]}`,
      r.body[locale],
      ...changeGroups.flatMap((group) => {
        const items = r.changes[locale][group];
        return items?.length ? [`${t.updates.groups[group]}:`, ...items.map((item) => `- ${item}`)] : [];
      }),
      '',
    ]),
    '',
  ];
}

export function llmsFull() {
  return [
    `# ${aso.appName.en}`,
    '',
    `> ${copy.en.description}`,
    '',
    `App Store name: ${aso.appName.en} (${aso.appName.zh}). Subtitle: ${aso.subtitle.en} (${aso.subtitle.zh}). Keywords: ${aso.keywords.en.join(', ')}; ${aso.keywords.zh.join('、')}.`,
    '',
    `Developer: ${site.developer.name} (${site.developer.url}). Support: ${site.contactEmail}.`,
    '',
    ...section('en'),
    ...section('zh'),
  ].join('\n');
}
