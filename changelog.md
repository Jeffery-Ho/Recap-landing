# Changelog

## 2027-01-01

- 新增英文编辑型指南页 `/apple-photos-year-in-review/`，承接 Apple Photos 有无 2026 Year in Review / Wrapped 以及如何在 iPhone 上自制年度回顾的问答与教程意图，并导流至 `/annual-rewind/` 与 App Store。未改 `/annual-rewind/` 的 title、meta description、H1 与正文，也未改 `/zh/annual-rewind/`。
  - 开篇直接回答系统「照片」会生成 Memories 与年份浏览，但没有可自定义的 2026 Wrapped / Year in Review recap video；对比系统 Memories、Year view、手动相册幻灯片，并给出 Recap 2026 四步自制流程（4–24 张、全屏幻灯片、档案宫格、可导出快闪视频）。
  - 英文-only：canonical 自引用；`hreflang` 仅 `en` 与 `x-default`，不输出指向 404 的 `zh-CN`；页脚中文切换到 `/zh/`；sitemap 只收录英文 URL。
  - JSON-LD：`Article` + `HowTo` + `FAQPage` + `BreadcrumbList`。`/faq/` 的英文年度回顾答案增加指向本指南的上下文内链。
  - 产品口径仅使用已核实事实：12/1–1/31 且该年至少 4 张带日期照片、免费档 $0 无限导出带水印、Pro Yearly $9.99/年与 Absolute Lifetime $19.99、不提月付、100% 本地处理、iOS 18.6+。
  - sitemap / JSON-LD `lastmod` 更新为 `2027-01-01`。验证：`npm run check`（0 错误、2 条既有 CircleHelp hint）、`npm run build`（18 页）、`npm run verify`（17 静态路由、606 内部链接；含指南 title/description/canonical、仅 `en`/`x-default` hreflang、Article/HowTo/FAQPage/BreadcrumbList、sitemap 无中文对应 URL、`/faq/` 英文内链、年度回顾 title/H1/description 未改）。浏览器在 `http://127.0.0.1:4321` 点击核对桌面 1280px 指南页 FAQ 展开、Annual Rewind 与 FAQ 内链、App Store 活动 CTA、页脚中文切到 `/zh/`；390px 下无页面横向溢出。

## 2026-12-30

- 按 Recap 1.0.3 iCloud 云盘回顾草稿同步（commit `8bf2bef`）校正官网隐私与产品口径（`src/data/legal.ts`、`src/data/faq.ts`、`src/data/site.ts`、`src/data/seo.ts`、`public/llms.txt`、`astro.config.mjs`、`scripts/verify-build.mjs`）：
  - **隐私政策**（`/privacy/`、`/zh/privacy/`）：第 2 节注明开启 iCloud 云盘时回顾草稿也会同步；第 8 节删除「不提供自建跨设备云同步」，改为说明 Apple iCloud Drive（非 CloudKit、非 Recap 服务器）同步每周/年度回顾轻量草稿（`Documents/Rewind Drafts/<key>.json`、`PHCloudIdentifier`、`place`、`isRemoved`），原片不离开 Apple 照片；第 9 节说明卸载 App 后 iCloud 中的草稿仍保留直至用户自行删除；第 10 节补充关闭 iCloud 云盘、App 内删除草稿与从 iCloud 储存空间移除文件的方式。最后更新日期改为 2026-12-30。
  - **FAQ**：收窄「自己没有云同步」表述，改为 Recap 不会把照片/视频上传或再存一份到 iCloud 或任何服务器，并简要说明未完成回顾草稿可通过用户自己的 iCloud 云盘同步轻量选片记录；FAQPage JSON-LD 随 `faq.ts` 同步。
  - **首页**：将「nothing leaves your device / everything stays on your phone」及中文「任何东西传出去 / 一切都在手机本地」收窄为照片和视频不会上传到任何 Recap 服务器。
  - sitemap / JSON-LD `lastmod` 更新为 `2026-12-30`。
  - 验证：`npm run check`（0 错误、2 条既有 CircleHelp hint）、`npm run build`（17 页）、`npm run verify`（16 静态路由、572 内部链接；含隐私政策日期、iCloud Drive 草稿路径、FAQ 收窄口径与首页不再使用 “nothing leaves your device”）。浏览器在 `http://127.0.0.1:4321` 核对中英隐私政策第 2/8/9/10 节、FAQ 储存问题与首页隐私区文案。

## 2026-12-25

- 年度回顾专题页 SEO 与转化优化（A1–A4，`src/data/annual-rewind.ts`、`src/data/faq.ts`、`src/data/site.ts`、`src/data/seo.ts`、`src/components/BetaButton.astro`、`src/components/AnnualRewindPage.astro`、`src/layouts/Base.astro`、`astro.config.mjs`、`scripts/verify-build.mjs`）：
  - **A1**：`/annual-rewind/` 与 `/zh/annual-rewind/` 的 FAQ 顶部新增「Does Apple Photos do a year in review?」/「苹果相册有年度回顾吗？」，可见问答与 `FAQPage` JSON-LD 同步为 6 条。
  - **A2**：仅更新两页 `meta description` / OG / Twitter / WebPage / Article 描述，直接回答苹果相册有无年度回顾；`<title>` 保持 PR #8 的 Recap 2026 标题不变。
  - **A3**：`/faq/` 与 `/zh/faq/` 的年度回顾答案改为先回答系统「照片」没有单独年度回顾、只有自动 Memories /「回忆」，再过渡到 Recap 2026；JSON-LD 随 `faq.ts` 同步。
  - **A4**：年度回顾页 3 个下载按钮（顶栏、页头、页尾）在活动结束前（2027-01-16 23:30 UTC+8）指向 `https://apps.apple.com/app/id6806902034?eventid=6846076375`；首页等其他页面仍用普通 App Store 链接。
  - sitemap / JSON-LD `lastmod` 更新为 `2026-12-25`。
  - 验证：`npm run check`（0 错误、2 条既有 CircleHelp hint）、`npm run build`（17 页）、`npm run verify`（16 静态路由、572 内部链接；含 6 条年度回顾 FAQ、Apple Photos 描述、FAQ 页开场答案、活动 CTA）。浏览器在 `http://127.0.0.1:4321` 点击核对中英年度回顾 FAQ 展开、3 个活动下载按钮、FAQ 页年度回顾答案与内链，以及首页仍指向普通 App Store 链接；1280px 与 390px 下 FAQ 展开无横向溢出。

## 2026-12-23

- 按 zh-humanizer-literary 文案（`zh-copy-v2.md`）更新中文年度回顾页、中文首页 Recap 2026 正文内链，以及 FAQ 中 `annual-photo-recap` / `year-in-review-privacy` 两条中文答案。H1 现为单行「把这一年，做成你的 Recap 2026。」（`Recap 2026` 前有空格）。未改英文文案、价格、配额或功能。同步中文 JSON-LD / OG / `llms-full.txt`。标题字体子集补「来」「候」「能」。
- 技术可发现性：修正 sitemap `lastmod` 与 JSON-LD 不一致（`astro.config.mjs` 此前仍写 `2026-12-20`）、为年度回顾页生成独立 1200×630 OG/Twitter 图（来自既有 onboarding 海报）、全站补 Apple Smart App Banner（`app-id=6806902034`；Smart App Banner 无文档化的 in-app event / `ppid` 字段，故不把活动 6846076375 写进 banner）、顶栏增加既有 `navLabel` 内链、中文年度回顾页预载标题字体、IndexNow 公钥文件就绪（不主动 ping）、Article JSON-LD 补 `url`。
- 验证：`npm run check`（0 错误、2 条既有 CircleHelp hint）、`npm run build`（17 页）、`npm run verify`（16 静态路由、572 内部链接）。浏览器在 `http://127.0.0.1:4321/zh/annual-rewind/` 核对桌面 1440px 单行 H1 与导语、375px 自动换行无溢出，并点击中文首页 Recap 2026 正文内链进入年度回顾页。

- 围绕搜索词「Recap 2026」加强既有年度回顾专题页，不另开竞争页（`src/data/annual-rewind.ts`、`src/data/site.ts`、`src/components/sections/Browse.astro`、`src/data/faq.ts`、`src/data/seo.ts`、`src/data/llms.ts`、`public/llms.txt`、`scripts/verify-build.mjs`）：
  - **英文**：标题改为 `Recap 2026: Photo Year in Review on iPhone — Annual Rewind`，H1 改为 `Your Recap 2026, made on your iPhone.`，导语、制作步骤标题、开放时间与 FAQ 自然写入连续短语 Recap 2026，并补上 `2026 recap` / `2026 photo recap` 关键词。
  - **中文**：标题为 `Recap 2026 年度回顾：iPhone 年度照片回顾与快闪视频`，H1 为 `把这一年，做成你的 Recap 2026。`，导语、四步、开放时间与 FAQ 将 Recap 2026 作为品牌短语与「年度回顾」并列。
  - **首页内链**：在 Explore / 发现章节导语下增加正文链接，锚文本为 Recap 2026，分别指向 `/annual-rewind/` 与 `/zh/annual-rewind/`，不改动首屏产品文案。
  - **GEO / 结构化数据**：`Article` headline、keywords、`WebPage` name、Open Graph title、`/llms.txt` 与 `/llms-full.txt` 与可见文案对齐，sitemap `lastmod` 更新为 `2026-12-23`。
  - 验证：`npm run check`（0 错误、2 条既有 CircleHelp hint）、`npm run build`（17 页）与 `npm run verify`（16 静态路由、540 内部链接及 Recap 2026 标题/H1/导语/JSON-LD/OG/llms 与首页正文内链断言）全部通过。浏览器在 `http://127.0.0.1:4321` 核对英文/中文首页（1440px）点击 Recap 2026 正文链接进入年度回顾页，并核对窄屏 375px 英文首页链接与年度回顾 H1 无溢出，以及 `/faq/` 答案内链。

## 2026-12-21

