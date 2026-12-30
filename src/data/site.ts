export type Locale = 'en' | 'zh';

export const site = {
  origin: 'https://www.recapmoments.app',
  appStoreUrl: (import.meta.env.PUBLIC_APP_STORE_URL ?? 'https://apps.apple.com/app/id6806902034').trim(),
  operator: 'Recap Team',
  // The developer credit in the footer, as on polaris-ai.work.
  developer: { name: 'Jeffery Ho', url: 'https://x.com/JefferyHo_' },
  discordUrl: 'https://discord.gg/qfrsH3gjD6',
  contactEmail: (import.meta.env.PUBLIC_CONTACT_EMAIL ?? 'support@recapmoments.app').trim(),
  legalApproved: (import.meta.env.LEGAL_CONTENT_APPROVED ?? 'true') === 'true',
};

if (site.appStoreUrl && !/^https:\/\/apps\.apple\.com\/.+$/.test(site.appStoreUrl)) {
  throw new Error('PUBLIC_APP_STORE_URL must be a public https://apps.apple.com/ App Store link.');
}
if (site.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.contactEmail)) {
  throw new Error('PUBLIC_CONTACT_EMAIL must be a public email address.');
}

/** Recap 2026 in-app event. Ends 2027-01-16 23:30 UTC+8 (2027-01-16 15:30 UTC). */
export const APP_STORE_EVENT_ID = '6846076375';
export const APP_STORE_EVENT_ENDS_AT_MS = Date.parse('2027-01-16T15:30:00.000Z');

