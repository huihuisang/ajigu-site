# Go Sleep 指南发布与收录提交

2026-12-07。灰桑明确要求本次发布，并持续授权后续 Go Sleep SEO 任务直接推送、发布，然后提交 GSC 和 Bing。授权边界见 [长期约定](../../memory/gosleep-seo.md)，定时任务已同步。

## 发布

- 将 [指南改动](002-seo-guides.md) 单独复制到最新 main，未夹带旧工作区其他产品和文案任务的改动。原工作区保存在 jj change `xuswkxrr`（当时提交 `cad4d3be326e`）。
- 生产源码：`5ad2ab408ec83aedf2f1aa2b01f5f2099a94ff1d`。
- [发布流水线](https://github.com/huihuisang/ajigu-site/actions/runs/47737215725)：完整验证通过，部署第三次尝试成功。第一次 Pages 返回平台部署失败；第二次因重跑留下两个同名临时 github-pages 包而失败。仅删除本轮两个可重建的临时 Pages 包，保留 ajigu-com 与 browser-evidence，再重跑部署成功。
- 本地和云端完整验证、格式检查、77 项单测、构建产物检查均通过；指南专项覆盖 39 个产品入口、29 个目录、95 个文章链接。云端浏览器、布局、视觉、导航、联系页、语言、下载和旧域名跳转检查均通过。
- 回读线上 site-release.json 确认源码版本；五篇指南、英文产品页与指南目录共七个页面均 HTTP 200、唯一 H1、自引用 canonical；站点地图有 157 个 URL，含五篇指南。

## GSC

属性 `sc-domain:ajigu.com`。

- 成功提交 `https://ajigu.com/sitemap.xml`，界面状态 Success，提交和读取日期均为 12 月 7 日，发现页面数 157。
- 五个页面均收到 “Indexing requested” 与加入优先抓取队列的确认：`night-sounds`、`record-sleep-talking-iphone`、`no-sleep-recordings`、`partner-snoring-recordings`、`snoring-score-sleep-apnea`。
- 原有 night-sounds 页面检查已在 Google 索引中，本次请求更新；四篇新文的请求被接收不等于已收录。未重复提交催促。

## Bing

使用站点已有 IndexNow key，经线上文本文件核对后向 `https://www.bing.com/indexnow` 提交五篇指南、指南目录和英文产品页共七个变更 URL。返回 HTTP 200，表示请求已接收；未声称七页已收录。

当前 Bing Webmaster Tools 账号的 ajigu.com 验证 key 与线上 XML 不同，因此保留原验证配置，使用 IndexNow 完成本轮 Bing 提交。

## 证据与限制

回执留在仓库外 `/Users/ajigu/.codex/seo-evidence/gosleep/2026-12-07-release/`：线上检查、部署结果、GSC sitemap 和五篇单页确认、Bing IndexNow 回执、本地 SEO 检查及 `sha256.json`。它们是本机证据，不对外发布账号页面。

本轮登记目录 `878ac7247f1c401fa2bb2868d9ea7b66` 在验证与远端匹配且无运行进程后按门槛清理；原草稿阶段的旧登记目录不在本轮清理范围。后续观察实际抓取、收录和非品牌曝光，不能将提交成功当成 SEO 增长结果。
