import type { Locale } from './site';

export type AnnualRewindStep = {
  title: string;
  body: string;
};

export type AnnualRewindFaq = {
  question: string;
  answer: string;
};

export type AnnualRewindComparisonRow = {
  label: string;
  free: string;
  pro: string;
};

export type AnnualRewindRelatedLink = {
  label: string;
  target: 'home-rewind' | 'home-privacy' | 'faq' | 'changelog';
};

export type AnnualRewindFigure = {
  alt: string;
  caption: string;
};

export type AnnualRewindCompareFigure = {
  freeLabel: string;
  freeAlt: string;
  proLabel: string;
  proAlt: string;
  caption: string;
};

export type AnnualRewindWhyPoint = {
  title: string;
  body: string;
  figure?: 'picker' | 'archive';
};

export type AnnualRewindCopy = {
  navLabel: string;
  title: string;
  description: string;
  keywords: readonly string[];
  eyebrow: string;
  crumbHome: string;
  crumbCurrent: string;
  heading: string;
  headingLead: string;
  headingTail: string;
  lead: string;
  meta: {
    version: string;
    publishedDate: string;
    publishedLabel: string;
  };
  heroFigure: {
    videoLabel: string;
  };
  // Retained for GEO (/llms-full.txt); not rendered visibly on the page.
  summaryPoints: readonly string[];
  whyTitle: string;
  quote: string;
  whyItems: readonly AnnualRewindWhyPoint[];
  figures: {
    picker: AnnualRewindFigure;
    archive: AnnualRewindFigure;
    homeCard: AnnualRewindFigure;
    exportCompare: AnnualRewindCompareFigure;
  };
  howToTitle: string;
  howToLead: string;
  steps: readonly AnnualRewindStep[];
  availabilityTitle: string;
  availabilityBody: string;
  plansTitle: string;
  planHeaders: { feature: string; free: string; pro: string };
  planRows: readonly AnnualRewindComparisonRow[];
  faqTitle: string;
  faqs: readonly AnnualRewindFaq[];
  relatedTitle: string;
  relatedLinks: readonly AnnualRewindRelatedLink[];
};