/** App Store URL for Annual Rewind download CTAs while the Recap 2026 event is live. */
export function annualRewindAppStoreUrl(now = Date.now()) {
  if (!site.appStoreUrl) return '';
  if (now >= APP_STORE_EVENT_ENDS_AT_MS) return site.appStoreUrl;
  const url = new URL(site.appStoreUrl);
  url.searchParams.set('eventid', APP_STORE_EVENT_ID);
  return url.toString();
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** True when the site is built under a sub-path, which must stay out of search results. */
export const isPreviewBuild = base !== '';

/** A root-relative path to a file in public/, prefixed with the build's base path. */
export function withBase(path: string) {
  return `${base}${path}`;
}

/** The page's path on the production site, for canonical and hreflang URLs. */
export function sitePath(locale: Locale, page = '') {
  return `${locale === 'zh' ? '/zh/' : '/'}${page ? `${page}/` : ''}`;
}

/** The page's path in this build, for links. */
export function localPath(locale: Locale, page = '') {
  return withBase(sitePath(locale, page));
}

/** ASO, final: the App Store name and subtitle in each language, then keywords grouped as Organize / Explore / Frame
 * (English and Chinese in the same order). Page titles, meta keywords, structured data, llms files and the share images
 * (scripts/og-images.mjs) follow this. Background and the keyword map: docs/aso.md. */
export const aso = {
  appName: { en: 'Recap: Weekly Photo Organizer', zh: 'Recap：相册整理、照片清理与每周回顾' },
  subtitle: { en: 'Memories, Cleaner & Frames', zh: '每周照片、相似清理与拍立得相框' },
  keywords: {
    en: [
      // Organize
      'photo organizer', 'weekly photo organizer', 'photo cleaner',
      // Explore
      'photo memories', 'photo shuffle',
      // Frame
      'photo frame',
    ],
    zh: ['相册整理', '照片清理', '每周照片回顾', '回忆相册', '随机看照片', '拍立得相框'],
  },
} as const;

/** Absolute prices: CNY for the Chinese page, as configured in `Recap.storekit` (China mainland App Store), and USD for
 * the English page, at the matching App Store price tiers ($1.99 / $9.99 / $19.99 for ¥12 / ¥68 / ¥128). */
export const pricing = {
  en: [
    { label: 'Monthly', price: '$1.99', period: '/ month' },
    { label: 'Yearly', price: '$9.99', period: '/ year' },
    { label: 'Lifetime', price: '$19.99', period: 'one-time' },
  ],
  zh: [
    { label: '月度', price: '¥12', period: '/ 月' },
    { label: '年度', price: '¥68', period: '/ 年' },
    { label: '终身', price: '¥128', period: '一次买断' },
  ],
} as const;

export const copy = {
  en: {
    lang: 'en', otherLanguage: '简体中文', otherLanguageShort: '中', languageLabel: 'Switch to Simplified Chinese', languageMenuLabel: 'Language', themeLabel: 'Theme', themeDark: 'Dark theme', themeLight: 'Light theme',
    title: 'Recap: Weekly Photo Organizer — Memories, Cleaner & Frames',
    description: 'Private iPhone & iPad photo organizer: automatic weekly recaps, city & theme memories, similar photo cleanup, Photo Drift, and Polaroid frames—on-device.',
    ogImageAlt: 'Recap: Weekly Photo Organizer — Memories, Cleaner & Frames, beside the Recap app icon',
    creditsDescription: 'Apart from the island photos at the top of the home page, in the iPhone Duo screen and in Drift, every travel, theme, and demo photograph on this site is sourced from Unsplash.',
    skip: 'Skip to content',
    nav: { features: 'Features', pricing: 'Pricing', faq: 'FAQ', updates: 'Updates', menu: 'Main navigation' },
    join: 'Download on App Store', pending: 'Coming soon to the App Store',
    heroLines: ['Your {0} memories,', 'week to {1} week.'],
    heroBadge: 'Recap now runs on iPhone Duo',
    heroDescription: 'The photo organizer that sorts on its own: organize every week, explore your photo memories, share the best of them.',
    heroNote: 'For iPhone and iPad. Your photos stay on your device.',
    scenarios: {
      title: ['Cherish every moment.', ''],
      lead: 'A flight home, a family afternoon, a Sunday night, or a quiet morning—Recap brings your photos back into daily life.',
      items: [
        {
          id: 'flight',
          tag: 'Flight recap',
          title: ['Revisit the trip,', 'above the clouds.'],
          body: 'No signal on the flight home—just your photos, already sorted by week and city, ready to flip through before you land.',
          alt: 'By an airplane window, a traveler holds an unfolded iPhone Duo showing a Kyoto photo and its map in Recap.',
        },
        {
          id: 'family',
          tag: 'Family album',
          title: ['Family, kids, and pets,', 'always a tap away.'],
          body: 'A baby’s milestones, pets at home, and Sunday afternoons together—kept by week and by theme, ready to curl up and flip through anytime.',
          alt: 'A family looks at the Pet Friends memory in Recap, with photos of a newborn and children spending time with cats and dogs.',
        },
        {
          id: 'weekly',
          tag: 'Weekly review',
          title: ['On Sunday night,', 'take two quiet minutes.'],
          body: 'Before the new week starts, flip through what you captured, clear the near-duplicates, and see where you were this week last year.',
          alt: 'A folded iPhone Duo shows the Recap home screen on a wooden desk beside a glass of iced coffee.',
        },
        {
          id: 'privacy',
          tag: 'Private journal',
          title: ['Worth keeping,', 'without posting.'],
          body: 'Some days aren’t meant for a feed or someone else’s cloud. No account, and your photos and videos are never uploaded to any Recap server—they stay on your phone, just for you.',
          alt: 'An iPhone showing the Recap home screen rests on sunlit linen by the bedroom window.',
        },
      ],
    },
    chapters: { sort: 'Organize', browse: 'Explore', share: 'Share', stats: 'Stats' },
    featuresIntro: {
      title: ['Thousands of photos, and never the one you want.', 'Recap organizes them for you.'],
      body: 'An auto photo organizer: by week, by place and by theme, with the near-duplicates cleared out. No albums to build.',
      label: 'How Recap organizes your photos',
      choose: 'Choose a way to organize',
    },
    features: [
      {
        id: 'week', label: 'Weekly recap', icon: 'calendar',
        title: ['Your memories, week to week.', 'Recap organizes them automatically.'],
        body: 'A weekly photo organizer: every week gets a card of its own, newest first. Tap the title to revisit the same week in any past year.',
        states: ['This Week · 18 photos', 'Week 44 · 12 photos', 'Week 43 · 12 photos'],
      },
      {
        id: 'places', label: 'By place', icon: 'pin',
        title: ['Trip photos end up all over the library.', 'Recap gathers them by city.'],
        body: 'Trips, weekends and days passing through: Recap finds the places in your photos and keeps one recap for each city.',
        states: ['Kyoto · 42 photos', 'Okinawa · 36 photos', 'Tokyo · 28 photos', 'Nagoya · 19 photos'],
      },
      {
        id: 'memories', label: 'Personal Memories', icon: 'sparkle',
        title: ['Subscribe by theme.', 'Your memories, gathered automatically.'],
        body: 'Subscribe to themes like pets, sunsets or the sea. Recap gathers new matches and turns past weeks into memory cards too. Recognition runs on your device.',
        states: ['Pet friends · This week · 9 photos', 'Sunset moments · Week 32, 2024 · 7 photos', 'Flowers · Week 15, 2023 · 9 photos', 'Mountains · This week · 11 photos'],
      },
      {
        id: 'cleanup', label: 'Cleanup Assistant', icon: 'layers',
        title: ['Keep the best shot.', 'Bursts and near-duplicates, cleared in one go.'],
        body: 'Similar shots are grouped together with the best one picked out. Keep the best shot and clear the rest in one go.',
        states: ['6 similar photos', '4 similar photos'],
      },
    ],
    assistant: {
      label: 'Recap Assistant',
      title: ['Can’t remember which week it was?', 'Just ask Recap Assistant.'],
      body: 'Describe it in a few words, like “the beach last autumn” or “my favorite flowers”, and the assistant finds them in your photos. You can ask Siri too. It all runs on your device.',
      note: 'Needs an iPhone or iPad that supports Apple Intelligence, on iOS 26 or later, with Apple Intelligence turned on. Not available yet on devices sold in mainland China.',
      chat: {
        title: 'Recap Assistant', beta: 'Beta', placeholder: 'Ask about your photos', start: 'Start a Conversation', hint: 'Search your photos. General chat isn’t supported yet.',
        turns: [
          { ask: 'The beach last autumn', answer: 'Found 9 photos by the sea from last autumn.' },
          { ask: 'My favorite flowers', answer: 'Here are 7 favorites with flowers in them.' },
          { ask: 'Sunsets in the mountains', answer: 'Found 6 sunset photos taken in the mountains.' },
        ],
      },
    },
    browse: {
      title: ['Looking back should be fun.', 'Three new ways to explore.'],
      body: 'Let past memories resurface with Photo Drift, commemorate special events with custom prints, or replay a past week in seconds with Rewind.',
      yearLink: {
        before: '',
        link: 'Recap 2026',
        after: ' is the yearly version: pick 4 to 24 photos for a slideshow, archive grid, and flash video, from December 1 through January 31.',
      },
      driftBar: { title: 'Photo Drift', range: 'This Week · 128 photos' },
      items: [
        { id: 'random', label: 'Photo Drift', title: 'Let past memories resurface.', body: 'No scrolling required—open Photo Drift and turn your iPhone sideways. A distinctive floating style brings forgotten moments back into view.' },
        { id: 'print', label: 'Custom Prints', title: 'Commemorate special events.', body: 'For an anniversary, a coastal trip, or an ordinary sunset: multiple paper styles, any tint, a line of text, and the time and place on the back.' },
        { id: 'rewind', label: 'Rewind', title: 'Replay a past week as a flash video.', body: 'Turn any past week of photos into a fast-cut video, ending in an archive grid—ready to save or share with someone who was there.' },
      ],
      print: {
        colors: 'Paper color', variantsLabel: 'Paper style', flip: 'Flip',
        variants: [
          { id: 'even', label: 'Even Border' },
          { id: 'mini', label: 'instax Mini' },
          { id: 'square', label: 'instax Square' },
          { id: 'wide', label: 'instax Wide' },
        ],
        colorNames: ['White', 'Cream', 'Sage', 'Sky', 'Blush', 'Ink'],
        text: 'The sea at Kouri Island', captions: ['The sea at Kouri Island', 'The last of summer', 'Watching the sea with you'], time: '4:20 PM', place: 'Kouri Island, Okinawa', signature: 'Recap',
        alt: 'An instant print of a beach and the Kouri Bridge in Okinawa',
      },
      rewind: {
        tag: 'REWIND', week: 'Week 48',
        moments: ['Mon · 07:07', 'Mon · 18:40', 'Tue · 09:15', 'Wed · 13:02', 'Thu · 16:48', 'Fri · 08:30', 'Sat · 11:26', 'Sat · 21:21'],
      },
    },
    share: {
      title: ['When a moment is worth sharing,', 'make it feel personal.'],
      body: 'Keep the rest private, and send the ones you love straight to Instagram, Threads, or X—as a Live Photo or a custom print.',
      apps: { title: ['Share straight to Instagram, Threads and X.', ''], note: 'Direct' },
      live: { title: ['Share a Live Photo that’s yours alone.', ''], caption: 'Kamo River, Kyoto', stories: 'Stories', story: 'Your story', now: 'now', message: 'Send message' },
      templates: {
        title: ['Custom prints, watermarks your way.', ''],
        cover: { week: 'Week 45', place: 'Kamakura', time: 'Sat · 5:20 PM' },
        items: [{ kind: 'Even Border', place: 'Kyoto', date: 'Sun · 5:20 PM' }, { kind: 'instax Mini', place: 'Nagoya', date: 'Sat · 4:05 PM' }],
      },
    },
    heatmap: {
      title: ['A year of your days,', 'seen and searchable.'],
      body: 'Every day you took photos lights up a square—and when you want one specific moment, just ask Recap Assistant.',
      label: 'Days with photos over the past year',
      stats: { photos: 'photos', days: 'days with photos', streak: 'day longest streak' },
      less: 'Less', more: 'More',
      weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      tip: '{date} · {count} photos', tipNone: '{date} · No photos',
    },
    heroStage: {
      label: 'Photos from the past few weeks around Recap',
      hand: 'Recap’s Gallery on an unfolded iPhone Duo held in both hands: weeks in the sidebar, the week’s photos beside them.',
      also: 'Also available on iPhone and iPad',
    },
    devices: { label: 'Recap on iPhone Duo and iPhone' },
    duoPostures: {
      kicker: 'For iPhone Duo',
      title: ['Folded or open,', 'it fits how you hold it.'],
      body: 'Glance at this week on the outer screen, or prop it up for Rewind. Unfold for full details and maps, or turn it sideways to fill the screen with Drift.',
      postures: [
        { label: 'Closed', text: 'Home on the outer screen', alt: 'iPhone Duo closed, showing Recap’s Home with this week’s stack of prints on the outer screen.' },
        { label: 'Tent', text: 'Rewind on the outer screen', alt: 'iPhone Duo standing like a tent, playing this week’s Rewind on the outer screen: a sunset over the sea, Monday 6:47 PM.' },
        { label: 'Open', text: 'Photo details and map', alt: 'iPhone Duo open upright, showing a photo of Tokyo Tower with its place, a map and photo info.' },
        { label: 'Landscape', text: 'Full-screen Drift', alt: 'iPhone Duo open sideways, with Drift floating photos of the sea and clouds across the inner screen.' },
      ],
    },
    iphoneHome: {
      kicker: 'For iPhone',
      title: ['In your pocket,', 'every week at a glance.'],
      body: 'Home stacks this week’s photos like prints, with past years and your memories right below. Open with one hand and start flipping.',
      alt: 'Recap’s Home on iPhone with this week’s stack of photo prints, a shortcut to the same week last year, and Memories below.',
    },
    badge: { join: 'Download on the', joinMain: 'App Store', soon: 'Available on the', soonMain: 'App Store' },
    privacySection: {
      title: ['Your photos stay on your phone.', 'No account. No cloud album.'],
      lead: 'Recap works with the library you already have, and your photos and videos are never uploaded to any Recap server.',
      items: [
        { title: 'Organized on device', body: 'Organizing, search and the assistant run on your device. Your photos and videos are never uploaded to any Recap server.' },
        { title: 'Nothing to sign up for', body: 'Open the app and start with the photos you already have.' },
        { title: 'Only what you allow', body: 'Share your whole library or just a few photos. Recap sees nothing else.' },
        { title: 'Apple’s services, nothing more', body: 'iCloud photo downloads, maps, place names, and Rewind draft sync through your iCloud Drive (when enabled for Recap) come from Apple and may use the network.' },
      ],
      link: 'Read the Privacy Policy',
    },
    pricingCopy: {
      title: ['Richer memories,', 'lighter library.'],
      recommended: 'Best choice',
      free: {
        name: 'Free', description: 'Everything you need to look back.', price: '$0', priceNote: 'No account, no payment details',
        features: [
          'A gentle weekly recap',
          'Past-year weeks & Place Memories',
          'Cleanup (up to 45 photos/day)',
          'Themed Memories (3 cards/month)',
          'Photo Drift (Floating style)',
          'Flash videos & core prints',
        ],
        cta: 'Download Recap',
      },
      yearly: {
        name: 'Yearly', description: 'Clear without limits, keep every memory close, export watermark-free films and custom prints.', priceNote: 'Billed yearly, cancel anytime',
        features: [
          'Everything in Free',
          { label: 'Clear without limits', pro: true },
          { label: 'Unlimited themed memories', pro: true },
          { label: 'Live Photo export & custom prints', pro: true },
          { label: 'Watermark-free weekly & yearly films', pro: true },
          { label: 'More Drift styles (Prints & Tiles)', pro: true },
        ],
        cta: 'Start Recap Pro',
      },
      lifetime: {
        name: 'Lifetime', description: 'Clear without limits, keep every memory close, export watermark-free films and custom prints.', priceNote: 'One-time purchase, kept for life',
        features: [
          'Everything in Free',
          { label: 'Clear without limits', pro: true },
          { label: 'Unlimited themed memories', pro: true },
          { label: 'Live Photo export & custom prints', pro: true },
          { label: 'Watermark-free weekly & yearly films', pro: true },
          { label: 'More Drift styles (Prints & Tiles)', pro: true },
        ],
        cta: 'Unlock Recap Absolute',
      },
      comparison: {
        regularTitle: 'Everyday camera roll',
        recapTitle: 'With Recap',
        items: [
          { regular: 'Photos pile up unseen', recap: 'A gentle weekly recap', pro: false },
          { regular: 'Moments scattered over years', recap: 'Unlimited themed memories', pro: true },
          { regular: 'Cleaning feels like a chore', recap: 'Effortless unlimited cleanup', pro: true },
          { regular: 'Old favorites stay buried', recap: 'Watermark-free films & Drift styles', pro: true },
          { regular: 'Plain, flat photo sharing', recap: 'Live Photo export & custom prints', pro: true },
        ],
      },
      footnote: 'US App Store prices. Other regions follow local App Store pricing. Cancel subscriptions anytime.',
    },
    install: {
      title: ['Your memories, ', 'week to week.'],
      lead: 'Available now on the App Store for iPhone and iPad on iOS 18.6 or later. No account needed.',
      help: 'How to get started',
      steps: ['Download Recap from the App Store.', 'Open Recap and choose the photos it can see.', 'Browse your weekly recaps, memories, and cleanup suggestions on-device.'],
      note: 'Free to download on the App Store. Upgrade anytime inside Recap.',
    },
    faq: 'Questions', faqTitle: 'Questions?',
    faqSeeAll: 'See all FAQs',
    faqPage: {
      title: 'iPhone Photo Organizer FAQ — Recap',
      description: 'Answers on organizing tens of thousands of iPhone photos, cleaning similar shots, on-device privacy, Polaroid frames, and revisiting old memories.',
      heading: 'Frequently asked questions',
      lead: 'How to organize a large iPhone library, look back at old photos, and what stays on your device.',
    },
    updates: {
      title: 'Release notes', sectionTitle: 'What’s new.', seeAll: 'See all release notes',
      pageTitle: 'Release Notes & Changelog — Recap', pageDescription: 'Every Recap update for iPhone, iPad, and iPhone Duo—new features, improvements, and fixes.',
      groups: { added: 'New', improved: 'Improvements', fixed: 'Fixes' },
    },
    closingTitle: ['For every day worth a second look.', ''],
    footer: {
      product: 'Product', support: 'Install & help', legal: 'Legal', install: 'Install', made: 'Made with', love: 'love',
    },
    privacy: 'Privacy Policy', terms: 'Terms of Service', contact: 'Contact', credits: 'Photo credits',
    contactPage: {
      title: 'How can we help?', description: 'Get help with Recap: common questions, email support, App Store, Discord and release notes.',
      groups: { help: 'Get help', follow: 'Follow along' }, channels: 'Contact channels',
      faq: { title: 'Common questions', body: 'Organizing a large library, privacy, looking back, Polaroid frames and Drift.' },
      email: { title: 'Email support', body: 'For bugs, include your iPhone model, iOS version and Recap version.' },
      feedback: { title: 'App Store', body: 'Download Recap, view the latest release, or leave a review on the App Store.' },
      discord: { title: 'Discord', body: 'Chat with other Recap users and see what’s coming next.' },
      x: { title: 'X', body: 'Product news and behind-the-scenes notes.' },
      updates: { title: 'Release notes', body: 'Every update to Recap.' },
    },
    legalDraft: 'Review draft — not yet approved for publication', updated: 'Last updated', back: 'Back to Recap',
    notFound: 'This moment seems to have wandered off.', notFoundBody: 'The page you’re looking for isn’t here. Let’s go back.',
  },
  zh: {
    lang: 'zh-CN', otherLanguage: 'English', otherLanguageShort: 'EN', languageLabel: '切换为英文', languageMenuLabel: '语言', themeLabel: '主题', themeDark: '深色', themeLight: '浅色',
    title: 'Recap：相册整理、照片清理与每周回顾 — 每周照片、相似清理与拍立得相框',
    description: 'Recap 是隐私优先的 iPhone 相册整理 App：按周、城市与主题自动回顾，清理相似照片，支持照片漂流、快闪视频与拍立得相框，全程本地运行无需账号。',
    ogImageAlt: 'Recap：相册整理、照片清理与每周回顾 — 每周照片、相似清理与拍立得相框，配 Recap 应用图标',
    creditsDescription: '除首屏、iPhone Duo 屏幕和照片漂流里的海岛照片外，本站旅行、主题和演示照片均来自 Unsplash。',
    skip: '跳到正文',
    nav: { features: '功能', pricing: '定价', faq: '常见问题', updates: '更新', menu: '主导航' },
    join: 'App Store 下载', pending: '即将上架 App Store',
    heroLines: ['你的{0}回忆，', '一周又{1}一周。'],
    heroBadge: 'Recap 现已适配 iPhone Duo',
    heroDescription: '相册自动整理，每周照片回顾，轻松分享，每一周的照片都有去处。',
    heroNote: '适用于 iPhone 与 iPad，照片只留在你的设备上。',
    scenarios: {
      title: ['珍藏每一个瞬间', ''],
      lead: '旅途归来、周末客厅、周日夜晚，或是一个人的清晨——Recap 让照片回到生活里。',
      items: [
        {
          id: 'flight',
          tag: '飞行回顾',
          title: ['在云端，', '把这趟旅程翻完。'],
          body: '返程飞机上没有网络，正好打开 Recap。照片已按周和城市收好，落地前就能把这一程重温一遍。',
          alt: '乘客在飞机窗边展开 iPhone Duo，查看 Recap 里的京都照片详情与地图。',
        },
        {
          id: 'family',
          tag: '家庭相册',
          title: ['家人、孩子与宠物，', '随时翻看相伴的日常。'],
          body: '孩子长大的每一周、家里猫狗的瞬间和团聚的午后，按周和主题收在一起，周末窝在沙发随时翻看。',
          alt: '一家人在客厅翻看 Recap 的「宠物好友」回忆，屏幕上有新生儿和孩子与猫狗相处的照片。',
        },
        {
          id: 'weekly',
          tag: '每周复盘',
          title: ['周日晚上，', '留两分钟给这一周。'],
          body: '新的一周开始前，伴着台灯翻完这七天的日常，顺手清掉重复连拍，再看一眼去年这周你在哪里。',
          alt: '合上的 iPhone Duo 在木桌上显示 Recap 主页，旁边是一杯冰咖啡。',
        },
        {
          id: 'privacy',
          tag: '隐私记录',
          title: ['不发朋友圈，', '也值得好好收着。'],
          body: '有些瞬间不想发社交媒体，也不想交给云端服务器。无账号，照片和视频也不会上传到任何 Recap 服务器，它们留在你的手机上，只留给未来的自己。',
          alt: '显示 Recap 主页的 iPhone 放在卧室窗边阳光照亮的亚麻布面上。',
        },
      ],
    },
    chapters: { sort: '整理', browse: '发现', share: '分享', stats: '统计' },
    featuresIntro: {
      title: ['几万张照片，找不到想要的那张。', 'Recap 自动帮你整理好。'],
      body: '按周、按地点、按主题自动整理，清掉重复照片，不用自己建相册。',
      label: 'Recap 如何整理照片',
      choose: '选择一种整理方式',
    },
    features: [
      {
        id: 'week', label: '每周回顾', icon: 'calendar',
        title: ['你的回忆一周又一周。', 'Recap 按周帮你收好。'],
        body: '每一周一张卡片，最新的在最上面。点按标题就能翻看任意往年本周。',
        states: ['本周 · 18 张', '第 44 周 · 12 张', '第 43 周 · 12 张'],
      },
      {
        id: 'places', label: '按地点整理', icon: 'pin',
        title: ['旅行的照片，散落在相册各处。', 'Recap 按城市自动收在一起。'],
        body: '旅行、周末、路过，Recap 找出照片里的地点，每座城一份回顾。',
        states: ['京都 · 42 张', '冲绳 · 36 张', '东京 · 28 张', '名古屋 · 19 张'],
      },
      {
        id: 'memories', label: '专属回忆', icon: 'sparkle',
        title: ['按主题订阅，', '把专属回忆收在一起。'],
        body: '订阅宠物、日落或海边等主题，Recap 自动收集新照片，也会把往年的同主题整理成回忆卡片。识别全程在设备上完成。',
        states: ['宠物好友 · 本周 · 9 张', '日落时分 · 2024 · 第 32 周 · 7 张', '花草植物 · 2023 · 第 15 周 · 9 张', '山野远方 · 本周 · 11 张'],
      },
      {
        id: 'cleanup', label: '清理助手', icon: 'layers',
        title: ['连拍和相似照片占满相册，', '帮你留下最好一张。'],
        body: '相似的照片自动归成一组，挑出最好一张，其余一次清掉。',
        states: ['6 张相似照片', '4 张相似照片'],
      },
    ],
    assistant: {
      label: 'Recap 助手',
      title: ['记不清是哪一周拍的？', '问问 Recap 助手。'],
      body: '用一句话描述，比如「去年秋天的海边」「收藏的花」，助手就在你的照片里找出来；也可以直接问 Siri。理解和搜索都在设备上完成。',
      note: '需要支持 Apple 智能的 iPhone 或 iPad，系统为 iOS 26 或更新版本，并已打开 Apple 智能。国行设备暂不支持。',
      chat: {
        title: 'Recap 助手', beta: 'Beta', placeholder: '问问你的照片', start: '开始对话', hint: '可以搜索照片，暂不支持通用对话。',
        turns: [
          { ask: '去年秋天的海边', answer: '找到 9 张去年秋天在海边拍的照片。' },
          { ask: '收藏的花', answer: '这 7 张收藏里有花。' },
          { ask: '山里的日落', answer: '找到 6 张在山里拍的日落。' },
        ],
      },
    },
    browse: {
      title: ['回看照片，也可以很好玩。', '三种新的翻相册方式。'],
      body: '打开照片漂流让往日回忆浮现，用定制相纸纪念特别事件，或把过往的某一周剪成快闪视频重温。',
      yearLink: {
        before: '',
        link: 'Recap 2026',
        after: ' 是全年的那一份。从 12 月 1 日到次年 1 月 31 日，按月份挑出 4 至 24 张照片，做成这一年的幻灯片和快闪视频。',
      },
      driftBar: { title: '照片漂流', range: '本周 · 128 张' },
      items: [
        { id: 'random', label: '照片漂流', title: '浮现往日回忆。', body: '不用刻意翻找，打开照片漂流，横过来就能沉浸浏览。独特的飘浮风格，让差点忘记的往日回忆重新浮现眼前。' },
        { id: 'print', label: '定制相纸', title: '纪念特别事件。', body: '纪念日、看海或好天气的傍晚：多种定制相纸随心切换，写上一句话，翻到背面留住时间和地点。就在这里试试。' },
        { id: 'rewind', label: '快闪视频', title: '把过往的一周，剪成快闪视频。', body: '挑出过去某一周的照片，全屏快闪回放并汇成档案宫格，随时保存或分享给同行的朋友。' },
      ],
      print: {
        colors: '相纸颜色', variantsLabel: '相纸规格', flip: '翻转',
        variants: [
          { id: 'even', label: '四周等宽' },
          { id: 'mini', label: 'instax Mini' },
          { id: 'square', label: 'instax Square' },
          { id: 'wide', label: 'instax Wide' },
        ],
        colorNames: ['白', '米', '鼠尾草绿', '天蓝', '浅粉', '墨黑'],
        text: '古宇利岛的海', captions: ['古宇利岛的海', '夏天的尾巴', '和你一起看海'], time: '下午4:20', place: '冲绳 · 古宇利岛', signature: 'Recap',
        alt: '一张拍立得：冲绳古宇利大桥旁的海滩',
      },
      rewind: {
        tag: '快闪视频', week: '第 48 周',
        moments: ['周一 · 07:07', '周一 · 18:40', '周二 · 09:15', '周三 · 13:02', '周四 · 16:48', '周五 · 08:30', '周六 · 11:26', '周六 · 21:21'],
      },
    },
    share: {
      title: ['想分享的那一张，', '更有仪式感。'],
      body: '其余留在本地，挑出最喜欢的瞬间，以 Live Photo 或定制相纸直连 Instagram、Threads 和 X。',
      apps: { title: ['一键直连 Instagram、Threads 和 X。', ''], note: '直连' },
      live: { title: ['分享专属于你的 Live Photo。', ''], caption: '京都 · 鸭川', stories: '快拍', story: '你的快拍', now: '刚刚', message: '发送消息' },
      templates: {
        title: ['定制相纸，自由定制水印。', ''],
        cover: { week: '第 45 周', place: '镰仓', time: '周六 · 17:20' },
        items: [{ kind: '四周等宽', place: '京都', date: '周日 · 17:20' }, { kind: 'instax Mini', place: '名古屋', date: '周六 · 16:05' }],
      },
    },
    heatmap: {
      title: ['这一年，', '看得见也找得到。'],
      body: '拍过照片的每一天都会点亮一格；想找具体哪一张，直接问 Recap 助手。',
      label: '过去一年里拍过照片的日子',
      stats: { photos: '张照片', days: '天拍过照片', streak: '天最长连续' },
      less: '少', more: '多',
      weekdays: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
      tip: '{date} · {count} 张', tipNone: '{date} · 没有照片',
    },
    heroStage: {
      label: '围绕 Recap 的近几周照片',
      hand: '双手横握展开的 iPhone Duo，Recap 图库左侧按周列出，右侧是这一周的照片。',
      also: '同样支持 iPhone 与 iPad',
    },
    devices: { label: 'iPhone Duo 与 iPhone 上的 Recap' },
    duoPostures: {
      kicker: '为 iPhone Duo 打造',
      title: ['合上或展开，', '怎么拿都顺手。'],
      body: '合上外屏随手看本周，立起来放一段快闪视频；展开看详情与地图，横过来让照片漂流铺满整块大屏。',
      postures: [
        { label: '合上', text: '外屏看本周', alt: '合上的 iPhone Duo，外屏显示 Recap 主页和本周相纸。' },
        { label: '帐篷模式', text: '外屏播快闪视频', alt: '像帐篷一样立起的 iPhone Duo，外屏正在播放本周快闪视频：周一 18:47 海上的日落。' },
        { label: '展开', text: '查看详情与地图', alt: '竖向展开的 iPhone Duo，显示一张东京塔照片及其地点、地图和照片信息。' },
        { label: '展开横放', text: '全屏照片漂流', alt: '横向展开的 iPhone Duo，照片漂流让海与云的照片在内屏上漂浮。' },
      ],
    },
    iphoneHome: {
      kicker: '为 iPhone 打造',
      title: ['装进口袋，', '随时翻看每一周。'],
      body: '这一周的照片叠成一摞相纸，往年本周与回忆就在下面。随时打开，单手就能翻看。',
      alt: 'iPhone 上的 Recap 主页，显示本周照片相纸、去年本周入口和下方的回忆。',
    },
    badge: { join: '下载自', joinMain: 'App Store', soon: '现已上架', soonMain: 'App Store' },
    privacySection: {
      title: ['你的照片，只在你的手机上。', '没有账号，也没有云端相册。'],
      lead: 'Recap 用你已有的相册工作，照片和视频不会上传到任何 Recap 服务器。',
      items: [
        { title: '在设备上整理', body: '整理、检索和助手都在设备上运行，照片和视频不会上传到任何 Recap 服务器。' },
        { title: '不用注册', body: '打开就能用，从你已有的照片开始。' },
        { title: '只看你允许的', body: '可以授权整个相册，也可以只选几张。其余的 Recap 看不到。' },
        { title: '联网的只有系统服务', body: 'iCloud 照片下载、地图、地名，以及在为 Recap 开启 iCloud 云盘时同步回顾草稿，都由 Apple 提供，可能会联网。' },
      ],
      link: '阅读隐私政策',
    },
    pricingCopy: {
      title: ['让记忆更珍贵，', '让相册更轻松。'],
      recommended: '最佳推荐',
      free: {
        name: '免费', description: '日常回看与轻整理，打开就能用。', price: '¥0', priceNote: '无需账号，无需支付信息',
        features: [
          '每周轻轻回顾这一周',
          '往年本周与地点回顾',
          '清理助手（每日 45 张）',
          '主题回忆（每月 3 张卡片）',
          '照片漂流（景深漂浮）',
          '快闪视频与基础相纸',
        ],
        cta: '下载 Recap',
      },
      yearly: {
        name: '年付', description: '去留随心不设限，拾起散落记忆，导出无水印快闪与定制相纸。', priceNote: '按年订阅，可随时取消',
        features: [
          '免费版全部功能',
          { label: '去留随心，清理不设限', pro: true },
          { label: '主题回忆不限次生成', pro: true },
          { label: 'Live Photo 导出与定制相纸', pro: true },
          { label: '周回顾与年度快闪无水印导出', pro: true },
          { label: '更多漂流样式（相纸落桌、方块轮换）', pro: true },
        ],
        cta: '开启 Recap Pro',
      },
      lifetime: {
        name: '终身', description: '去留随心不设限，拾起散落记忆，导出无水印快闪与定制相纸。', priceNote: '一次购买，终身使用',
        features: [
          '免费版全部功能',
          { label: '去留随心，清理不设限', pro: true },
          { label: '主题回忆不限次生成', pro: true },
          { label: 'Live Photo 导出与定制相纸', pro: true },
          { label: '周回顾与年度快闪无水印导出', pro: true },
          { label: '更多漂流样式（相纸落桌、方块轮换）', pro: true },
        ],
        cta: '解锁 Recap Absolute',
      },
      comparison: {
        regularTitle: '日常相册',
        recapTitle: '在 Recap 里',
        items: [
          { regular: '拍了就沉底，很少再翻', recap: '每周轻轻回顾这一周', pro: false },
          { regular: '美好片段散落在时间里', recap: '主题回忆不限次生成', pro: true },
          { regular: '想删废片却总觉费力', recap: '不限张数，随手轻清理', pro: true },
          { regular: '相册成了安静的杂物间', recap: '无水印快闪与更多漂流样式', pro: true },
          { regular: '想分享时只剩单调原图', recap: 'Live Photo 导出与定制相纸', pro: true },
        ],
      },
      footnote: '以上为中国大陆 App Store 价格，其他地区以当地 App Store 为准。订阅可随时取消。',
    },
    install: {
      title: ['你的回忆，', '一周又一周。'],
      lead: '现已上架 App Store，支持 iOS 18.6 及以上的 iPhone 和 iPad，无需注册账号。',
      help: '如何开始使用',
      steps: ['在 App Store 下载 Recap。', '打开 Recap，选择允许访问的照片范围。', '在设备本地开始每周回顾、专属回忆与相似照片清理。'],
      note: '在 App Store 免费下载，随时可在应用内升级。',
    },
    faq: '常见问题', faqTitle: '还有疑问？',
    faqSeeAll: '查看全部常见问题',
    faqPage: {
      title: 'iPhone 相册整理常见问题 — Recap',
      description: '关于整理几万张 iPhone 照片、批量清理相似连拍、本地隐私安全、拍立得相纸边框与回看往年旧照片的常见问题解答。',
      heading: '常见问题',
      lead: '如何整理大量 iPhone 相册、回看旧照片，以及哪些事情只留在你的设备上。',
    },
    updates: {
      title: '更新日志', sectionTitle: '最近更新了什么。', seeAll: '查看全部更新',
      pageTitle: '更新日志与版本记录 — Recap', pageDescription: 'Recap 在 iPhone、iPad 与 iPhone Duo 上的每个版本更新记录，包括新功能、体验优化与问题修复。',
      groups: { added: '新增内容', improved: '优化', fixed: '修复内容' },
    },
    closingTitle: ['为每一个想再看一眼的日子。', ''],
    footer: {
      product: '产品', support: '安装与帮助', legal: '法律', install: '安装', made: 'Made with', love: 'love',
    },
    privacy: '隐私政策', terms: '服务条款', contact: '联系', credits: '照片来源',
    contactPage: {
      title: '需要什么帮助？', description: '获取 Recap 帮助：常见问题、邮件支持、App Store、Discord 社区与更新日志。',
      groups: { help: '获取帮助', follow: '关注动态' }, channels: '联系渠道',
      faq: { title: '常见问题', body: '整理大量相册、隐私、回看旧照片、拍立得边框与漂流模式。' },
      email: { title: '邮件支持', body: '反馈问题时，请附上 iPhone 型号、iOS 版本和 Recap 版本。' },
      feedback: { title: 'App Store', body: '在 App Store 下载 Recap、查看最新版本或留下评分与反馈。' },
      discord: { title: 'Discord 社区', body: '和其他用户交流，抢先了解接下来的更新。' },
      x: { title: 'X', body: '产品动态与幕后记录。' },
      updates: { title: '更新日志', body: 'Recap 的每一次更新。' },
    },
    legalDraft: '待审阅草稿，尚未批准发布', updated: '最后更新', back: '返回 Recap',
    notFound: '这一页，好像走远了。', notFoundBody: '没有找到你要访问的页面，先回到首页吧。',
  },
} as const;