- 参照 Tweed 编辑型博客专题页结构重构并升级年度回顾双语专题页（`/annual-rewind/` 与 `/zh/annual-rewind/`），并配齐多组图文内容（`src/data/annual-rewind.ts`、`src/components/AnnualRewindPage.astro`、`src/styles/global.css`、`src/data/seo.ts`、`scripts/verify-build.mjs`）：
  - **编辑型博客信息架构**：改为居中文章头（面包屑、双行主标题、导语、App Store 下载按钮）、宽幅主视觉舞台、版本与发布日期元信息条（核心要点仅保留在 `/llms-full.txt` 供 GEO 检索，不在页面展示），正文按「为什么 → 怎么用 → 开放时间 → 权益」顺序组织，去除全文重复语义的导语、小节副文案与复述式图注，搭配竖屏手机展示舞台、森林绿顶线引用块、破格权益对比表、5 条原生 FAQ 手风琴、极简单行延伸阅读列表及无框居中收尾转化区（标题展示 App 副标题 `aso.subtitle`）；严格忠实于 Recap `1.0.2` 年度回顾真实功能与 App Store 正式下载口径。
  - **实机录屏与模拟器原生截图**：顶部主视觉采用从 `Recap/Exports` 剪辑转码的 16:9 双语 App 录屏演示（`public/onboarding/annual-rewind-{en,zh}.mp4` 及对应封面 `.jpg`，去掉尾部落版并按视口自动循环静音播放）；正文 5 张双语配图全部基于模拟器截取的原生 Retina 画面（`src/assets/annual-rewind/rewind-{picker,archive,home-card,export,export-free}-{en,zh}.webp`，分别对应按月选片、3×3 档案宫格、2 月 1 日后已过期常驻主页「年度回顾」合集区 2026/2025 卡片，以及「免费版 vs Recap Pro」小节中免费版带 `Recap` 水印与 Recap Pro 无水印的快闪视频导出并排对比图），第一部分三个核心优势改为纵向分段独立阐述，全部通过 `astro:assets` `<Image>` 渲染并适配浅/深色主题与 375px 移动端无溢出。
  - **中文标题字体与排版规范**：重新生成覆盖全站与年度回顾页全部 231 个标题汉字的 `Noto Serif SC` `500` 子集（`src/assets/fonts/noto-serif-sc-500.woff2`，43.9 KB，同步 `src/styles/zh-title-font.css` `unicode-range`）；将 `.journal-section h2` 与 `.journal-quote` 纳入 `Noto Serif SC` `500` 体系，修正中文标题字距/行高并取消中文引用块的伪斜体（`font-style: normal`）。
  - **结构化数据与校验**：为年度回顾专题页补充 `Article` JSON-LD（与既有 `BreadcrumbList`、`HowTo`、`FAQPage` 并存），同步更新 `SITEMAP_LASTMOD` 至 `2026-12-21`，并在 `scripts/verify-build.mjs` 增加 `Article` 与响应式配图断言。验证：`npm run check`（0 错误、0 警告）、`npm run build`（17 页）与 `npm run verify`（16 静态路由、540 内部链接）全部通过；未在真实浏览器中进行截图复核。

- 官网安装与下载口径统一切换为 App Store 正式下载（`https://apps.apple.com/app/id6806902034`），不再强化 TestFlight（`src/data/site.ts`、`src/data/annual-rewind.ts`、`src/data/seo.ts`、`src/data/llms.ts`、`src/components/BetaButton.astro`、`src/components/sections/Hero.astro`、`src/components/sections/Pricing.astro`、`src/components/ContactPage.astro`、`src/layouts/Base.astro`、`public/llms.txt`、`scripts/verify-build.mjs`、`scripts/check-release.mjs`、`.env.example`）：全站导航、首屏、定价卡片、安装区、年度回顾专题页及联系页 CTA 统一指向 `site.appStoreUrl`（环境变量 `PUBLIC_APP_STORE_URL`），按钮与安装步骤更新为中英文 App Store 下载口径（「App Store 下载」/ `Download on App Store`），同步更新 `SoftwareApplication.downloadUrl` / `installUrl`、`/llms.txt` 与 `/llms-full.txt`；法律条款页（`src/data/legal.ts`）中的 TestFlight 条款说明保持原样。验证：`npm run check`（0 错误、0 警告）、`npm run build`（17 页）与 `npm run verify`（16 静态路由、536 内部链接及 App Store CTA 校验）全部通过。

## 2026-12-20

- 围绕「年度回顾（Annual Rewind）」推进官网 SEO 与 GEO 优化（`src/data/annual-rewind.ts`、`src/components/AnnualRewindPage.astro`、`src/pages/annual-rewind.astro`、`src/pages/zh/annual-rewind.astro`、`src/data/releases.ts`、`src/data/faq.ts`、`src/data/seo.ts`、`src/data/llms.ts`、`src/layouts/Base.astro`、`src/styles/global.css`、`astro.config.mjs`、`public/llms.txt`、`scripts/verify-build.mjs`）：
  - **新增年度回顾双语专题页**：上线 `/annual-rewind/` 与 `/zh/annual-rewind/`，承接 12 月–1 月「2026 年度照片回顾 / iPhone year in review photos / 年度快闪视频」搜索与 AI 检索意图；完整呈现 12/1–1/31 时间窗口、按月选 4–24 张照片流程、全屏幻灯片与档案宫格、100% 本地隐私优势、免费版 vs Pro/Absolute 权益对比及 5 条年度回顾专属问答，并在全站页脚「产品 / Product」栏增加直达入口。
  - **结构化数据与 Sitemap**：为年度回顾专题页输出 `BreadcrumbList`、`HowTo`（4 步流程）与 `FAQPage`（5 条问答）JSON-LD；在 `src/data/faq.ts` 新增 2 条年度回顾高意图 FAQ（总计 14 条，支持内链至 `/annual-rewind/` 与首页锚点）；将 `/annual-rewind/` 与 `/zh/annual-rewind/` 纳入 `/sitemap.xml`（含 `en`/`zh-CN`/`x-default` `hreflang`）并更新 `lastmod` 至 `2026-12-20`。
  - **同步 `v1.0.2` 更新日志与 GEO 文档**：在 `src/data/releases.ts` 同步 `1.0.2`（年度回顾、视频支持、主页改版、专属回忆、照片漂流、月度图库与 Siri 助手），同步更新 `SoftwareApplication.softwareVersion`；在 `public/llms.txt` 与 `src/data/llms.ts`（`/llms-full.txt`）补齐年度回顾完整事实、规则、对比表与专题页链接。
  - 验证：`npm run check`（0 错误、0 警告）、`npm run build`（17 页）与 `npm run verify`（16 静态路由、536 内部链接及新增年度回顾 JSON-LD/FAQ/LLMs 校验）全部通过；未在浏览器中做视觉截图复核。

## 2026-12-18

- Recap 1.0.2 已上架 App Store：官网中英文下载主入口改为 App Store（`https://apps.apple.com/app/id6806902034`），覆盖导航、首屏徽标与主按钮、定价卡片、安装区；TestFlight（`https://testflight.apple.com/join/zhd3PaV4`）保留为次要入口，文案为 “Want early access to new features” / 「想抢先体验新功能」。结构化数据 `downloadUrl`/`installUrl` 与 `llms.txt` 安装说明同步指向 App Store。验证：`npm run check`（0 错误、2 条既有 CircleHelp hint）、`npm run build`（15 页）、`npm run verify`（14 静态路由、460 内部链接），并在浏览器点击核对英文/中文首页（1440px）与英文窄屏（375px）的 App Store 主按钮、TestFlight 次要链接、定价 CTA 与页脚 `#install`。

## 2026-12-17

- 同步新版中英文 App Store ASO 标题、副标题与 100 字符关键词方案（`src/data/site.ts`、`docs/aso.md`、`docs/store-listings.md`、`public/llms.txt`、`scripts/og-images.mjs`）：英文更新为 `Recap: Weekly Photo Organizer` / `Memories, Cleaner & Frames`，中文更新为 `Recap：相册整理、照片清理与每周回顾` / `每周照片、相似清理与拍立得相框`，补充 `en-US`、`es-MX`、`zh-Hans`、`zh-Hant` 100 字符关键词字段，并重新生成 `public/og-home.jpg` 与 `public/og-home-zh.jpg`。验证：`node scripts/og-images.mjs`、目视核对两张分享图无溢出、`npm run check`、`npm run build`、`npm run verify` 全部通过。

- 官网 SEO 与 GEO 优化（`src/data/site.ts`、`src/data/seo.ts`、`src/data/llms.ts`、`src/layouts/Base.astro`、`src/components/ContactPage.astro`、`astro.config.mjs`、`public/llms.txt`、`public/robots.txt`、`public/_headers`、`docs/store-listings.md`、`scripts/verify-build.mjs`）：
  - **SEO**：将中英文首页 `meta description` 扩展为完整卖点摘要（EN 153 字符 / ZH 75 字符），优化 FAQ、更新日志与联系页的 `<title>` 和描述并统一分隔符；为所有子页面补充 `BreadcrumbList` 结构化数据，补全 `SoftwareApplication` 的 `featureList`（含 Free 与 Pro/Absolute 全部核心功能）、`applicationSubCategory`、`inLanguage`、`author`、`releaseNotes`、`softwareHelp`、`dateModified` 与 `offers.availability`；更新 sitemap `lastmod` 至 `2026-12-17`，为 `/llms.txt`、`/llms-full.txt` 和 `/sitemap.xml` 增加缓存与类型响应头。
  - **GEO**：修复 `public/llms.txt`、`src/data/llms.ts` 与 `docs/store-listings.md` 中免费版/Pro/Absolute 权益与最新定价表的口径漂移；在 `llms.txt` 增补 `Quick Facts` 与 `Best For & How Recap Differs from Apple Photos` 对比块；在 `llms-full.txt` 补全生活场景、iPhone Duo 形态与「日常相册 vs Recap」对比；在 `<head>` 添加 `llms.txt` / `llms-full.txt` 自动发现链接并在 `robots.txt` 补齐主流 AI 检索爬虫声明。
  - 验证：`npm run check`（0 错误、0 警告）、`npm run build`（15 页）与 `npm run verify`（14 静态路由、462 内部链接及新增 SEO/GEO 校验）全部通过。

## 2026-12-13

- 同步 App 付费墙最新设计与 Linger 风格文案到官网定价区（`src/styles/tokens.css`、`src/data/site.ts`、`src/components/sections/Pricing.astro`、`src/styles/global.css`）：将 `--absolute-*` 配色 token 更新为森林绿体系并减轻卡片与 CTA 阴影；更新中英文免费/年付/终身权益与按钮文案（如「让记忆更珍贵，让相册更轻松」「去留随心，清理不设限」「开启 Recap Pro」「解锁 Recap Absolute」，同步免费版清理每日 45 张、回忆每月 3 张、漂流默认样式等最新分层）；在定价区展开「日常相册 vs 在 Recap 里」错位双卡对比模块（支持暗色模式与移动端堆叠）。验证：`npm run check`（0 错误、0 警告）、`npm run build`（15 页）与 `npm run verify`（14 静态路由、462 内部链接）全部通过。

