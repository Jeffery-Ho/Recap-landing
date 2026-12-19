# Recap landing page

Recap 的独立静态网站，使用 Astro、TypeScript 和原生 CSS。英文 `/`，简体中文 `/zh/`。官网通过 Vercel 发布，Cloudflare 提供内容分发与安全保护；测试邀请仍待配置。服务提供方为 Recap Team，默认隐私及支持邮箱为 support@recapmoments.app。

## 本地预览

```sh
npm ci
npm run dev
```

打开 `http://127.0.0.1:4321/`。生产输出检查：

```sh
npm run check
npm run build
npm run verify
```

不依赖运行中的 App，不需要 Xcode 编译。没有分析脚本、后台、账号或邮箱收集。FAQ 使用原生 `details`；关闭 JavaScript 后正文、语言切换、FAQ、功能轮播（可横向滚动）和配置好的测试邀请仍可使用，动效场景显示终帧。

## 对外资料

复制 `.env.example` 为 `.env` 后填写 App Store 链接、公开 TestFlight 邀请并核对联系邮箱。两种语言的导航、首屏、定价与安装区共用同一个 App Store 配置，TestFlight 作为抢先体验的次要入口。App Store 链接为空时显示“即将推出”，不会显示无效按钮。

| 配置 | 用途 |
| --- | --- |
| `PUBLIC_APP_STORE_URL` | 公开 App Store 页面，默认 `https://apps.apple.com/app/id6806902034`；设为空字符串时显示“即将推出” |
| `PUBLIC_TESTFLIGHT_URL` | 公开 TestFlight 邀请，默认 `https://testflight.apple.com/join/zhd3PaV4`；设为空字符串时隐藏抢先体验入口 |
| `PUBLIC_CONTACT_EMAIL` | 隐私及支持邮箱；默认 support@recapmoments.app，生产环境需显式配置，空值隐藏邮箱入口 |
| `BETA_FEATURES_VERIFIED` | 对照公开 TestFlight 构建核对全部卖点后设为 `true` |
| `LEGAL_CONTENT_APPROVED` | 当前中英文法律文件已获准发布，默认 `true`；需要审阅新草稿时显式设为 `false` |
| `RECAP_RELEASE` | 正式生产构建设为 `true`，启用上线资料检查 |

隐私政策与服务条款已补齐中英文正文、章节目录、联系信息及 Apple 官方链接。内容覆盖照片与本地助手、权限、诊断反馈、第三方服务、保留删除、会员订阅、测试交易及消费者权益。当前文件已按用户发布指示定稿，正常加入 sitemap。需要审阅后续草稿时设置 `LEGAL_CONTENT_APPROVED=false`，页面会显示待审阅并设置 `noindex`，同时从 sitemap 排除。公开测试邀请与功能核对仍由 `npm run release:check` 单独检查。

## 当前生产部署

GitHub 仓库 `Jeffery-Ho/Recap-landing` 的 `main` 分支连接 Vercel 项目 `recap-landing`，推送到 `main` 后自动部署生产环境。构建命令为 `npm run build`，输出目录为 `dist`。线上地址为 `https://www.recapmoments.app/`，根域名会 308 到 www。canonical、Open Graph、hreflang、sitemap 与 robots 一律使用 www。搜索引擎应提交 `https://www.recapmoments.app/sitemap.xml`。原 `/v2/` 预览已退役，由 `vercel.json` 与 `public/_redirects` 永久跳转到对应根路径。发布后需核对 Vercel 部署状态、根路径页面，以及 `/v2/` 的 301 跳转。

## Cloudflare Pages（备选部署）

使用 Git 集成，项目根目录为本目录，构建命令 `npm run build`，输出目录 `dist`。使用 Node 24。生产环境填写上述配置并将 `RECAP_RELEASE=true`；分支预览保留 `RECAP_RELEASE=false`。

资料检查通过且邀请可用后，在 Pages 关联 `recapmoments.app` 和 `www.recapmoments.app`。`public/_redirects` 已提供 apex 到 www 的 301 规则，与当前 Vercel 生产跳转一致。配置域名后仍需检查 DNS、HTTPS、重定向及实际安装入口。

参考：[Astro 部署](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)、[自定义域名](https://developers.cloudflare.com/pages/configuration/custom-domains/)、[重定向](https://developers.cloudflare.com/pages/configuration/redirects/)。本项目尚未部署至 Cloudflare。

## 内容与素材

文案与 Absolute 价格集中在 `src/data/site.ts`，更新日志在 `src/data/releases.ts`，法律正文与独立更新日期在 `src/data/legal.ts`。首页由 `src/components/sections/` 中的区块编排，功能动效场景在 `src/components/scenes/`，动效脚本为 `src/scripts/motion.ts`。设计规范见 [design-tokens.md](docs/design-tokens.md)。法律章节使用稳定的中英文对应锚点；启用 JavaScript 时语言切换保留当前章节。

- [实施 TODO](docs/landing-page-todo.md)
- [素材来源与功能证据](docs/asset-sources.md)
- [验收记录](docs/validation.md)
- [App Store 名称、副标题与关键词](docs/aso.md)
- [更新记录](changelog.md)
