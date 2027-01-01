import { localPath, type Locale } from './site';

type FaqLink = { phrase: string; hash?: string; page?: string };

function linkFaqAnswer(answer: string, links: readonly { phrase: string; href: string }[]): string {
  const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ranges: { start: number; end: number; href: string }[] = [];
  for (const link of links) {
    const start = answer.indexOf(link.phrase);
    if (start === -1) throw new Error(`FAQ answer is missing link phrase: ${link.phrase}`);
    const end = start + link.phrase.length;
    if (ranges.some((range) => start < range.end && end > range.start)) {
      throw new Error(`FAQ link phrases overlap: ${link.phrase}`);
    }
    ranges.push({ start, end, href: link.href });
  }
  ranges.sort((a, b) => a.start - b.start);
  let html = '';
  let cursor = 0;
  for (const range of ranges) {
    html += escape(answer.slice(cursor, range.start));
    html += `<a href="${escape(range.href)}">${escape(answer.slice(range.start, range.end))}</a>`;
    cursor = range.end;
  }
  return html + escape(answer.slice(cursor));
}

export const faqCatalog = [
  {
    id: 'organize-thousands',
    en: {
      question: 'How do I organize tens of thousands of photos on my iPhone?',
      answer: 'Don’t start with albums. Clear the obvious clutter first (screenshots, duplicates, burst shots), heart the keepers, leave the rest in date order and use Photos search for places, people and years. Keep only a few albums you will actually use. Recap does the sorting for you: every week gets its own card, trips are gathered by city, photos by theme, and similar shots are grouped so you can clear them together.',
      links: [
        { phrase: 'every week gets its own card', hash: 'feature-week' },
        { phrase: 'trips are gathered by city', hash: 'feature-places' },
        { phrase: 'photos by theme', hash: 'feature-memories' },
        { phrase: 'similar shots are grouped', hash: 'feature-cleanup' },
      ] satisfies FaqLink[],
    },
    zh: {
      question: 'iPhone 里有几万张照片，应该怎么整理？',
      answer: '先别急着建相册：先清掉截图、重复和连拍这类一眼能删的，再用收藏（心形）标出想留的，其余按时间放着，需要时用搜索按地点、人物、年份去找。只建少量常用相册，建多了很难维持。Recap 不要求你建相册：它按周把照片收成卡片，旅行按城市、照片按主题归拢，相似照片会分组，方便一次处理。',
      links: [
        { phrase: '按周把照片收成卡片', hash: 'feature-week' },
        { phrase: '旅行按城市', hash: 'feature-places' },
        { phrase: '照片按主题归拢', hash: 'feature-memories' },
        { phrase: '相似照片会分组', hash: 'feature-cleanup' },
      ] satisfies FaqLink[],
    },
  },
  {
    id: 'screenshots-duplicates',
    en: {
      question: 'I have too many screenshots and duplicate photos. How do I clean them up in bulk?',
      answer: 'In Photos, open Collections, scroll to Utilities and tap Duplicates, then Select All and Merge. Photos keeps the best-quality copy and moves the rest to Recently Deleted, where they stay for 30 days before the space is freed. It only catches exact copies, so handle screenshots and near-duplicates separately, for example by opening Media Types > Screenshots and selecting them in one go. Recap’s Cleanup Assistant groups similar shots and keeps the best shot, so you can clear the rest together.',
      links: [{ phrase: 'Cleanup Assistant', hash: 'feature-cleanup' }] satisfies FaqLink[],
    },
    zh: {
      question: '相册里的截图和重复照片太多，怎么批量清理？',
      answer: '在“照片”App 的精选集里往下找到“实用工具”（部分系统显示为“更多项目”），打开“重复项目”，全选后点“合并”：系统保留质量最好的一张，其余进入“最近删除”，30 天后才真正释放空间。它只认完全相同的副本，截图和相似照片要另外处理，比如在“媒体类型”里选“截屏”一次性勾选。Recap 的“清理助手”会把相似照片分组、帮你留下最好一张，让你一次清掉其余的。',
      links: [{ phrase: '清理助手', hash: 'feature-cleanup' }] satisfies FaqLink[],
    },
  },
  {
    id: 'storage-full',
    en: {
      question: 'My iPhone or iCloud storage is still full after deleting photos. Why?',
      answer: 'First check whether the warning is about iPhone storage or iCloud storage. With iCloud Photos on, a photo deleted on one device is deleted on all of them, and it keeps using space in Recently Deleted for 30 days. Optimize iPhone Storage only keeps smaller copies on the phone; it doesn’t shrink iCloud. Check Settings > your name > iCloud > Storage, because backups and Messages can be the real culprit. Recap works with the library in Photos and does not upload or duplicate your photos or videos to iCloud or any server. Unfinished Weekly and Annual Rewind drafts can sync lightweight selection records through your own iCloud Drive when that is enabled for Recap.',
      links: [{ phrase: 'does not upload or duplicate your photos or videos to iCloud or any server', hash: 'privacy' }] satisfies FaqLink[],
    },
    zh: {
      question: 'iPhone 或 iCloud 空间满了，删了照片为什么还是满？',
      answer: '先分清是 iPhone 空间还是 iCloud 空间。开着“iCloud 照片”时，在任何一台设备上删除都会同步到所有设备，而且删除的照片在“最近删除”里留 30 天才释放空间；“优化 iPhone 储存空间”只是在手机上留小图，并不会缩小 iCloud。到“设置 > 你的姓名 > iCloud > 储存空间”看分类，备份和信息也可能占大头。Recap 直接使用“照片”里的相册，不会把照片或视频上传或再存一份到 iCloud 或任何服务器。若你为 Recap 开启了 iCloud 云盘，未完成的每周回顾和年度回顾草稿可以通过你自己的 iCloud 云盘同步轻量的选片记录。',
      links: [{ phrase: '不会把照片或视频上传或再存一份到 iCloud 或任何服务器', hash: 'privacy' }] satisfies FaqLink[],
    },
  },
  {
    id: 'memories-unwanted',
    en: {
      question: 'Apple Photos Memories keeps showing photos or people I don’t want to see. How do I stop it?',
      answer: 'Open a photo of the person, tap the info button and choose Don’t Feature This Person (or Feature This Person Less). You can also touch and hold a memory and tap Feature Less, or turn off Show Featured Content in Settings > Photos. These only change what is shown and don’t delete anything; use Hide to move photos out of sight. In Recap you subscribe by theme for Personal Memories (pets, sunsets, the sea), and it only sees the photos you allow, which can be just a few.',
      links: [{ phrase: 'Personal Memories', hash: 'feature-memories' }] satisfies FaqLink[],
    },
    zh: {
      question: '系统“回忆”总是推送我不想看的照片或人，怎么关掉？',
      answer: '打开有那个人的照片，点信息按钮，选“减少出现此人”或“不再出现此人”；也可以长按某条回忆选“减少出现”，或到“设置 > 照片”关闭“显示精选内容”。这些只改变显示，不会删除照片，想彻底移开要用“隐藏”。Recap 的“专属回忆”由你按主题订阅（如宠物、日落、大海），而且只读取你授权的照片，你可以只授权几张。',
      links: [{ phrase: '专属回忆', hash: 'feature-memories' }] satisfies FaqLink[],
    },
  },
  {
    id: 'photo-app-privacy',
    en: {
      question: 'Does a photo organizer app upload my photos? How can I tell if it’s safe?',
      answer: 'Giving an app photo access only means it can read them; whether it uploads anything depends on how it is built. In Settings > Privacy & Security > Photos you can limit it to Selected Photos, check the App Privacy section on its App Store page for “Data Not Collected”, and be wary of apps that demand an account or constant network access. Recap has no account, runs organizing, search and the assistant on your device, and has no Recap server that receives your photos; iCloud downloads, maps and place names use Apple’s services.',
      links: [
        { phrase: 'runs organizing, search and the assistant on your device', hash: 'privacy' },
        { phrase: 'has no Recap server that receives your photos', hash: 'privacy' },
      ] satisfies FaqLink[],
    },
    zh: {
      question: '照片整理 App 会上传我的照片吗？怎么判断安全？',
      answer: '授予相册权限只代表 App 能访问，是否上传取决于它的设计。可以在“设置 > 隐私与安全性 > 照片”里改成“所选照片”，看 App Store 页面“App 隐私”是否写着未收集数据，并留意它是否强制注册、必须联网。Recap 没有账号，整理、搜索和助手都在设备上运行，也没有接收照片的 Recap 服务器；iCloud 下载、地图和地名由 Apple 提供。',
      links: [
        { phrase: '整理、搜索和助手都在设备上运行', hash: 'privacy' },
        { phrase: '也没有接收照片的 Recap 服务器', hash: 'privacy' },
      ] satisfies FaqLink[],
    },
  },
  {
    id: 'find-old-photos',
    en: {
      question: 'How do I quickly get back to photos from several years ago?',
      answer: 'In the Photos tab switch to Years or Months to jump straight to a year. You can also combine what’s in the photo with a year in Search, or drag the scroll bar on the right, or pinch to zoom out and tap to zoom back in. Recap gives every week its own card, newest first, and tapping a week’s title shows the same week in past years.',
      links: [{ phrase: 'every week its own card', hash: 'feature-week' }] satisfies FaqLink[],
    },
    zh: {
      question: '怎么快速翻到几年前的老照片？',
      answer: '在“照片”标签里切到“年/月”视图，可以直接跳到某一年；也可以在搜索里把内容和年份组合起来找，或者拖动右侧滚动条、双指捏合缩小后再点按来快速跳转。Recap 把每一周收成一张卡片，最新的在最上面；点按某一周的标题，就能翻看往年的同一周。',
      links: [{ phrase: '每一周收成一张卡片', hash: 'feature-week' }] satisfies FaqLink[],
    },
  },
  {
    id: 'on-this-day',
    en: {
      question: 'How can I see photos from this day in past years (“On This Day”) on my iPhone?',
      answer: 'The most direct way is to type the date into Photos search (for example “September 26”). It lists photos taken on that date in different years, and may also include pictures with that date written in them; the date format can depend on your region. Recap looks back by week instead of by day: tap a week’s title to see the same week in past years and compare with this time last year.',
      links: [{ phrase: 'tap a week’s title', hash: 'feature-week' }] satisfies FaqLink[],
    },
    zh: {
      question: '怎么看往年同一天（去年今天）拍的照片？',
      answer: '最直接的办法是在“照片”的搜索里输入具体日期（如“9月26日”），会列出各年同一天的照片，也可能混入画面里带有该日期文字的图；日期格式有时受系统地区影响。Recap 按“周”而不是按“天”回看：点按某一周的标题，就能看到往年的同一周，方便对照去年这个时候在做什么。',
      links: [{ phrase: '点按某一周的标题', hash: 'feature-week' }] satisfies FaqLink[],
    },
  },
  {
    id: 'live-photo-wont-move',
    en: {
      question: 'Why doesn’t my Live Photo move when I post it to WeChat, Xiaohongshu or Instagram?',
      answer: 'Two common reasons: what you posted isn’t the original Live Photo (a screenshot or an edited export becomes a still), or the app’s Live/motion option isn’t switched on. For WeChat Moments, for example, the “Live” toggle on the edit screen has to be lit. Apps support motion differently and change often; when they don’t, you usually get a still, and converting to a short video first is the usual workaround. Recap can share a Live Photo straight to Instagram Stories, Threads and X.',
      links: [{ phrase: 'share a Live Photo straight to Instagram Stories, Threads and X', hash: 'share' }] satisfies FaqLink[],
    },
    zh: {
      question: 'Live Photo 发朋友圈、小红书、Instagram 为什么不会动？',
      answer: '常见原因有两个：发出去的不是原始 Live Photo（截图、编辑后导出的副本会变成静态图），或者没有打开 App 里的“实况/动态”选项。比如发朋友圈前要确认编辑页的“实况”开关是亮的；各 App 对动态照片的支持不同，也在不断更新，不支持时通常只显示静态图，可以先转成短视频再发。Recap 可以把 Live Photo 直接分享到 Instagram 快拍、Threads 和 X。',
      links: [{ phrase: '把 Live Photo 直接分享到 Instagram 快拍、Threads 和 X', hash: 'share' }] satisfies FaqLink[],
    },
  },
  {
    id: 'weekly-habit',
    en: {
      question: 'How do I build a habit of keeping my photo library tidy without a huge cleanup?',
      answer: 'Skip the big one-off project. Spend a couple of minutes a week on just that week’s photos: delete the obvious junk, heart the ones you love, leave the rest. You don’t need to catch up on the backlog; when you feel like it, pick one year or one trip. Recap’s weekly recap fits that rhythm: one card per week, a quick look on Sunday night, clear the similar shots, and see where you were this week last year.',
      links: [
        { phrase: 'weekly recap', hash: 'feature-week' },
        { phrase: 'clear the similar shots', hash: 'feature-cleanup' },
      ] satisfies FaqLink[],
    },
    zh: {
      question: '怎么养成定期整理相册的习惯，不用一次整理几万张？',
      answer: '别把整理当成一次性大工程：每周花两分钟左右，只看“这一周”拍的，删掉明显没用的，把喜欢的点收藏，其余不用动。积压的旧照片不必补课，想起来时挑一年或一次旅行处理就好。Recap 的每周回顾就是这个节奏：每周一张卡片，周日晚上翻一翻，顺手清掉相似照片，再看看去年同一周。',
      links: [
        { phrase: '每周回顾', hash: 'feature-week' },
        { phrase: '清掉相似照片', hash: 'feature-cleanup' },
      ] satisfies FaqLink[],
    },
  },
  {
    id: 'polaroid-frame',
    en: {
      question: 'How do I add a Polaroid-style frame and a caption to my iPhone photos?',
      answer: 'The built-in Photos editor has no dedicated Polaroid frame. People usually use a community “Polaroid frame” shortcut in the Shortcuts app or install a frame app, and add text with Markup in the Photos editor. Recap has Custom Prints built in to commemorate special events: several paper styles and tints, a line of text, the time and place on the back, watermarks you can switch off, and direct sharing to Instagram Stories, Threads and X.',
      links: [{ phrase: 'Custom Prints', hash: 'browse-print' }] satisfies FaqLink[],
    },
    zh: {
      question: '怎么给照片加拍立得边框和一句话，发朋友圈或小红书？',
      answer: '系统自带的编辑里没有专门的拍立得边框。常见做法是用“快捷指令”里社区分享的“加拍立得边框”捷径，或装一个边框 App；文字可以用“照片”编辑里的“标记”加。Recap 内置定制相纸，方便纪念特别事件：多种相纸样式和底色可选，写一句话，背面留下时间和地点，水印可开关，做好后可直接分享到 Instagram 快拍、Threads 和 X。',
      links: [{ phrase: '定制相纸', hash: 'browse-print' }] satisfies FaqLink[],
    },
  },
  {
    id: 'never-look-back',
    en: {
      question: 'I take lots of photos but never look at them again. How do I actually revisit them?',
      answer: 'Put them where you’ll run into them: a quick weekly look, a Photos widget on the Home Screen, or one small collection for a single trip or year instead of trying to tidy the whole library. Recap gathers trips by city, builds Memories from themes you pick (pets, sunsets, the sea), and can turn a week of photos into a fast-cut Rewind video.',
      links: [
        { phrase: 'gathers trips by city', hash: 'feature-places' },
        { phrase: 'Memories from themes you pick', hash: 'feature-memories' },
        { phrase: 'Rewind video', hash: 'browse-rewind' },
      ] satisfies FaqLink[],
    },
    zh: {
      question: '照片拍了一大堆却从来不回看，怎么才会真的翻出来看？',
      answer: '把照片放到你会碰到的地方：每周固定看一眼，用主屏幕“照片”小组件轮播，或者只挑一次旅行、一整年做成一个小合集，而不是想着整理完整个相册。Recap 把旅行按城市收好，按你选的主题（宠物、日落、大海）生成回忆，还能把一周的照片剪成快闪视频。',
      links: [
        { phrase: '把旅行按城市收好', hash: 'feature-places' },
        { phrase: '按你选的主题（宠物、日落、大海）生成回忆', hash: 'feature-memories' },
        { phrase: '快闪视频', hash: 'browse-rewind' },
      ] satisfies FaqLink[],
    },
  },
  {
    id: 'random-old-photos',
    en: {
      question: 'Is there a way to see random old photos so memories just resurface on their own?',
      answer: 'On iPhone you can use the Photos widget (Featured Photos or a chosen album) and Photo Shuffle for the Lock Screen, but the system decides what shows and when it refreshes, and many people want more control. Recap’s Photo Drift is built for this: open it, turn your iPhone sideways, and past memories float back into view without any scrolling.',
      links: [{ phrase: 'Photo Drift', hash: 'browse-random' }] satisfies FaqLink[],
    },
    zh: {
      question: '有没有办法随机看到旧照片，让回忆自己冒出来？',
      answer: '系统里可以用主屏幕“照片”小组件（选精选照片或某个相簿）和锁屏壁纸的“照片随机”来轮流显示旧照片，不过轮播内容和刷新时机由系统决定，不少人想自己控制。Recap 的“照片漂流”是专门为此做的：打开后把手机横过来，让往日回忆像漂浮一样重新浮现在眼前，不用自己翻找。',
      links: [{ phrase: '照片漂流', hash: 'browse-random' }] satisfies FaqLink[],
    },
  },
  {
    id: 'annual-photo-recap',
    en: {
      question: 'How do I make a 2026 photo year-in-review video on my iPhone?',
      answer: 'Apple Photos has no separate year-end recap, but it does make Memories automatically. For a longer walkthrough, see the Apple Photos year in review guide. To make your own 2026 year in review, Recap 2026 appears on Home every December 1 to January 31: pick 4 to 24 photos month by month, watch your full-screen slideshow and archive grid, and export unlimited flash videos straight on your iPhone (free with a small watermark, or watermark-free in 3:4 and 16:9 with Pro).',
      links: [
        { phrase: 'Apple Photos year in review guide', page: 'apple-photos-year-in-review' },
        { phrase: 'Recap 2026', page: 'annual-rewind' },
        { phrase: 'flash videos', hash: 'browse-rewind' },
      ] satisfies FaqLink[],
    },
    zh: {
      question: '怎么在 iPhone 上把 2026 年的照片做成年度回顾快闪视频？',
      answer: '系统「照片」没有单独的年度回顾，只有自动生成的「回忆」，而且是自动挑的，不一定是你想留下的那几张。想自己挑，可以用 Recap 2026 年度回顾：每年 12 月 1 日到次年 1 月 31 日，它会出现在主页。你按月份挑 4 至 24 张照片，做成全屏幻灯片和档案宫格，再在手机上导出快闪视频。免费导出带水印；Pro 可以去掉水印，并使用 3:4、16:9 比例和慢/快速度。',
      links: [
        { phrase: 'Recap 2026', page: 'annual-rewind' },
        { phrase: '快闪视频', hash: 'browse-rewind' },
      ] satisfies FaqLink[],
    },
  },
  {
    id: 'year-in-review-privacy',
    en: {
      question: 'Can I create a yearly photo recap without uploading my photos to the cloud?',
      answer: 'Yes. Many year-in-review web tools and template apps require an account and upload your photos to render a video on their servers. Recap has no account and no Recap photo server—Annual Rewind selects photos, plays your full-screen slideshow, and renders the exported flash video completely on-device, and saved years stay in your library after January 31.',
      links: [
        { phrase: 'no Recap photo server', hash: 'privacy' },
        { phrase: 'Annual Rewind', page: 'annual-rewind' },
      ] satisfies FaqLink[],
    },
    zh: {
      question: '不想把照片上传到云端，怎么做年度照片总结？',
      answer: '不少在线年度总结要你注册账号，再把照片传上去。Recap 不用注册，也没有接收照片的服务器。年度回顾的选片、播放和导出都在你的 iPhone 上完成。2 月 1 日之后，已经做好的年份还留在主页的合集里。',
      links: [
        { phrase: '没有接收照片的服务器', hash: 'privacy' },
        { phrase: '年度回顾', page: 'annual-rewind' },
      ] satisfies FaqLink[],
    },
  },
] as const;

