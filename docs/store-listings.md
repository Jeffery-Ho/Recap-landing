# App Store 商店文案与站外简介（Store Listings）

更新日期：2026-12-17。本文档为 App Store Connect 手动粘贴使用的唯一文案来源，不自动发布。

命名、副标题与核心关键词与 `docs/aso.md` 及 `src/data/site.ts` 的 `aso` 字段保持同步；功能口径与边界声明与 `src/data/site.ts`、`src/data/faq.ts`、`public/llms.txt` 保持一致。撰写结构参考哥飞 SEO 方案建议（核心词前置、意图匹配、痛点场景化、FAQ 承接长尾词、避免堆砌）与 Polaris 商店页实践。

## 基础元数据

| 字段 | 英文（English） | 简体中文（Simplified Chinese） |
| --- | --- | --- |
| App 名称 | Recap: Weekly Photo Organizer | Recap：相册整理、照片清理与每周回顾 |
| 副标题 | Memories, Cleaner & Frames | 每周照片、相似清理与拍立得相框 |
| Keywords 字段（≤ 100 字符） | `duplicate,similar,burst,storage,gallery,album,journal,instant,film,border,print,drift,rewind,private` | `重复,连拍,去重,瘦身,回忆,去年今天,往年今日,旅行,相纸,边框,胶片,实况,快闪,视频,本地,隐私,无账号,足迹,日记,日历,地图,空间,批量,随机,管理,相片,工具,筛选,分类,纪念,年度` |
| 跨区补充 Keywords | `es-MX`: `swipe,delete,offline,travel,city,map,live,video,flash,shuffle,calendar,heatmap,year,sort,tidy,camera` | `zh-Hant`: `相簿,整理,清理,重複,連拍,去重,回憶,拍立得,相框,相紙,邊框,膠片,實況,影片,旅行,足跡,日記,本地,隱私,空間,批次,隨機,管理,篩選,分類,紀念,年度,去年今天,往年今日,每週,回顧` |
| 官网 URL | `https://www.recapmoments.app/` | `https://www.recapmoments.app/zh/` |
| 支持 URL | `https://www.recapmoments.app/contact/` | `https://www.recapmoments.app/zh/contact/` |
| 隐私政策 URL | `https://www.recapmoments.app/privacy/` | `https://www.recapmoments.app/zh/privacy/` |
| 常见问题 URL | `https://www.recapmoments.app/faq/` | `https://www.recapmoments.app/zh/faq/` |
| 使用条款 (EULA) | `https://www.apple.com/legal/internet-services/itunes/dev/stdeula/` | `https://www.apple.com/legal/internet-services/itunes/dev/stdeula/` |

## 宣传文本（Promotional Text，≤ 170 字符）

- **ZH**（82 字符）：`Recap 自动按周、城市与主题整理 iPhone 相册，帮你清理相似照片、重温往年本周，还能用照片漂流随机看旧照、制作拍立得相框与快闪视频。全程本地处理，无需账号。`
- **EN**（161 chars）：`Auto photo organizer for iPhone & iPad: weekly recaps, city & theme memories, similar photo cleanup, Photo Drift, Rewind videos, and custom frames—all on-device.`

## 长描述（简体中文）