## 2026-12-10

- 统一英文首页的 Open Graph 与 Twitter 分享图为完整首屏，方形图片使用摘要卡片。验证：npm run check、npm run build、npm run verify。

- 默认英文首页的 Open Graph 分享图改为完整首屏截图，为 Notion 等近方形卡片留出裁切余量。验证：`npm run check`、`npm run build`、`npm run verify`，并核对卡片尺寸下的画面。

## 2026-12-08

- ASO / SEO 副标题与商店文案：新增 `docs/store-listings.md`（参照哥飞 SEO 建议与 Polaris 商店实践整理中英文 App Store 宣传文本、长描述、Free/Absolute 区别与 FAQ）；更新中英文副标题为 `每周照片、相似清理与拍立得相框` / `Auto Photo Organizer & Frames`，同步更新 `docs/aso.md`、`src/data/site.ts`（`aso.subtitle`、首页 `<title>`、`ogImageAlt`）、`public/llms.txt`、`scripts/og-images.mjs` 并重新生成 `public/og-home.jpg` 与 `public/og-home-zh.jpg`。验证：`node scripts/og-images.mjs`、`npm run check`（0 错误、0 警告）、`npm run build`（15 页）与 `npm run verify`（14 静态路由、410 内部链接）全部通过，目视核对两张新分享图无溢出。

- 技术 SEO 可逆修复：定价卡片 CTA 改为直达与主导航相同的 TestFlight 邀请链接（按钮文案不变）；去掉 `@astrojs/sitemap` 生成的 `sitemap-index.xml` / `sitemap-0.xml`，只保留含 14 条中英文 URL 与 `hreflang`（含 `x-default`）的 `/sitemap.xml`，并为旧索引地址加 301；FAQ 答案在不改写正文的前提下为对应首页功能锚点加上描述性内链。验证：`npm run check`、`npm run build`、`npm run verify`。

- 更新官网五大核心功能文案及 `public/llms.txt`（`src/data/site.ts`、`src/data/faq.ts`、`public/llms.txt`）：统一中文功能命名与副标题定位——每周回顾（你的回忆一周又一周）、专属回忆（按主题订阅）、清理助手（留下最好一张）、照片漂流（浮现往日回忆）、定制相纸（纪念特别事件），同步更新功能画廊、浏览方式、分享区、iPhone Duo 形态说明、定价权益列表、FAQ 与英文对应文案。验证：`npm run check`、`npm run build` 与 `npm run verify` 全部通过。

- 参照 polaris-landing FAQ 信息架构，新增中英文独立 FAQ 页（`/faq/`、`/zh/faq/`），收录已定稿的 12 条用户问题；首页 `#faq` 只展示 6 条优先问题并加上「See all FAQs」/「查看全部常见问题」入口。FAQPage JSON-LD 首页只含这 6 条，FAQ 页含全部 12 条；页脚、导航、联系页、sitemap 与 `llms.txt` / `llms-full.txt` 同步指向 FAQ 页。验证：`npm run check`（0 错误）、`npm run build`（15 页）与 `npm run verify`（14 静态路由、410 内部链接）通过；浏览器核对英文首页 6 条 + See all FAQs 进入 `/faq/`（12 条）、中文 `/zh/faq/`、联系页 Common questions，以及 375px 下 accordion 与无横向溢出。

## 2026-12-07

- 参照 Polaris 官网规范，在联系我们页面「获取帮助 / Get help」分组新增 Discord 社区入口（`https://discord.gg/qfrsH3gjD6`，中英文，外链不显示右侧地址，配品牌图标），同步写入联系页 meta description 与 `Organization` 结构化数据的 `sameAs`（`src/data/site.ts`、`src/components/ContactPage.astro`、`src/data/seo.ts`）。验证：`npm run check`（0 错误、0 警告）、`npm run build`（13 页）与 `npm run verify` 全部通过。

- 补齐三大功能章节的 `.section-kicker` 徽标展示（`src/components/sections/How.astro`、`Browse.astro`、`Share.astro`），对齐 SEO/ASO 关键词结构：中文依次显示「整理」「发现」「分享」，英文依次显示 `Organize`、`Explore`、`Share`，并同步更新 `scripts/verify-build.mjs` 校验。验证：`npm run check`（0 错误、0 警告）、`npm run build`（13 页）与 `npm run verify` 全部通过。

- 移除清理演示胶囊中的具体主题名称（`门口的猫`、`冲绳帆船` / `Doorstep cats`、`Sabani sail`），仅保留相似照片数量（`6 张相似照片`、`4 张相似照片` / `6 similar photos`、`4 similar photos`），避免误导用户以为清理功能支持细粒度主题识别（`src/data/site.ts`）。验证：`npm run check`（0 错误、0 警告）、`npm run build`（13 页）与 `npm run verify` 全部通过。

## 2026-12-05

- 调整中英文定价卡片权益列表结构（`src/data/site.ts`、`src/components/sections/Pricing.astro`、`src/data/llms.ts`、`src/styles/global.css`）：移除定价区标题下方导语与卡片 plan 名称下方的描述小字，并同步调整 `subgrid` 行轨道为 5 行；年付与终身卡片改为完整列出全部基础功能，并对付费专属及升级项（快闪视频支持导出多种格式、分享卡片与更多模板、回忆、漂流模式、Live Photo 分享）做文字与图标高亮并附加 `Pro` 标识；同步更新 FAQ 会员说明与 `public/llms.txt`。验证：`npm run check`（0 错误、0 警告）、`npm run build`（13 页）与 `npm run verify` 全部通过。

- 价格卡片（`src/styles/global.css` 的 `.pricing-grid` / `.price-card`）改用 CSS `subgrid`（`grid-template-rows: subgrid`），让桌面端三列价格卡片的标题、描述、价格数字、说明、分割线与功能列表以及底部按钮逐行水平对齐；窄屏（`<= 860px`）回退为纵向 flex 卡片并保留 `20px` 间距。验证：`npm run check`（0 错误、0 警告）、`npm run build`（13 页）与 `npm run verify` 全部通过。

- 将官网中英文相纸描述及 `public/llms.txt` 中的「四种相纸 / four paper styles / Four papers」统一调整为不限定数量的「多种相纸 / multiple paper styles / Multiple papers」，并移除分享区相纸模板卡片标题下方的小字说明（`src/components/sections/Share.astro`、`src/data/site.ts`、`src/data/llms.ts`、`public/llms.txt`）。验证：`npm run check`（0 错误、0 警告）、`npm run build`（13 页）与 `npm run verify` 全部通过。

- 客厅图改用 iPhone 17 模拟器上 Recap 的原生「宠物好友」详情页截图，保留全宽封面、日期、张数和瀑布流，使用六张已署名的 Unsplash 演示照片。复盘图移除笔记本和笔，热茶改为冰咖啡。卧室图移除水杯和叶子。同步更新中英文替代文字。通过 `npm run check`、`npm run build` 和 `npm run verify`，并目视核对三张成图。

- 更新客厅图的「宠物好友」照片墙，用六张不同的 Unsplash 照片作合成参考，加入新生儿和幼童与猫狗相处的画面。同步更新中英文替代文字，并在照片来源页注明摄影师。通过 `npm run check`、`npm run build` 与 `npm run verify`，逐格目视检查手机画面。

- 更新首页四张生活场景图的 Recap 屏幕。客厅显示「宠物好友」照片墙，机舱显示展开的 iPhone Duo 上的京都照片详情与地图，窗边显示 iPhone 主页，夜间书桌显示合上后的 iPhone Duo 外屏主页。同步更新中英文图片替代文字。通过 `npm run check`、`npm run build` 和 `npm run verify`，并在本地浏览器核对英文页面的四张图与中文页面的加载状态。

## 2026-12-05

- 参考 `readmate.app/zh-hans` 升级中文标题字体与字重层级（`src/styles/zh-title-font.css`、`src/styles/global.css`）：重新生成覆盖当前中文页全部 204 个标题汉字的 `Noto Serif SC` `500` 子集（`noto-serif-sc-500.woff2`，38.1 KB），并新增 Hero 主标题专用 `700`（Bold）子集（`noto-serif-sc-700.woff2`，2.4 KB）；将 `.bento-title`、`.duo-postures-title`、`.iphone-home-title` 纳入 `Noto Serif SC` 范围，Hero 主标题设为 `700` 字重、区块标题保持 `500` 字重并采用 `-0.02em` 微收紧字距。验证：`npm run check`（0 错误、0 警告）、`npm run build`（13 页构建完成）与 `npm run verify`（含中文标题字体大小与预加载校验）全部通过。

- 将中文「整理方案」眉标简化为「整理」（`sections/How.astro`、`scripts/verify-build.mjs`），并将「Recap 助手」从整理 carousel 移至年度统计章节（`sections/Heatmap.astro`，`#stats`）下方以双卡成组呈现，统一中英文标题为「这一年，看得见，也找得到。」/ “A year of your days, seen and searchable.”，同步更新 `site.ts` 与 `llms.ts`；同时修正 `Rewind / 快闪视频` 文案为针对过往某一周。验证：`npm run check`（0 错误、0 警告）、`npm run build`（13 页构建完成）与 `npm run verify`（12 路由、362 链接校验）全部通过。

- 移除功能展示区中的专属付费标注（`How` 的「回忆」与 `Browse` 的「漂流模式」移除 `Absolute 功能` / `Part of Absolute` 提示，同步清理 `src/data/site.ts`、`src/components/sections/Browse.astro` 与 `src/data/llms.ts`），付费权益说明统一保留在定价区与常见问题中。验证：`npm run check`（0 错误、0 警告）、`npm run build`（13 页构建完成）与 `npm run verify`（12 路由、362 链接校验）全部通过。

## 2026-12-04

