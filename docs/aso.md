# App Store 名称、副标题与关键词（ASO）

2026-12-17 更新主副标题与 App Store Connect 100 字符关键词方案。官网代码里的唯一来源是 `src/data/site.ts` 的 `aso`；改动时同步更新本文、`docs/store-listings.md`、`public/llms.txt` 和 `scripts/og-images.mjs`，再重新生成分享图。

## 名称与副标题

| | 英文 (`en-US`) | 简体中文 (`zh-Hans`) |
| --- | --- | --- |
| App 名称（≤ 30 字符） | Recap: Weekly Photo Organizer (29) | Recap：相册整理、照片清理与每周回顾 (18) |
| 副标题（≤ 30 字符） | Memories, Cleaner & Frames (26) | 每周照片、相似清理与拍立得相框 (15) |

## App Store Connect 100 字符 Keywords 字段（去重后直接粘贴）

- **英语（美国）`en-US`**（100/100 字符）：
  `duplicate,similar,burst,storage,gallery,album,journal,instant,film,border,print,drift,rewind,private`
- **西班牙语（墨西哥）`es-MX`**（100/100 字符，美区同步索引）：
  `swipe,delete,offline,travel,city,map,live,video,flash,shuffle,calendar,heatmap,year,sort,tidy,camera`
- **简体中文 `zh-Hans`**（97/100 字符）：
  `重复,连拍,去重,瘦身,回忆,去年今天,往年今日,旅行,相纸,边框,胶片,实况,快闪,视频,本地,隐私,无账号,足迹,日记,日历,地图,空间,批量,随机,管理,相片,工具,筛选,分类,纪念,年度`
- **繁体中文 `zh-Hant`**（97/100 字符）：
  `相簿,整理,清理,重複,連拍,去重,回憶,拍立得,相框,相紙,邊框,膠片,實況,影片,旅行,足跡,日記,本地,隱私,空間,批次,隨機,管理,篩選,分類,紀念,年度,去年今天,往年今日,每週,回顧`

## 官网核心关键词分组

| 分组 | 英文 | 中文 |
| --- | --- | --- |
| Organize | photo organizer | 相册整理 |
| Organize | weekly photo organizer | 照片清理 |
| Organize | photo cleaner | 每周照片回顾 |
| Explore | photo memories | 回忆相册 |
| Explore | photo shuffle | 随机看照片 |
| Frame | photo frame | 拍立得相框 |

`photo frame` / 拍立得相框 指拍立得（相纸边框）功能，不是随机模式。

## 官网里用到的位置

- 首页 `<title>`：`App 名称 — 副标题`（中文页用中文名称与副标题）。
- 首页 `meta keywords`：各自语言的官网核心关键词。
- 首页 JSON-LD（`src/data/seo.ts`）：`name` 为当前语言的 App 名称，`alternateName` 为 Recap，`slogan` 为副标题，`keywords` 为关键词。
- `public/llms.txt`（手写）与 `/llms-full.txt`（`src/data/llms.ts` 生成）：中英文名称、副标题与关键词。
- 分享图 `public/og-home.jpg` / `og-home-zh.jpg`：Recap、名称后半段与副标题，用 `node scripts/og-images.mjs` 生成。
- 页脚标语：当前语言的 App 名称（`aso.appName`）。英文章节标签为 Organize / Explore / Share / Stats，中文为 整理 / 发现 / 分享 / 统计。