```text
Recap 是一款为 iPhone 与 iPad 打造的自动相册整理与每周照片回顾 App。无需手动建相册，也不用上传云端，就能让几万张照片井井有条，重新发现被遗忘的生活瞬间。

照片越拍越多，想找的那一张却越来越难翻到。无论是周日晚上花两分钟回顾这一周、返程航班上重温旅行回忆，还是在日常里偶然遇见几年前的旧照片，Recap 都让相册更值得每天打开。

【核心功能】

1. 每周照片回顾 —— 你的回忆，一周又一周
还在翻着无尽的时间轴找上周拍的照片吗？Recap 自动按周生成照片卡片，无需手动整理。
- 自动按周归档照片，最新一周置顶展示
- 点按周标题，一键重温往年同一周的照片，看见生活变化
- 适合养成每周两分钟的轻松整理习惯

2. 自动相册整理与清理助手 —— 照片再多，也能轻松找到
不想花几个小时手动建相册？Recap 自动帮你按地点与主题收拢，顺手清掉连拍废片。
- 地点回顾：自动识别照片位置，按城市整理旅行与日常足迹
- 专属回忆：按宠物、日落、大海、花草等主题订阅，自动收集新照片并回溯往年同主题（识别在设备本地完成）
- 清理助手：自动将连拍与相似照片归组，挑出最好一张，其余一键清理

3. 照片漂流与快闪视频 —— 回看旧照片，也可以很好玩
下一组旧照片，会带你回到什么时候？
- 照片漂流：不用刻意翻找，横置手机即可随机看照片，让被遗忘的往日回忆重新浮现
- 快闪视频（Rewind）：将过去某一周的照片自动剪成快闪回顾视频并生成档案宫格，方便保存或分享给同行好友

4. 定制相纸与直连分享 —— 给喜欢的瞬间多一点仪式感
其余照片留在本地，只把最喜欢的那几张好好装裱并分享出去。
- 拍立得相框与定制相纸：提供四周等宽、instax Mini、instax Square、instax Wide 等相纸规格
- 支持自定义相纸颜色、手写风配文，翻转背面保留拍摄时间与地点，水印可自由开关
- 支持将 Live Photo 或定制相纸一键直连分享至 Instagram 快拍、Threads 与 X

5. 年度热力图与 Recap 助手 —— 这一年，看得见也找得到
- 年度热力图：拍过照片的每一天都会点亮一格，直观记录你的拍摄足迹与连续天数
- Recap 助手：用一句话描述（如“去年秋天的海边”“收藏的花”）即可在本地检索照片，也支持通过 Siri 搜索

说明：Recap 助手需要支持 Apple 智能（Apple Intelligence）的 iPhone 或 iPad，系统为 iOS 26 或更新版本并已开启 Apple 智能；国行设备暂不支持，仍可使用系统搜索与 Siri。

6. 隐私优先 —— 你的照片，只留在你的设备上
- 无需注册账号，打开即可使用已有系统相册
- 整理、主题识别、搜索与助手均在设备本地完成，照片不会上传至 Recap 服务器
- 支持仅授权“所选照片”或完整相册，Recap 只读取你允许的范围
- 联网仅用于 Apple 系统服务（如 iCloud 照片下载、地图与地名解析）

--------------------

【免费版与 Pro / Absolute 区别】

免费版（无需账号，无需支付信息）
- 每周照片回顾与往年本周
- 按城市整理的地点回顾
- 清理助手（每日 45 张）
- 专属回忆（每月 3 张主题卡片）
- 照片漂流（景深漂浮样式）
- 快闪视频与基础相纸

Recap Pro / Absolute（支持按年订阅或一次性终身买断）
- 清理助手不限张数，去留随心
- 专属回忆不限次生成
- Live Photo 导出与更多定制相纸模板
- 周回顾与年度快闪视频无水印导出
- 更多照片漂流样式（相纸落桌、方块轮换）

--------------------

【常见问题】

Q：iPhone 里有几万张照片，Recap 需要我手动建相册吗？
A：不需要。Recap 直接基于系统相册自动按周、按城市和按主题整理，并把相似照片分组，让你不用一次整理几万张，也能保持相册清爽。

Q：Recap 会上传我的照片吗？
A：不会。Recap 没有账号体系，也没有接收用户照片的服务器。相册整理、检索和主题识别均在设备本地完成；你也可以在系统设置中仅授权部分照片。

Q：怎么看往年同一周拍的照片？
A：在 Recap 中每一周都有独立卡片，点按任意一周的标题，即可直接查看往年同一周的照片，比按单日搜索更轻松。

Q：怎么给照片加拍立得相框和文字？
A：在 Recap 中打开定制相纸，选择相纸规格与颜色，写下一句话即可生成拍立得风格相纸，背面自动保留时间与地点，并可一键分享。

Q：如何随机浏览被遗忘的旧照片？
A：打开 Recap 的“照片漂流”并横置手机，往日照片会以漂浮方式自动浮现，无需手动翻找时间轴。

Q：支持哪些设备与系统？
A：支持运行 iOS 18.6 及以上版本的 iPhone 与 iPad，并已适配 iPhone Duo。

--------------------

让相册，更值得打开。
Recap 不只是一个整理照片的工具——它让日常整理更省心，让过去的回忆重新出现，也让每个值得珍藏的瞬间，都有机会被再次看见。

官方网站：https://www.recapmoments.app/zh/
常见问题：https://www.recapmoments.app/zh/faq/
隐私政策：https://www.recapmoments.app/zh/privacy/
支持与联系：https://www.recapmoments.app/zh/contact/
使用条款 (EULA)：https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```