- 首屏之后新增「四大生活场景」2×2 全实拍画报区块（`sections/Scenarios.astro`，中英文，主标题「珍藏每一个瞬间」/ “Cherish every moment.”），覆盖飞行回顾、家庭相册（家人、孩子与宠物随时翻看）、每周复盘与隐私记录四张场景图（`scene-flight-v3.jpg`、`scene-family-v3.jpg`、`scene-weekly-v3.jpg`、`scene-privacy-v3.jpg`），照片保持无角标纯净画面；同步将「桌面/床头相框」与「旅途/纪念日留念」融入下方 `Browse`（发现）与 `Share`（分享）章节文案，并将 `Devices` 下移至年度热力图之后。验证：`npm run check`（0 错误、0 警告）、`npm run build`（13 页构建完成）与 `npm run verify`（12 路由、362 链接、响应式图片与唯一性校验）全部通过；已在内置浏览器刷新预览 `http://127.0.0.1:4321/zh/`（1440×900），确认四张 `-v3.jpg` 新图无 badge 正常加载且文案同步显示。

- 功能 carousel（`[data-feature-gallery]`，覆盖整理方案与发现两节）改为加载/刷新及完全离屏后都重置到第一张并从头开始播放（`src/scripts/motion.ts`）：在 `load` 与 `pageshow`（含下一帧）重置横向滚动位置与当前项，防止浏览器恢复滚动位置停在旧卡片；`IntersectionObserver` 监听 `[0, 0.4]` 阈值，部分离屏时暂停、完全离屏时静默复位到第 0 张（并重置内嵌循环视频进度），再次进入视口达到 40% 时从头重新开始 8 秒进度条播放。验证：`npx astro check`（0 错误、0 警告）、`npm run build`、`npm run verify` 通过；在内置浏览器 1440×900 中文页对两节功能 carousel 实测初始进入视口、切换卡片后离屏再滚回、以及切换后直接刷新页面，确认均回到第 0 张并从头开始填充进度条。

- 「为 iPhone Duo 打造」四张姿态图改为手势 carousel（中英文）：保持原有外框、真实相对尺寸、底部对齐与说明文字，任意宽度下当前姿态居中、两侧露出相邻姿态，无箭头、无指示器。整行由 transform 驱动：触屏或鼠标拖拽时跟手移动（两端带橡皮筋阻尼），松手后以 0.7s 缓动吸附到最近的姿态，快速甩动至少切换一项；触控板横向轻扫、点击相邻姿态、方向键也可切换。参照首屏放大效果做聚焦：相邻姿态以底边为基准缩小到 0.8 倍并连同说明变淡，拖拽时实时跟随、切换时随缓动过渡；减少动态效果时不做过渡；未启用 JavaScript 时退回原生横向滚动。验证：`npx astro check`（0 错误）、`npm run build` 与 `npm run verify` 通过；在内置浏览器 1440px 用真实鼠标拖拽切换，并用合成指针/滚轮/键盘事件检查慢拖回弹、快甩切一项、长拖、两端橡皮筋、点击相邻项、触控板横扫与方向键；中文 375px 触摸甩动切换且页面无横向溢出。浏览器面板在后台，缓动动画未能目视确认。

## 2026-12-03

- 首屏之后的设备章节改为 tab 切换（`sections/Devices.astro`，中英文）：「为 iPhone Duo 打造」与「为 iPhone 打造」合为一个章节，顶部分段 tab 切换，两个面板叠在同一网格格子里、切换时简单淡入淡出且不改变页面高度，支持方向键/Home/End，未启用 JavaScript 时两个面板依次展示。验证：`npx astro check`、`npm run build`、`npm run verify` 通过；在内置浏览器检查了中文 1440px 下点击与方向键切换（`aria-selected`、`inert` 正确）及英文 375px（修复了窄屏下横向滚动行撑宽网格、标题被挤出屏幕的问题）。

- 新增「为 iPhone Duo 打造」面板（`sections/DuoPostures.astro`，中英文）：用官方 Star White 外框按真实相对尺寸、底部对齐展示四种姿态——合上（外屏主页）、帐篷模式（约 56° 开合、摄像头朝下，外屏播放快闪视频；由官方平面外框透视渲染）、竖向展开（照片详情、地点与地图）、横向展开（漂流模式铺满全屏）；窄屏保持比例横向滑动。截图均为 iPhone Duo 模拟器实拍并合成为 WebP（`data-frame`）。验证：`npx astro check`（0 错误、0 警告）、`npm run build` 与 `npm run verify` 通过；在内置浏览器检查了英文 1440px 宽度和中文 375px 宽度（横向滑动、页面无溢出，浅色/深色主题）。

- 用本地演示图库的新版 App 主页截图替换「iPhone 主页」和「漂流模式」共用的中英文素材，更新漂流按钮的点按位置。通过官网构建与站点检查，并在浏览器检查中英文截图和漂流演示起始画面。

- 首屏之后新增「iPhone 主页」区块（`sections/IphoneHome.astro`，中英文）：首屏保留手持 Duo 作为滚动放大的唯一主体，紧接一屏左文右机展示 iPhone Air 上的 Recap 主页（复用 `air-home-v2` 截图与 `air-frame` 机框），窄屏改为上下堆叠。主页截图与 Drift 演示共用，标记为 `data-frame`，`verify-build.mjs` 注释同步说明 App 截图可重复。验证：`npx astro check`（0 错误）、`npm run build` 与 `npm run verify` 通过；在内置浏览器中检查了中文页桌面（1024px，深色/浅色）与手机宽度（375px，无横向溢出）。

- 「每周回顾」卡片的中英文录屏与封面使用修正年月胶囊宽度的 App 构建重新采集，展示在本地演示图库内上下滚动浏览周卡片。通过 `npm run build` 与 `npm run verify`。

- 配合 App 最新功能更新，全面对齐 Rewind、Drift、Share、相纸与往年同周免费（中英文同步）：
  - **Rewind / 快闪视频**：中文统一本地化为「快闪视频」（英文保留 `Rewind`）；`scenes/RewindScene.astro` 对齐 App 的 `RecapOnboardingRewindPage`（满幅封面「快闪视频 · 第 48 周」→ 满幅快闪照片与底部「星期 · 时刻」→ 3×3 圆角拼图逐格淡入 → 末尾黑场过渡，去掉旧的上下黑边、文件夹图标、分享按钮与底部比例胶囊）。
  - **Drift / 漂流模式**：中文恢复「漂流模式」（英文保留 `Drift`），底部信息栏、正文、定价、FAQ 与照片来源说明同步；正文涵盖景深漂浮、相纸落桌、方块轮换三种照片流样式。
  - **相纸（拍立得）**：对齐 App 最新的四种相纸规格（四周等宽 4:5、instax Mini 2:3、instax Square 1:1、instax Wide 25:14，移除旧 Polaroid Classic）；`PolaroidEditor.astro` 与 `interactive.ts` 新增四种规格的实时比例切换。
  - **Share（分享）**：`Share.astro` 模板卡移除过时的 Polaroid 与「更多模板即将推出」文案，更新为默认卡片 + 四周等宽 + instax Mini 的真实比例组合，并补充四种相纸与可开关水印说明。
  - **往年同周免费与全站文案精简**：整理章节「每周回顾」补充点按标题翻看任意往年同周；收紧全站功能卡片、定价列表与 FAQ 里的多余技术/规格细节，保持平实简短；定价与 FAQ 同步对齐往年同周免费与 Absolute 四项权益，`public/llms.txt`、`docs/asset-sources.md` 同步。
- 验证：`npx astro check`（0 错误、0 警告）、`npm run build`（13 页构建完成）与 `npm run verify`（12 静态路由、362 内部链接、SEO、图片唯一性与 FAQ 校验）全部通过；未在真机/浏览器中做视觉交互复测。

## 2026-11-25

- 站点地图 `lastmod` 由 2026-11-23 更新为 2026-11-25（`astro.config.mjs` 与 `src/data/seo.ts` 两处常量）；robots.txt 内容已是最新（站点地图地址、llms 链接、AI 爬虫放行），未改。
- 页脚标语改为直接显示副标题（英文「Organize, Explore, Share」、中文「整理，发现，美化」，读取 `aso.subtitle`）；网站描述改为 App 名称（英文「Recap – Your Weekly Photos」、中文「Recap - 相册整理与回顾」），meta description、Open Graph / Twitter 描述、JSON-LD `description` 与 `llms-full.txt` 摘要随之变化；其他页面（更新日志、联系、法律页）的描述不变。`docs/aso.md` 同步。
- App Store 名称、副标题与关键词定稿并同步到官网：名称英文「Recap – Your Weekly Photos」、中文「Recap - 相册整理与回顾」；副标题英文「Organize, Explore, Share」、中文「整理，发现，美化」；关键词按 Organize（photo organizer / 相册整理、weekly photo organizer / 每周照片回顾、auto photo organizer / 自动整理）、Explore（photo memories / 回忆相册、photo shuffle / 随机看照片）、Frame（photo frame / 拍立得相框）分组。`site.ts` 的 `aso` 改为中英文名称各一份，首页标题、meta description、meta keywords、JSON-LD（`name` 按语言）、`llms.txt` / `llms-full.txt` 与中英文分享图同步；新增 `docs/aso.md` 记录定稿与用到的位置，README 加链接。
- 页面文案配合：photo frame 改为指拍立得，英文发现章节导语与拍立得说明加入 photo frame，随机模式保留 photo shuffle；中文章节「浏览」改为「发现」，第一张卡标签「按周回顾」改为「每周回顾」，首屏说明用「每周照片回顾」，发现章节导语、随机模式与拍立得说明改用「随机看照片」「拍立得相框」「回忆相册」；页脚标语改为新副标题。验证：`astro check` 0 错误，构建与 verify 通过，目视检查两张分享图。

## 2026-11-24