export type FaqId = (typeof faqCatalog)[number]['id'];

/** Homepage `#faq` shows only these six, in this order. The dedicated FAQ page lists the full set. */
export const homeFaqIds = [
  'organize-thousands',
  'screenshots-duplicates',
  'photo-app-privacy',
  'on-this-day',
  'polaroid-frame',
  'random-old-photos',
] as const satisfies readonly FaqId[];

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  answerHtml: string;
};

function localize(entry: (typeof faqCatalog)[number], locale: Locale): FaqItem {
  const copy = entry[locale];
  return {
    id: entry.id,
    question: copy.question,
    answer: copy.answer,
    answerHtml: linkFaqAnswer(
      copy.answer,
      copy.links.map((link: FaqLink) => ({
        phrase: link.phrase,
        href: link.page ? `${localPath(locale, link.page)}${link.hash ? `#${link.hash}` : ''}` : `${localPath(locale)}#${link.hash}`,
      })),
    ),
  };
}

/** All 14 published Q&As, in draft order. */
export function faqItems(locale: Locale): FaqItem[] {
  return faqCatalog.map((entry) => localize(entry, locale));
}

/** The six homepage FAQs, in the homepage priority order. */
export function homeFaqItems(locale: Locale): FaqItem[] {
  return homeFaqIds.map((id) => {
    const entry = faqCatalog.find((item) => item.id === id);
    if (!entry) throw new Error(`Unknown homepage FAQ id: ${id}`);
    return localize(entry, locale);
  });
}