## 长描述（English）

```text
Recap is an auto photo organizer and weekly photo recap app for iPhone and iPad. Keep thousands of photos tidy without building albums, rediscover forgotten memories, and keep everything private on your device.

Whether you take two minutes on Sunday night to review your week, flip through a trip on the flight home, or stumble upon a moment from years ago, Recap makes your camera roll worth opening every day.

KEY FEATURES

1. Weekly Photo Organizer
- Every week automatically gets its own card, newest first
- Tap any week's title to revisit the same week in past years

2. Auto Photo Organizer & Cleanup Assistant
- Place Memories: automatically gathers trip and everyday photos by city
- Personal Memories: subscribe to themes like pets, sunsets, or the sea—Recap collects new matches and past weeks on-device
- Cleanup Assistant: groups bursts and near-duplicates so you can keep the best shot and clear the rest in one go

3. Photo Drift & Rewind
- Photo Drift (Photo Shuffle): turn your iPhone sideways to let forgotten photo memories resurface without scrolling
- Rewind: turn any past week into a fast-cut flash video ending in an archive grid, ready to save or share

4. Custom Prints & Direct Sharing
- Polaroid-style photo frames: Even Border, instax Mini, instax Square, and instax Wide
- Customize paper tint, caption, back-of-print time and place, and toggleable watermarks
- Share Live Photos or custom prints straight to Instagram Stories, Threads, and X

5. Activity Heatmap & Recap Assistant
- Heatmap: lights up every day you took photos over the past year
- Recap Assistant: describe a moment in plain words to search photos on-device, or ask Siri (requires an Apple Intelligence device on iOS 26 or later with Apple Intelligence enabled; not available yet on devices sold in mainland China)

6. Privacy First
- No account required; works directly with your Photos library
- Organizing, theme recognition, search, and the assistant run on-device—photos are never uploaded to a Recap server
- Supports Selected Photos access; network is used only by Apple services (iCloud downloads, maps, place names)

FREE & PRO / ABSOLUTE

Free (no account, no payment details): Weekly recaps, past-year weeks, Place Memories, Cleanup Assistant (up to 45 photos/day), Themed Memories (3 cards/month), Photo Drift (Floating style), flash videos, and core prints.

Recap Pro / Absolute (yearly subscription or one-time lifetime purchase): Unlimited cleanup, unlimited themed memories, Live Photo export & custom prints, watermark-free weekly & yearly films, and more Drift styles (Prints & Tiles).

FAQ

Q: Do I need to manually create albums in Recap?
A: No. Recap organizes your existing library by week, city, and theme automatically and groups similar shots for quick cleanup.

Q: Does Recap upload my photos?
A: No. Recap has no accounts and no server that receives your photos. Processing stays on your device.

Q: How do I revisit the same week in past years?
A: Tap any week's title in Recap to see photos from that same week across previous years.

Q: What devices are supported?
A: iPhone and iPad running iOS 18.6 or later, adapted for iPhone Duo.

Make your photo library worth opening again.

Website: https://www.recapmoments.app/
FAQ: https://www.recapmoments.app/faq/
Privacy Policy: https://www.recapmoments.app/privacy/
Support & Contact: https://www.recapmoments.app/contact/
Terms of Use (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```

## 维护与合规备忘

- **避免关键词堆砌**：核心词已自然融入标题、宣传文本、功能段落与 FAQ，切勿在末尾追加裸关键词列表。
- **定价口径**：App Store 描述不写死具体金额（防止不同地区或调价时不一致），只说明支持免费版与 Absolute（订阅或一次性终身买断）。
- **边界声明**：Recap 助手对 Apple Intelligence / iOS 26 及国行限制、以及 Apple 系统联网服务（iCloud、地图、地名）的说明须随版本变化同步更新。