- 更新日志新增 v0.1 (264)「Recap 助手、清理与全新引导」（中英文），按 Recap 主仓库 11-03 之后的提交整理：助手按日期、季节、节日、时段、地点搜索并支持 Siri，清理相似照片，实时活动显示整理进度，往年同周切换年份，Duo 与 iPad 分栏照片详情，首次打开可先浏览示例图库。中间的 TestFlight 构建号未在仓库中留痕，合并为一条。
- 更新日志参照 hive.ink/cn/updates 改为以功能更新和问题修复为主：每个版本是标题、一句概述，再分「新增内容 / 优化 / 修复内容」三组列表（英文 New / Improvements / Fixes，修复条目统一为「修复……的问题」/ “Fixed …”）；版本号在左栏随滚动停留，手机宽度改为上下排列。六个版本全部按 Recap 主仓库提交和 App 内 changelog 补齐分组内容；首页「更新」区仍只显示标题与概述。`llms-full.txt` 同步输出分组内容。
- SEO / ASO 关键词（草稿）：`site.ts` 新增 `aso`，集中放 App 名称「Recap – Photo Organizer」、副标题「Organize, Explore, Share」/「整理、浏览、分享」和关键词（Organize：photo organizer / weekly photo organizer / auto photo organizer，对应 相册整理 / 按周回顾 / 自动整理；Explore：photo memories / photo frame / photo shuffle；Share 待补）。英文首页标题改为「Recap – Photo Organizer: Organize, Explore, Share」，中文为「Recap – 相册整理：按周回顾，自动整理照片」；中英文 meta description 改写为带关键词的版本；首页加 `meta keywords`；`seo.ts` 首页 JSON-LD 的 App 名称改为「Recap – Photo Organizer」，并加 `alternateName`（Recap）、`slogan`（副标题）与 `keywords`，均读取 `aso`；手写的 `llms.txt` 补上 App 名称与副标题。
- 页面文案配合关键词：英文四章标签改为 Organize / Explore / Share / Stats（中文本就是 整理 / 浏览 / 分享 / 统计）；首屏说明改为「The photo organizer that sorts on its own: organize every week, explore your photo memories, share the best of them.」/「相册自动整理，按周回顾照片，轻松分享，每一周的照片都有去处。」；整理章节导语加入 auto photo organizer / 相册整理，第一张卡标签改为 Weekly recap / 按周回顾、正文加入 weekly photo organizer；浏览章节标题改为 Three new ways to explore，导语与随机模式、往年同周的正文加入 photo frame、photo shuffle、photo memories（中文：相框、随机播放、照片回忆）；页脚标语改为副标题的意思（Organize, explore and share every week of photos. / 整理、浏览、分享，每一周的照片。）。首屏大标题、FAQ 与定价未改。验证：构建与 verify 通过，本地预览确认中英文首屏说明仍为两行、整理章节导语显示正常。
- LLM 与爬虫：新增 `/llms-full.txt`（中英文完整功能、隐私、定价、安装、常见问题与分组更新日志），由 `src/data/llms.ts` 从页面文案与 `releases.ts` 构建时生成；手写的 `/llms.txt` 指向它。`robots.txt` 保留 www 站点地图与 `Disallow: /v2/`，另外明确放行 GPTBot、OAI-SearchBot、ChatGPT-User、ClaudeBot、Claude-SearchBot、Claude-User、PerplexityBot、Perplexity-User、Google-Extended、Applebot-Extended、CCBot。`npm run verify` 检查 llms-full.txt 存在、含双语更新日志且只用 www。
- 分享图 `og-home.jpg` / `og-home-zh.jpg` 按新名称与副标题重做（1200×630，版式不变：左侧 App 图标，右侧三行）：英文「Recap / Photo Organizer / Organize, Explore, Share」，中文「Recap / 相册整理 / 整理、浏览、分享」；`og:image:alt` 同步。新增 `scripts/og-images.mjs`，用 sharp 按 macOS 系统字体渲染，改 `aso` 后重跑即可。验证：构建与 verify 通过，目视检查两张图。
- 深色模式下 App 图标（黑底）加一圈 1px 浅色描边（白色 22% 不透明度，新 token `--icon-ring`），导航、页脚和安装区的图标边缘不再和深色背景混在一起；浅色模式不显示描边。拍立得署名里的小图标在白色相纸上，未加。验证：构建与 verify 通过，本地预览深色模式确认导航与安装区图标描边。
- 首屏标题里两个照片小图的 6 张轮播图换成 Recap 仓库 `local/` 的海岛照片：「memories」前为海平线上的云、山崖间的日落、绿色山头上的云，最后一个「week」前为窗外的晚霞、入海的山、安静海湾里的船（避开礁石藤壶、海面反光点等密集纹理）。原来的绣球、日落、达摩（图案密集，引起不适）、京都木屋街、富士山小船、祇园灯笼不再放在标题里（App 演示图库仍在用，照片保留）。新照片以 `island-*` 登记进 `photos/manifest.json`（`source` 为 `null`），导入时缩到长边 1200px 并去掉 EXIF（含定位），经 `grade.mjs` 统一调色；照片来源页不列这 6 张，说明改为「除首屏标题里的海岛小图外……均来自 Unsplash」。验证：`astro check` 0 错误，构建与 verify 通过，本地预览确认标题小图为新照片。
- 首屏两侧 8 张照片卡（`hero:wall`）也全部换成 `local/` 的海岛照片：夏日云、椰子树、海岛港湾、海上晚霞、暮色粉云、绿岛旁的小船、山坡上的房子、山崖外的海，与标题小图不重复，避开密集纹理。原来的京都二年坂、冲绳平静的海、小镇街道等 8 张仍在 App 演示图库使用，照片保留。照片来源页说明改为「除首屏的海岛照片外……」。首屏 Duo 截图里的图库照片未改（需重新在模拟器采集）。验证：构建与 verify 通过，本地 1440 宽预览确认照片卡为新图。
- 随机模式演示的横屏照片墙换成 `local/` 的照片：首屏未用过的 13 张（含海面反光、海浪纹理，按要求可以用；去掉礁石藤壶那张），5 列各 3 张，不足 15 张时循环补位并标为循环副本（`ShuffleFrame.astro`）。第 21、22 张是同一文件，只登记一次。
- 首屏双手托着的 iPhone Duo 屏幕重拍为最新版：在单独的 worktree 按 Recap `hos-mbp14` 最新提交（0408c101）编 Debug 构建，装到 iPhone Duo 模拟器（展开），图库页显示新版封面墙（4:5 大图、标题叠在封面上、卡片式照片墙）。演示图库全部换成 `local/` 海岛照片：`manifest.json` 的 `app` 各位置（本周、去年本周、六个分类、六个旅行周）改为 `island-*`，头像仍为空占位；最新构建另外混入的 42 张 `fixture-*`、Live 静态图和地点回顾城市封面也一并覆盖，`load-simulator.mjs` 已改为自动覆盖这些文件。中英文 × 浅深色四张，状态栏 9:41、满电不充电，按原合成图屏幕区域（462,39，1402×986，圆角 79px）贴回。拍前备份了模拟器上原有的 0.1 (230) 与数据，拍完装回、合上并关机，临时 worktree 已删除。随机模式开头的 App 首页也用同一构建重拍：iPhone Air 外框由 CSS 绘制，屏幕只是一张截图，所以改在 iPhone 18 Pro Max 模拟器（440×956pt，与 Air 比例几乎一致）拍中英文首页（不带灵动岛），缩放到原图 1260×2736 替换 `air-home-v2-{zh,en}.png`，「随机模式」按钮点按位置改为中文 83.3% / 英文 79.5%、纵向 8.7%；该模拟器同样拍前备份、拍后装回并关机。照片来源页说明同步。验证：`astro check` 0 错误，构建与 verify 通过，目视检查四张合成图，本地预览确认首屏加载新图。
- 首屏两侧照片卡参考 placify.app 改为不对称散布：去掉左右镜像的规整网格（每侧 3 张同尺寸竖图 + 1 张方图），改为竖图、方图、横图混排，宽 88–168px 不等、高低错开，左右各 4 张位置互不对应；仍避开标题、按钮与双手区域（双手约从首屏 58% 处开始、宽 880px），最外侧不超过 ±640px，1280 宽不裁切。图片 `sizes` 按卡片宽度给出。验证：构建与 verify 通过，本地 1440 / 1280 / 1024 宽预览，1024 宽无横向滚动。
- 页脚版权去掉「· Recap Team」，只留「© 2026 Recap」；隐私政策与服务条款里「Recap 由 Recap Team 提供」的主体说明保留。
- 以上改动原在 v2 分支开发，v2 已提升为正式根路径，改为直接提交到 main。

## 2026-11-23

- 按 Polaris 官网的 SEO 约定整理 Recap：canonical / Open Graph / hreflang / sitemap / robots 与线上一致使用 `https://www.recapmoments.app`（apex 已 308 到 www），提供 `/sitemap.xml`（含 lastmod 与 hreflang），robots 禁止 `/v2/`，首页 JSON-LD 只写页面上已有的产品事实，不编造评分或 App Store 上架。
- 将原先 `/v2/` 的官网提升为正式根路径：首页与各语言页沿用 v2 的内容、版式与交互，不做改版。`/v2/` 及其深层路径、查询参数以 301 永久跳转到对应根路径，并避免循环跳转。隐私政策、服务条款、联系页等对外链接继续可用。canonical、hreflang、Open Graph、sitemap 与 robots 不再把 `/v2/` 当作正式地址。

## 2026-11-17

- Recap 助手的设备要求改用普通人能看懂的说法（功能区说明与 FAQ“支持哪些设备？”“助手可以找到什么？”，中英文同步）：说明助手靠苹果装在设备里的 AI 听懂你的话，需要支持 Apple 智能的机型（如 iPhone 15 Pro 及之后、M1 及更新的 iPad）、iOS 26 或更新版本、在设置里打开 Apple 智能并下载完成；国行设备的 Apple 智能暂未开放给其他 App，所以暂时看不到助手，仍可用 Siri 搜照片。隐私政策中的对应条款未改。

## 2026-11-13