export const annualRewindCopy: Record<Locale, AnnualRewindCopy> = {
  en: {
    navLabel: 'Annual Rewind',
    title: 'Recap 2026: Photo Year in Review on iPhone — Annual Rewind',
    description:
      'Recap 2026 turns 4 to 24 photos from your year into a full-screen slideshow, archive grid, and flash video on iPhone—100% on-device with no account or cloud upload.',
    keywords: [
      'Recap 2026',
      '2026 recap',
      '2026 photo recap',
      'iPhone year in review photos',
      'annual photo recap app',
      'yearly photo slideshow iPhone',
      'private photo year in review',
      'flash video photo recap',
    ],
    eyebrow: 'Recap / Annual Rewind',
    crumbHome: 'Recap',
    crumbCurrent: 'Annual Rewind',
    heading: 'Your Recap 2026, made on your iPhone.',
    headingLead: 'Your Recap 2026,',
    headingTail: 'made on your iPhone.',
    lead:
      'Recap 2026 lets you turn 4 to 24 favorite photos from your year into a full-screen slideshow, an archive grid, and an exportable flash video—completely on-device.',
    meta: {
      version: 'iOS 18.6+ · Recap 1.0.2',
      publishedDate: '2026-12-20',
      publishedLabel: 'Dec 20, 2026',
    },
    heroFigure: {
      videoLabel: 'Recap Annual Rewind app screen recording from Home to opening 2026 Rewind, viewing the slideshow and archive grid, and generating a flash video',
    },
    summaryPoints: [
      'Seasonal home card from December 1 to January 31 whenever your year has at least 4 dated photos.',
      'Month-by-month photo picker (4 to 24 shots) so you choose what actually defined your year.',
      'Full-screen slideshow ending in a clean archive grid and a ready-to-share flash video.',
      'Unlimited watermarked exports are free; Recap Pro and Absolute remove watermarks and unlock 3:4, 16:9, and slow/fast pacing.',
    ],
    whyTitle: 'Why make your yearly recap in Recap',
    quote: 'Your year in review should be chosen by you—not assembled from accidental screenshots on someone else’s server.',
    whyItems: [
      {
        title: '100% on-device privacy',
        body: 'No accounts and no photo servers. Selection, playback, and video export stay entirely on your iPhone or iPad—even offline in airplane mode.',
      },
      {
        title: 'Curated by you, not an algorithm',
        body: 'Automatic memories often resurface screenshots, bursts, or days you would rather skip. Annual Rewind starts blank so you pick only what mattered, month by month.',
        figure: 'picker',
      },
      {
        title: 'Made for both keeping and sharing',
        body: 'Replay your archive privately whenever you want, or export a paced flash video without touching a timeline editor.',
        figure: 'archive',
      },
    ],
    figures: {
      picker: {
        alt: 'Recap Annual Rewind month-by-month photo picker on iPhone with 9 selected photos and the bottom month bar',
        caption: 'Month-by-month photo picker',
      },
      archive: {
        alt: 'Recap 2026 Annual Rewind finishing on a 3×3 archive grid with Replay and Share buttons',
        caption: '3×3 archive grid',
      },
      homeCard: {
        alt: 'Recap Home screen after the seasonal window closes, showing saved 2026 and 2025 years in the Annual Rewind section',
        caption: 'Annual Rewind section on Home',
      },
      exportCompare: {
        freeLabel: 'Free · Recap watermark',
        freeAlt: 'Free Recap Annual Rewind flash video export showing the Recap watermark',
        proLabel: 'Recap Pro · Watermark-free',
        proAlt: 'Recap Pro Annual Rewind flash video export without a watermark',
        caption: 'Flash video export: with vs without watermark',
      },
    },
    howToTitle: 'How to make Recap 2026',
    howToLead: 'Four steps from picking photos to exporting.',
    steps: [
      {
        title: 'Open the 2026 Rewind card',
        body: 'Tap the card below This Week on Home, or open it from the App Store event link.',
      },
      {
        title: 'Pick 4 to 24 moments by month',
        body: 'Use the bottom month bar to jump across the year and check off 4 to 24 shots.',
      },
      {
        title: 'Watch the slideshow & archive grid',
        body: 'Tap Create Rewind to play the full-screen slideshow with subtle time and place cues, closing on the archive grid.',
      },
      {
        title: 'Save or share the flash video',
        body: 'Save to Photos or share to Instagram Stories, Xiaohongshu, Threads, or X. Tap Pick Again anytime to swap shots.',
      },
    ],
    availabilityTitle: 'Availability & saved years',
    availabilityBody:
      'Recap 2026 appears on Home from December 1 through January 31 whenever your year has at least 4 dated photos. On February 1 the seasonal card tucks away automatically, while every year you generated stays in the Annual Rewind collection on Home.',
    plansTitle: 'Free vs Recap Pro',
    planHeaders: { feature: 'Capability', free: 'Free', pro: 'Recap Pro' },
    planRows: [
      { label: 'Pick 4–24 photos by month & re-pick anytime', free: 'Included', pro: 'Included' },
      { label: 'Full-screen slideshow & archive grid', free: 'Included (with Recap watermark)', pro: 'Watermark-free' },
      { label: 'Flash video exports', free: 'Unlimited (with Recap watermark)', pro: 'Unlimited, watermark-free' },
      { label: 'Aspect ratios (3:4 & 16:9) & slow / fast speeds', free: 'Standard vertical & default pace', pro: 'All ratios & speeds unlocked' },
    ],
    faqTitle: 'Questions',
    faqs: [
      {
        question: 'When is Recap 2026 available?',
        answer:
          'The Recap 2026 card appears on the Home screen from December 1 to January 31 as long as your library has at least 4 dated photos from that year. After February 1, any year you generated stays saved in the Annual Rewind section on Home.',
      },
      {
        question: 'How many photos can I include in my 2026 year in review?',
        answer:
          'You can choose between 4 and 24 photos using the month-by-month picker. After generating your recap, you can tap Re-pick anytime to swap photos and refresh the slideshow and cover.',
      },
      {
        question: 'Is Annual Rewind free to export?',
        answer:
          'Yes. Free users can pick photos, watch the full slideshow, and export unlimited Annual Rewind flash videos with a small Recap watermark. Upgrading to Recap Pro ($9.99/year) or Recap Absolute ($19.99 lifetime) removes the watermark and unlocks 3:4, 16:9, and slow/fast playback speeds.',
      },
      {
        question: 'Are my photos uploaded to a server to generate the yearly video?',
        answer:
          'No. Recap requires no account and never uploads your photos. Slideshow assembly and flash video export happen entirely on your iPhone or iPad.',
      },
      {
        question: 'Can I make a recap for a single week too, not just the whole year?',
        answer:
          'Yes. Weekly Rewind works year-round for any week in your camera roll, using the same 4 to 24 photo picker, full-screen slideshow, archive grid, and flash video export.',
      },
    ],
    relatedTitle: 'Further reading',
    relatedLinks: [
      { label: 'Weekly Rewind year-round', target: 'home-rewind' },
      { label: '100% on-device privacy', target: 'home-privacy' },
      { label: 'All Recap FAQs', target: 'faq' },
      { label: 'Recap v1.0.2 release notes', target: 'changelog' },
    ],
  },
  zh: {
    navLabel: '年度回顾',
    title: 'Recap 2026 年度回顾：iPhone 年度照片回顾与快闪视频',
    description:
      'Recap 2026 年度回顾：在 iPhone 本地挑选 4 至 24 张照片，一键生成全屏幻灯片、档案宫格与快闪视频。无需注册账号、不上传云端，免费不限次导出。',
    keywords: [
      'Recap 2026',
      'Recap 2026 年度回顾',
      '2026 年度回顾',
      '2026 年度照片回顾',
      'iPhone 年度照片总结',
      '年度照片快闪视频',
      '年度回顾 App',
      '本地隐私照片回顾',
    ],
    eyebrow: 'Recap / 年度回顾',
    crumbHome: 'Recap',
    crumbCurrent: '年度回顾',
    heading: '你的 Recap 2026，在 iPhone 本地完成。',
    headingLead: '你的 Recap 2026，',
    headingTail: '在 iPhone 本地完成。',
    lead:
      '用 Recap 2026 把这一年最珍贵的 4 至 24 张照片，变成全屏年度幻灯片、档案宫格与可分享的快闪视频——全程在设备本地完成。',
    meta: {
      version: 'iOS 18.6+ · Recap 1.0.2',
      publishedDate: '2026-12-20',
      publishedLabel: '2026 年 12 月 20 日',
    },
    heroFigure: {
      videoLabel: 'Recap 年度回顾 App 实机录屏演示：从主页下滑打开 2026 年度回顾、播放全屏幻灯片与档案宫格，并一键生成快闪视频',
    },
    summaryPoints: [
      '每年 12 月 1 日至次年 1 月 31 日限时出现在主页「本周」下方（全年含拍摄日期的照片不少于 4 张即可开启）。',
      '按月份快速浏览并挑选 4 至 24 张照片，首次进入不强制预选，真正重要的瞬间由你自己决定。',
      '生成带时间与地点节奏的全屏年度幻灯片，收尾呈现整年档案宫格并支持导出快闪视频。',
      '免费不限次选片、观看与导出（带 Recap 水印）；Pro 与终身版去除水印并解锁小红书 3:4、X 16:9 及慢/快速度。',
    ],
    whyTitle: '为什么用 Recap 做年度回顾',
    quote: '真正属于你的年度回顾，应当由你亲手挑选，而不是在别人的服务器上被算法草率拼凑。',
    whyItems: [
      {
        title: '100% 设备本地隐私',
        body: '无需登录账号，也没有接收照片的服务器。选片、播放与视频导出全部在你的 iPhone 或 iPad 本地完成，离线同样可用。',
      },
      {
        title: '由你亲手挑选，告别算法乱拼',
        body: '系统自动回忆常会混入截图与连拍废片。Recap 首次进入默认不预选，让你按月份只挑真正值得留念的瞬间。',
        figure: 'picker',
      },
      {
        title: '既适合私密珍藏，也适合导出分享',
        body: '平时可留在本地随时回放，想分享时一键生成快闪视频，无需手动剪辑时间线。',
        figure: 'archive',
      },
    ],
    figures: {
      picker: {
        alt: 'iPhone 上的 Recap 年度回顾按月选片界面，展示已勾选照片、顶部进度条与底部月份条',
        caption: '按月选片界面',
      },
      archive: {
        alt: 'Recap 2026 年度回顾收尾的 3×3 档案宫格界面，底部提供回放与分享按钮',
        caption: '3×3 档案宫格',
      },
      homeCard: {
        alt: '限时窗口结束后的 Recap 主页界面，底部「年度回顾」合集区常驻显示 2026 与 2025 年卡片',
        caption: '主页「年度回顾」合集区',
      },
      exportCompare: {
        freeLabel: '免费版 · 含水印',
        freeAlt: '免费版 Recap 年度回顾快闪视频导出界面，画面底部带有 Recap 水印',
        proLabel: 'Recap Pro · 无水印',
        proAlt: 'Recap Pro 年度回顾快闪视频导出界面，画面纯净无水印',
        caption: '快闪视频导出对比：含水印 vs 无水印',
      },
    },
    howToTitle: '四步制作 Recap 2026 年度回顾',
    howToLead: '从选片到导出，只需四步。',
    steps: [
      {
        title: '打开「2026 回顾」卡片',
        body: '在主页本周相纸下方点击年度回顾卡片，或通过 App Store 活动链接直达。',
      },
      {
        title: '按月份挑选 4 至 24 张照片',
        body: '用底部月份条切换全年，勾选 4 至 24 张代表这一年的瞬间。',
      },
      {
        title: '观看全屏幻灯片与档案宫格',
        body: '点击「生成回顾」，伴随简洁的时间与地点提示全屏播放，并定格在整年档案宫格。',
      },
      {
        title: '保存或分享快闪视频',
        body: '保存至系统相册，或分享到小红书、Instagram 快拍、Threads 与 X；随时可「重新选片」。',
      },
    ],
    availabilityTitle: '开放时间与往年留存',
    availabilityBody:
      'Recap 2026 年度回顾在每年 12 月 1 日至次年 1 月 31 日出现在主页，只要当年带拍摄日期的照片不少于 4 张。2 月 1 日起限时卡片自动收起，已生成的年份会常驻主页「年度回顾」合集区。',
    plansTitle: '免费版 vs Recap Pro',
    planHeaders: { feature: '功能项', free: '免费版', pro: 'Recap Pro' },
    planRows: [
      { label: '按月挑选 4–24 张照片与随时重新选片', free: '支持', pro: '支持' },
      { label: '全屏年度幻灯片与档案宫格', free: '完整观看（带 Recap 水印）', pro: '无水印' },
      { label: '导出年度快闪视频', free: '不限次数（带 Recap 水印）', pro: '不限次数、无水印' },
      { label: '更多比例（3:4、16:9）与慢 / 快速度', free: '默认竖屏与标准速度', pro: '全部解锁' },
    ],
    faqTitle: '常见问题',
    faqs: [
      {
        question: 'Recap 的年度回顾什么时候可以用？',
        answer:
          'Recap 2026 年度回顾在每年 12 月 1 日至次年 1 月 31 日出现在主页，只要当年带拍摄日期的照片不少于 4 张。2 月 1 日之后，已生成的年份会收纳在主页的「年度回顾」区，随时可回看。',
      },
      {
        question: '2026 年度回顾可以选多少张照片？',
        answer:
          '每次可按月份挑选 4 至 24 张照片。生成之后随时可以点击「重新选片」调整照片，幻灯片与合集封面都会即时更新。',
      },
      {
        question: '年度回顾导出快闪视频要付费吗？',
        answer:
          '不需要。免费版即可不限次选片、完整观看并导出带「App 图标 + Recap」水印的快闪视频。开通 Recap Pro（¥68/年）或 Recap Absolute 终身版（¥128 买断）后可去除水印，并解锁小红书 3:4、X 16:9 比例以及慢/快播放速度。',
      },
      {
        question: '制作年度回顾会把照片上传到服务器吗？',
        answer:
          '不会。Recap 不需要注册账号，也没有接收照片的服务器。年度回顾的选片、幻灯片播放与快闪视频导出全部在你的 iPhone 或 iPad 本地完成。',
      },
      {
        question: '除了年度回顾，平时能做单周的照片快闪视频吗？',
        answer:
          '可以。每周回顾的快闪视频（Rewind）全年可用，同样支持挑选 4 至 24 张照片生成全屏幻灯片、档案宫格并导出快闪视频。',
      },
    ],
    relatedTitle: '延伸阅读',
    relatedLinks: [
      { label: '每周快闪视频（全年可用）', target: 'home-rewind' },
      { label: '100% 设备本地隐私', target: 'home-privacy' },
      { label: '查看全部常见问题', target: 'faq' },
      { label: '阅读 v1.0.2 更新日志', target: 'changelog' },
    ],
  },
};