- 幻灯片（整理、浏览两组）刷新页面或从后退缓存返回后，总是从第一张开始播放，不再停在刷新前浏览器恢复的那一张。
- 随机模式演示换用新版主页截图（地点回顾改为双列卡片），在 iPhone Air 模拟器上以最新 Recap 构建重新采集，中英文各一张。
- 整理章节新增第 5 张幻灯片「Recap 助手」：用一句话描述就能找照片，也可以问 Siri，理解和搜索都在 iPhone 上完成；注明需要在 iOS 26 及以上的支持机型上开启 Apple Intelligence。演示按 App 聊天界面还原（每轮提问前先显示空状态：按 App `AssistantIntelligenceOrb` 还原的 96px 液态玻璃小球，中性暖冷色加一点墨绿在玻璃球里流动、外圈光晕缓慢旋转，出现时弹入后停住，下方「开始对话」与提示语，提问后淡出；顶栏左返回、中间标题与 Beta 标签、右 ⓘ，右侧强调色提问气泡、左侧回答与找到的照片、底部加高的玻璃输入条与 44px 比例的发送按钮），三组问题轮流自动输入、发送、思考、回答。章节说明与常见问题里的助手答案同步更新。
- 官网不再展示真实年月日：热力图去掉月份标签，选中的日子只显示星期（如「周三 · 63 张」）；拍立得背面去掉日期只留时间和地点，分享模板改为「周六 · 17:20」这类星期加时间；更新日志只列版本号不列日期。首屏 Duo 截图与随机模式主页截图保持原样。页脚版权年份与法律页「最后更新」日期保留。
- 顶部导航与手机菜单的「更新」换成「联系」（Contact），指向新的 Contact 页；更新日志仍可从页脚和 Contact 页进入。
- 新增 Contact 页（/contact/、/zh/contact/），参考 polaris-ai.work/contact：衬线大标题「How can we help? / 需要什么帮助？」配点阵背景，下分「获取帮助」（常见问题、邮件支持、TestFlight 反馈）与「关注动态」（X @JefferyHo_、更新日志）两组卡片列表；页脚「联系」改为指向该页，verify 路由同步加入。
- 英文页定价改用美元（对齐国际化）：免费 $0、年付 $9.99 / 年、终身 $19.99，脚注改为美区 App Store 价格；数值按与 ¥12 / ¥68 / ¥128 对应的 App Store 价格档位。中文页仍为人民币。
- 定价年付与终身的描述参照 hive.ink 改为功能概括：「更多智能分类、随机模式、Live Photo 分享和往年同周。」（英文同步），两档相同。
- 定价按钮口径统一为 Absolute：年付「按年获取 Absolute」、终身「终身获取 Absolute」（英文 Get Absolute yearly / Get Absolute for life），与 App 内两档都叫 Recap Absolute 一致。
- 页脚右下角改为开发者署名（参考 polaris-ai.work）：「Made with ♥ Jeffery Ho」，中英文一致，名字链接到 X 主页，替换原来的「为 iPhone 与 iPad 打造」。
- 热力图重新设计为横向时间轴：整年两份首尾相接，约每 1.4 秒一周匀速向左漂移、无限循环；中间是放大镜效果：正中一列放大约 1.4 倍，向两侧逐级缩小并渐淡，不再显示聚焦框。每到新的一周，自动选中中间那周照片最多的一天（描边），底部显示日期与张数，下方三张照片像传送带一样左出一张、右进一张，匀速出现。点击任意一天会平滑移到中间并选中它；点击、拖动或滚轮后暂停 5 秒再继续。示例数据放大到一年约 36,800 张、266 天拍过照片（旅行日 80～1,965 张，平常几张到两百多张），色阶阈值随之调整，张数加千分位；顶部三项数据居中对齐，只在首次进入时从 0 往上数一次，不再新增格子。新增照片位 `stats`（夜祭、东京、江之电、北海道等 10 张）。
- 定价功能列表对照 App 付费墙（PaywallBenefit.absolute）与付费入口校正：免费 4 条（每周回顾、地点回顾、智能分类、分享卡片）；年付与终身各 6 条（免费版全部内容、更多智能分类、随机模式、Live Photo 分享、两年前及更早的往年同周、更多分享模板）。定价导语与常见问题同步；付费墙里的「智能回顾」「iCloud 同步」暂不在官网承诺。
- 首屏加入滚动放大（参考 tweedbrowser.com）：宽屏下首屏固定一屏高度的滚动距离，向下滚时标题与按钮上移淡出、两侧照片卡向外散开，双手托着的 Duo 逐渐放大并停在屏幕中央；手机宽度和「减少动态效果」下保持原来的排版。
- 定价按钮文案对照 hive.ink：免费「下载 Recap」、年付「获取 Absolute」、终身「获取终身版」（英文 Download Recap / Get Absolute / Get Lifetime）。
- 首屏加大上下留白：顶部、小字到大标题、标题到说明、说明到按钮、按钮到 Duo 图的间距都放宽。
- 首屏 iPhone Duo 胶囊去掉句末标点（「Recap 现已适配 iPhone Duo」/ “Recap now runs on iPhone Duo”），不再和右侧箭头挤在一起。
- 整理·按地点卡不再用 3×2 照片墙（和智能分类重复），改为照 App 地点引导页重绘的地图动画：京都地图上依次冒出 6 个带地名的照片点（伏见稻荷、锦市场、祇园、清水寺、鸭川、岚山），一个绿色圆圈把它们收拢，照片飞向中心合成「京都」城市卡，右上角数字 6；8 秒循环，只在可见时播放。清理卡改为保留左上角那张。
- 首屏「同样支持 iPhone 与 iPad」移到「Recap 现已适配 iPhone Duo。」胶囊正下方，作为一行小字；Duo 图下方不再放文字。
- 中文文案同样去掉“测试”：按钮改为「在 TestFlight 体验」，安装区说明改为「现已上线 TestFlight」、链接改为「如何通过 TestFlight 安装」，常见问题与更新日志描述同步；隐私政策和服务条款里的“测试版”属于条款说明，保留。
- 英文文案去掉 “beta”：按钮改为 “Join TestFlight”，安装区链接改为 “How to install from TestFlight”，常见问题与更新日志描述同步；TestFlight 里的 “Send Beta Feedback” 是 App 自带菜单名，保留。
- 首屏 Duo 画面再次重拍：头像换成窗前人像（演示数据新增一张专用头像照片），右侧照片墙铺到屏幕右边缘（采集构建合入 App 的右侧安全区修复），四个版本统一停在第 45 周镰仓，头图为 120 周年江之电。采集构建另加仅 Debug 有效的启动参数 `-recap-website-open-gallery`，直接打开图库。
- 去掉页尾收尾区（大字标语和 TestFlight / App Store 徽章），和上方安装区内容重复；测试入口数由 5 改为 4。TestFlight 按钮上的纸飞机换成 Apple 标志；安装区 App 图标去掉投影光晕，改为向外渐隐的点阵背景。
- 定价改成三张卡：免费（¥0）、年付（¥68 / 年，按年订阅随时取消，和 App 付费页一致标「推荐」）、终身（¥128 一次买断）；两张付费卡都是 Absolute 全部功能，页面上不再出现月付价格。
- 安装区参照用户给的样式重做：居中 App 图标带柔和绿色光晕，一行两段式标题用回首屏 slogan（「你的回忆，」+ 灰色「一周又一周。」），一句说明（TestFlight 公开测试、系统要求、无需账号），黑色胶囊「加入 TestFlight 测试」按钮，下方带下划线的「如何安装测试版」链接到常见问题；去掉三步列表、App Store 即将上架徽章和反馈说明。
- Instagram 图标换成现在的新 App 图标：实心渐变底（上方品红、中间橙红、左下黄）上的白色线条字形，和系统分享面板一致，用于分享区的大图标和 Live Photo 卡分享面板里的「快拍」。
- 拍立得编辑器：去掉文字输入框，说明文字改成自动「正在输入」的效果（光标闪烁，几句文案轮流打出、删掉再打下一句，只在可见时播放）；翻转按钮固定叫「翻转」，不再切换成「翻回正面」。
- 分享区细节：Live Photo 卡的分享面板参考 placify 去掉灰底托盘，改成一排圆角方形应用图标（Instagram 快拍、Threads、X）加小字；模板卡的第二行改成一句描述小字，三个模板改为扇形交叠摆放，宝丽来在最前。
- 分享区 Live Photo 卡加入分享动作：拍立得下方是一排分享目标（Instagram 快拍、Threads、X），点按「快拍」后拍立得进入 Instagram Stories 画面（顶部进度条和「你的快拍」、照片的模糊色背景、底部发消息栏），进度条走完回到开头，9 秒循环，只在可见时播放。
- 分享区的模板卡换成 App 的三种分享模板：默认模板（照片铺满、底部渐变，白字两行中间一条细线：「第 45 周 / 镰仓」和日期时间 / Recap）、宝丽来 Classic 拍立得（接近方形的画面）、富士 instax Mini 拍立得（竖长画面），尺寸取自 App 源码；去掉「即将推出」占位卡。
- 拍立得对齐 App 的真实实现：相纸圆角 4pt、由白到浅米的纸面渐变和细边，照片下方一行左侧是说明文字（圆体、深灰），右侧是衬线体「Recap」加 App 图标；背面改为 App 的胶片背面（深色点纹底，上方灰条印 “Don't put in mouth.”，下方灰条两端印 Recap，中间用等宽字印日期、时间和地点）。相纸改成四周等宽的边框，照片 4:5。分享区的 Live Photo 拍立得和时间地点模板也用同一套样式。
- 首屏 Duo 画面重拍：演示数据新增镰仓、北海道、京都秋天三个旅行周（共六个旅行周，分类周后移七周），侧栏列出第 45 到 39 周共 7 周；右侧第 45 周是镰仓（海边的江之电、车站窗外的海、海边路口等），中英文 × 浅深色四张。为此从 Unsplash 补了 17 张镰仓、北海道、京都秋天照片（只登记链接）。采集用共用的 iPhone Duo 模拟器，拍前备份、拍后装回原 App 并合上。
- 删除不再使用的引导页录屏 `random`、`live-{zh,en}`。
- 浏览·随机模式改为用 CSS 搭的真机演示：iPhone Air 官方外框里先是 App 首页（模拟器截图，中英文各一张），点按「随机模式」后手机转成横屏，照片直接开始滚动播放（不再有逐张放大出现的效果），控制条（「旅途风景」、暂停、换一组）出现后淡出，之后约 20 秒里 5 列照片各自向上匀速滚动、无缝循环（和 App 随机模式一样是纵向滚动播放），最后转回竖屏，24 秒循环；只在可见时播放，减少动态效果时停在横屏照片墙。共用 24 张旅行照片（镰仓、北海道、京都秋天、冲绳等）。原先 CSS 画的横置手机相框移除。
- 首屏 iPhone Duo 胶囊保持最初的样式（绿点 + 「Recap 现已适配 iPhone Duo。」+ 右箭头），点击改为直接打开 TestFlight 邀请（计入测试入口一致性校验，入口数由 4 改为 5）。
- 首屏 Duo 截图与两段录屏换成统一素材库照片：
  - 按周卡片的录屏改为滚动图库：从冲绳、东京、名古屋三个旅行周开始，匀速向下滚动约 6 秒，停在最后一排之前，没有触底回弹；开头和结尾各停半秒左右，约 7.5 秒循环，25fps，中英文各一版。
  - 往年同周录屏重录：引导页的 9 张拍立得换成京都鸭川、八坂塔、冲绳川平湾、古宇利、沙巴尼帆船、东京千鸟渊、东京塔、红灯笼小巷，12 秒一个循环，720×720。
  - 首屏双手托着的 Duo 内屏重拍：图库模式第 45 周（冲绳），中英文 × 浅深色四张，贴回原合成图的屏幕区域（圆角半径按原图实测 79px）。
- App 演示数据（仅用于官网采集，未改 Recap 主仓库）：在单独的 worktree 里给网站模式加了冲绳、东京、名古屋三个旅行周，城市改为京都 / 冲绳 / 东京 / 名古屋 / 河口湖，镰仓去掉；`photos/manifest.json` 新增 `tripOkinawa`、`tripTokyo`、`tripNagoya` 三个位置，`scripts/photos/load-simulator.mjs` 同步；为此从 Unsplash 补了 10 张冲绳、东京与富士山照片（只登记链接）。

## 2026-11-12

- 首屏照片换成统一素材库：标题里的 6 张照片小图（绣球、日落、达摩、京都木屋街、富士山小船、祇园灯笼）和两侧 8 张照片卡（京都二年坂与石板路、冲绳平静的海、安静的小镇街道、河面小船、河岸远山、长影子的街道、暮色中的塔）都取自 `photos/manifest.json` 的 `hero:chips` 与 `hero:wall`，与全站同一调色；为此从 Unsplash 补了 6 张原图（只登记链接）。原来的 `src/assets/library/` 首屏小图、照片墙 30 张及其来源登记移除。首屏 Duo 截图里的图库照片仍是旧的，需重拍。
- 建立统一照片素材库 `photos/`：官网、App 截图和录屏共用同一套 70 张 Unsplash 照片，统一调成低饱和、偏暖的柔和色调。新增自然光的宠物、绣球与樱花、柔和日落、富士山与河口湖、祭典灯笼、京都老街照片，替换智能分类里的棚拍宠物照（纯色背景的巴哥、柯基、猫）和浓艳日落；智能分类改为宠物、花卉、日落、山野四组。清理卡第一组改为门口的猫，分享模板改为京都八坂塔与名古屋港，Live Photo 拍立得的鸭川夜景并入素材库。新增 `scripts/photos/grade.mjs`（批量调色）与 `scripts/photos/load-simulator.mjs`（把同一套照片装进模拟器的 Recap 演示图库），旧的 `strip/`、`travel/` 照片及登记移除。
- 照片上只保留 Live Photo 的 LIVE 角标，其余叠加都去掉：去掉随机模式相框里的“随机模式”胶囊、清理卡最佳照片上的“最佳”标签（只保留绿色描边）；分享模板改为小拍立得样式，照片完整露出，地点、日期与 App 图标放在照片下方的白边上，不再用渐变压暗照片。
- 照片换成旅行风格：从 Unsplash 新增 31 张京都鸭川、冲绳、东京、名古屋的照片（`src/assets/library/travel/`，长边 1200px，只登记原始链接、不登记摄影师）。整理的按地点卡改为京都（鸭川）、冲绳、东京、名古屋四座城轮换，替换原来的京都、河口湖、雷克雅未克三组，旧照片及登记移除；清理卡第二组改为冲绳沙巴尼帆船连拍；随机模式相框轮播鸭川跳石、河边的一瓶酒、冲绳海岸、名古屋港；拍立得改用冲绳古宇利大桥海滩（文字“古宇利岛的海”，背面“冲绳 · 古宇利岛”）；分享模板的东京卡改用黄昏的东京塔；鸭川夜景的 Live Photo 拍立得保留。照片来源页的说明同步更新。
- 首页按 REC-60 重组为「整理 / 浏览 / 分享 / 统计」四章，每章开头沿用居中的两段式大标题加一句说明。参考站点为 placify.app、polarsteps.com、hive.ink。
- 首屏标题上方新增胶囊「Recap 现已适配 iPhone Duo。」（绿点 + 箭头，点按跳到整理），参考 placify.app；标题下方的小字改为讲整理、浏览、分享三件事。
- 整理：四张幻灯片的标题统一改为「痛点 / Recap 的做法」，正文精简；新增第四张「清理」：同一场景的连拍照片排成网格，相似的几张淡出变灰，留下的一张带「最佳」标签，再换下一组（灯笼小巷 6 张、海港日落 4 张）。
- 浏览（新）：和整理一样做成横向幻灯片（圆点进度条、8 秒自动切换、可点圆点或相邻卡片、横滑、方向键）。随机模式用 CSS 绘制的横置 iPhone 当相框，照片轮流淡入；拍立得可以在网页里直接编辑，能换 6 种边框颜色、改文字、点按翻到背面看日期和地点；往年同周沿用原来的录屏。
- 分享（新）：参考 placify 的 bento 卡片。宽卡突出 Instagram，Threads、X 并排，标注直连；高卡是把 Live Photo 做成拍立得（京都鸭川夜景，照片缓慢推近）；第三张卡展示记录时间和地点的两张模板，旁边留一个虚线占位写「即将推出」。
- 统计（新）：过去一年的拍照日历热力图，一格一天，共 53 周，颜色分 5 档，旅行周最深；上方显示总张数、拍照天数、最长连续天数，悬停格子显示当天张数；进入视口时格子逐周点亮，手机上横向滚动并默认停在最近几周。数据是固定的示例数据。
- 移除：随机模式整屏区块、Live Photo / 往年同周 / 助手 / 分享两组卡片、「大屏小屏」区块，连同不再使用的 Air / Duo 截图、助手与分享场景的照片及其来源登记、`scenes.css`。

## 2026-11-08

- 功能介绍改为参考 Polaris v2 的幻灯片：原来上下排列的“本周 / 地点回顾 / 智能分类”三个区块，合并为一个区块（大标题“几万张照片里，找不到想要的照片。Recap 帮你自动分类。”+ 一句总述）下的三张横向大卡片：按周分类（iPhone 录屏）、按地点整理、智能分类（3×2 照片墙，胶囊轮换城市和类别）。卡片左文右图，相邻卡片半透明露出；底部胶囊圆点，当前点 8 秒进度条后自动切换，离开屏幕、鼠标悬停、键盘聚焦或标签页隐藏时暂停，减少动态效果时不自动切换；可点圆点或相邻卡片、横滑、方向键切换；手机上卡片改为上文下图。按周分类卡片标题改为“每一周，都有一张卡片。打开就从这一周开始。”，英文同步。
- “地点回顾”区块标题改为 “去过的好玩的地方，回忆随处散落。Recap 帮你自动按照地点整理。”，正文改为照片散落在相册各处、自动按城市收在一起、每座城一份回顾；英文同步。
- 与新标题对齐：“本周”区块正文改为讲按周、城市和主题自动整理、不用自己建相册（区块内部名改为“自动整理”）；“智能分类”区块标题改为 “宠物、花卉、海边、日落，各归各的位置。识别全程在你的设备上完成。”，正文强调设备上识别，不再与上方重复；英文同步。
- “本周”区块标题改为 “几万张照片里，找不到想要的照片。Recap 帮你自动分类。”；英文同步为 “Tens of thousands of photos, and the one you want is lost. Recap sorts them for you.”，正文未改。
- 首屏标题下方的小字加宽到与标题最宽一行等宽（英文 563px、中文 531px），不再均分换行，左右边缘与标题对齐；手机宽度不变。
- 首屏标题改为 “Your memories, week to week.” / “你的回忆，一周又一周。”，照片小图嵌在 memories／回忆 之前与最后一个 week／一周 之前。

- 首屏照片改为淡雅低饱和，贴合页面暖白底色：Duo 屏幕从第 42 周（老街、稻田、浓橙日落、红色鸟居）换成第 43 周（林荫路封面，下方淡日落、花瓶枝条、河岸松树、灰天空），3 列照片墙，中英文 × 深浅色四张重拍；外围 8 张照片卡换成同一调子、不露人脸、页面下方未用过的照片（河岸松树、薄雾远山、可乐小店、京都河道、海边崖岸、林荫路、淡色跨海桥、安静街道）。为鸟居新增的素材及其来源登记撤回。

## 2026-11-07

- 首屏中间改为双手横握展开的 iPhone Duo：沿用 App 随机模式引导页的双手与两半机身素材，按 SwiftUI 中的坐标 4 倍合成；左手用右手素材镜像，拇指只搭在边框上，不挡图库侧栏。屏幕是 Duo 模拟器展开横屏的图库第 42 周（稻田、海边日落、千本鸟居、老街，与外围照片卡同一风格），侧栏为周列表；已付费、未充电，中英文 × 深浅色共四张，随主题切换。机身中线与 CTA 对齐，手臂上下左右渐隐。
- 首屏照片卡改为以页面中线为基准的固定像素偏移，贴近双手两侧；换图不再淡出闪烁，改为卡片轻微缩小、新照片交叉淡入并推近、再回弹（zoom out / in）。手机宽度不显示照片卡。
- 首屏照片卡改为左右镜像的规整网格：每侧外列三张竖图、标题旁一张方图，尺寸统一、不再倾斜。
- 新增深浅色模式，切换方式与 Polaris 一致：导航右侧一个月亮/太阳分段胶囊，首次访问跟随系统，点击后记住选择（localStorage），页面加载前由内联脚本设好主题，不闪烁；同步更新浏览器 `theme-color`。深色配色取 App 深色外观的暖近黑底、抬升卡片与提亮的森林绿文字，按钮、导航、定价卡、商店徽章等写死的颜色改为 token。首屏周回顾与图库、“大屏小屏”区块的 Air 首页补拍深色截图（中英文各三张），随主题切换；Duo 与引导页录屏仍为浅色。
- 首屏参考 placify.app 重做：中间并排两台 iPhone Air，分别显示本周回顾（第 45 周）与图库（图库稍低、底部渐隐裁切）；首屏四周散落 10 张白边照片卡，每 1.1 秒轮到一张渐隐、换图、再弹性淡入，离开屏幕暂停，减少动态效果时静止。手机宽度只保留手机两侧半露出的两张卡。原五列瀑布流与浮动周卡片移除，30 张照片改由照片卡轮换使用。
- 手机截图统一为已付费、未充电状态：首屏周回顾与图库、“大屏小屏”区块的 Air 首页均在 Air 模拟器上以 Absolute 身份重拍（随机模式不再带锁，状态栏满电未充电）；Duo 中文重拍，英文 Duo 因模拟器内屏冻结，仅把随机模式按钮上的锁替换为星形图标。
- 首屏瀑布流的周标签不再贴在照片上随列滚动，改为参考 placify.app 的浮动卡片：每 3 秒当前周的照片描边，同时一张白色周卡片（三张缩略图 + 周名 + 日期与张数，轻微倾斜）在瀑布流上方以弹性缩放加模糊淡入的方式弹出，上一张收起；六周轮换六个位置，手机宽度下自动收窄并留在屏内，减少动态效果时无动画。
- “本周”区块的照片条与胶囊换成 iPhone Air 外框里的 App 录屏（`mock` 分支构建，中英文各一版，约 12 秒循环）：首页 → 切到图库 → 展开年月筛选，切到 2025 年 11 月再切回 2026 年 10 月，不进入周回顾页。只在可见时播放，减少动态效果时停在首帧；外框用 Apple 官方 Cloud White 机身，以 CSS 叠在视频上。原 18 张照片来源登记保留并改标为录屏用图。
- 全站截图去掉充电图标：录屏与 Air 首页截图改用“未充电、满电”状态栏重拍；Duo 中文截图重拍（侧栏多出“去年本周”），英文 Duo 因模拟器画面冻结未能重拍，只替换了右上角状态栏区域。
- 首屏取消透视倾斜，改为参考 savee.com 的五列错落瀑布流（手机三列）：各列自动上下循环滚动、相邻列方向相反，上下渐隐；30 张照片分成 6 周，每 3 秒轮到一周，该周照片描边并浮出周标签（中间一列显示日期与张数），其余照片稍暗；离开屏幕暂停，减少动态效果时静止。首屏原来的 iPhone Duo 与 iPhone Air 截图移到功能卡片之后的新区块“大屏小屏，都从这一周开始。”。
- 参考 hive.ink：安装区与收尾的测试入口改为商店徽章样式（TestFlight 徽章 + “即将上架 App Store”），不使用 Apple 标志。
- 首屏重新截图：本周与 Duo 的“第 45 周”周回顾改为 Retro 风格、不露人脸的生活照（和室、抹茶、灯笼小巷、咖啡馆、雨夜街道、烟花等），不再出现深色空白缩略图；分类封面保持宠物、植物等对应照片。
- 引导页录屏按动画内容边界重新裁剪成正方形，随机模式、Live Photo、往年同周的画面贴满容器，不再四周留白；去掉随机模式画面里的返回与关闭按钮。
- 功能介绍之后到页脚参考 savee.com 重做：去掉轮播，随机模式改为整屏大区块（“随机播放，谁都有。Recap 把手机变成相框。”，配大尺寸引导页录屏）；Live Photo 与往年同周、助手与分享各成一组并排卡片；隐私改为无卡片的四格说明；定价改为大价格加“推荐”标签，去掉往年同周对比面板；安装压缩为一行三步；FAQ 答案精简并去掉过时的“邀请准备中”；收尾改为一句两行大字。中英文案统一为短句、两段式标题。
- “为你已有的照片而做”轮播中的随机模式、Live Photo、往年同周三张卡，画面改为 App 引导页的真实录屏循环播放（iPhone Air 模拟器，`mock` 分支构建；Live Photo 的“分享”按钮中英文各录一版），只在可见时播放，减少动态效果时停在封面帧；原先依据引导页重绘的三个 HTML 场景及其照片已移除。
- 文案对齐引导页：随机模式标题改为“全新的随机模式”，强调横过手机变相框、不只是随机播放；往年同周标题改为“去年的这一周，你在做什么？”。

## 2026-11-06

- 首屏 iPhone Duo 与 iPhone Air 的截图用 App 新增的官网截图模式重新采集：照片不露人脸，补全地点回顾（京都、镰仓）与智能分类，Duo 侧栏不再出现空白缩略图；中英文各一套，仍合成进 Apple 官方白色外框。
- 移除底部浮动的“加入 TestFlight 测试”按钮（官网不涉及支付）；导航、首屏、安装区与收尾的测试入口保留。
- 功能介绍参考 savee.com 重做为三个居中区块：本周、地点回顾、智能分类。每块是两段式标题（前半句说痛点，后半句灰字给答案）、一句说明、一颗自动打字切换的胶囊，以及随胶囊逐张淡入替换的通栏照片条；去掉痛点卡、设备外框与模拟器截图。城市回顾与智能分类从下方轮播移入，轮播保留随机模式、Live Photo、往年同周、助手与分享。
- 照片条使用 App 引导页与演示图库的 Unsplash 照片，均已登记来源，整页每张照片仍只出现一次。“本周”区块参考 retro.app 的照片取材，换成随手拍的生活照，且不出现人脸（清晨和室、抹茶、灯笼小巷、雨夜街道、咖啡馆、烟花、电车、夜晚河边、演唱会背影等），取代原来的风景照。
- 功能轮播可直接点击两侧卡片切换；“主题”统一更名为 App 内的“智能分类”；场景中的点击反馈改为手指点按样式。
- 首屏改为 iPhone Duo（展开）与 iPhone Air 并排展示，使用 Apple 官方设备外框合成两台模拟器上最新构建（0.1 (230)）的中英文首页截图；移除原手握手机模型与旧截图。
- Absolute 定价改为人民币：月度 ¥12、年度 ¥68、终身 ¥128，中英文页面一致，并注明为中国大陆 App Store 价格。
- 全站照片改为每个展示位一张专属照片、不再重复：首屏标题照片、各功能场景改用图库中已登记来源的独立 Unsplash 照片；照片来源页按实际用图重建，构建校验新增“首页每张照片只出现一次”。
- 接入公开 TestFlight 邀请 `https://testflight.apple.com/join/zhd3PaV4`，导航、首屏、浮动按钮、安装卡与收尾的测试按钮均指向该邀请。
- 细节进一步对齐 Polaris v2：首屏标题在词间嵌入轮换的照片小方块，按钮加宽；导航改为圆角卡片，右侧单独放中英切换与测试按钮，手机端改为图标加菜单。
- 功能说明改为“两张可切换说明卡 + 下方大窗口演示”，滚动时自动选中对应卡片；主题移入功能轮播，标签改为小胶囊样式。
- 卡片统一改为细边框无阴影；Absolute 定价卡改为品牌色浅底并以终身价格为主价；FAQ 改为分隔线列表，更新日志行可点击跳到对应版本。
- 按 Polaris v2 的区块架构、版式与动效重做中英文首页：胶囊浮动导航、居中首屏、痛点双卡、Sticky 演示舞台、自动轮播功能卡、隐私三卡、定价与 Absolute 对比、TestFlight 安装、FAQ、更新日志、收尾与四栏页脚，离开首屏后显示底部浮动测试按钮。
- 新增 Recap 设计规范（`src/styles/tokens.css`、`docs/design-tokens.md`），颜色、字体、间距取自 App 的 onboarding 与排版定义，替换原冷灰配色与 Helvetica。
- 功能展示改为依据 App onboarding 重绘的动效场景：周回顾、城市聚合、主题、随机模式、Live Photo、往年同周、助手与分享卡片；禁用 JavaScript 或减少动态效果时显示终帧。
- 新增定价区：免费版与 Absolute（月度、年度、终身三档，价格以 App Store 为准）。
- 新增 `/changelog/` 与 `/zh/changelog/` 更新日志页，首页展示最近 5 条。

## 2026-10-27

- 将中英文网站所有联系入口、隐私政策、服务条款及默认配置统一为 support@recapmoments.app，并同步法律文件更新日期。

## 2026-10-26

- 将中文页面标题及相关称谓统一为“服务条款”，同步页面描述、章节标题和正文。
- 完善中英文隐私政策及用户协议，补齐照片与元数据、本地助手、系统权限、购买权益、性能日志与反馈、TestFlight 诊断、第三方服务、数据保留删除及用户权利。
- 补充应用许可、订阅取消、恢复购买、退款、测试交易、服务变更与消费者权益，提供 Apple 官方 EULA 及支持链接。
- 增加法律页面章节目录、稳定锚点、中英文对应章节跳转、页面互链及独立更新日期，适配手机单列阅读并补齐页面描述。
- 将 Recap Team 和支持邮箱设为公开联系信息；法律页面获准发布并加入 sitemap，仍支持通过配置切回草稿审阅状态。
- 隐私政策明确 Vercel 托管与 Cloudflare 分发服务，并提供相应隐私链接。

## Unreleased — 2026-10-15

- 更新中英文网站标题与描述，突出照片回顾用途，并同步用于搜索元信息与社交分享卡片。
- 修复英文页面混用中文 App 截图：中英文首页、周回顾和城市目录分别采用对应语言的真实 App 截图；扩展六座北欧、日本和韩国城市，并为每个城市使用不同的 Unsplash 实景照片。
- 主题展示改用六张彼此不同的 Unsplash 照片；全页首页、周回顾、城市、主题和装饰照片分组检查去重，并补齐素材来源。
- 参考 AirBuild 官网统一浅灰底色、轻字重标题、紧凑吸顶导航和胶囊按钮，调整页面留白与中英文移动布局。
- 功能截图改为正面展示，精简摄影装饰；辅助能力与隐私区采用统一卡片样式，FAQ 改为白色圆角卡片与加减图标。
- 首屏改为生成的手握正面手机模型，使用独立图层嵌入真实 App 截图。
- 首屏截图按原比例铺满模型屏幕并向顶部对齐，去除两侧黑边。
- 移除营销段落的编号、小标题和重复补充文案，放大功能标题与描述。
- 精简辅助能力与隐私展示；设备条件、权益限制与联网边界保留在正文和 FAQ。

## 0.1.0 — 2026-10-09

- 新增 Recap 中英文静态 landing page，以每周回顾、城市回忆和主题发现为核心卖点。
- 复用真实 App 图标、开发构建截图和已授权的演示摄影；明确助手设备条件、Absolute 权益及联网边界。
- 新增隐私与条款草稿、FAQ、素材来源、SEO 和 Cloudflare Pages 配置。
- 统一测试邀请及联系邮箱配置；缺少邀请时显示准备中，正式构建检查上线资料。
