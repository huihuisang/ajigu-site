# 12 月 14 日：小组件与私人回看发布记录

研究及五项正文见 [019](019-widget-and-private-review-research.md)。本批内容源码 `f968e97ad2927735bb73f0bdec32a0851be6d12b`，只含 Go Sleep 三个源码/配置文件与两份研究证据；先同步已发布 main，不夹带他人未发布修改。两个新完整 Guide，加排障、报告、裁短三个完整章节，目录 12→14。

## 已执行验证

初始 `pnpm format:check`、`pnpm verify`（含 77/77 单元测试、类型检查、构建与构建检查）、`pnpm test:guides` 通过。同步 main 后重跑格式、类型、完整构建、构建检查、Guide 回归及五页专属校验通过。320/390/1440 三档五页无横向溢出，两篇新页首屏及三个完整章节手机截图人工查看正常。预览进程已停止。本轮没有真机录音/小组件/Notes 交互测试，没有模拟器或原生改动。

五个目标页独立 H1、自引用 canonical、原锚点及新 9/7/6 锚点、当天 Article dateModified 均通过；109 条 Go Sleep 内部链接（含片段）可解析，目录 14 篇，同步后的根 sitemap 369 URL 含两新页。本批 lastmod 仅改五篇，沿用旧布局和已存在插图。构建及截图留在登记目录和仓库外证据目录，非产品材料不提交。

## 部署与搜索引擎

[部署 49190682691](https://github.com/huihuisang/ajigu-site/actions/runs/49190682691) 完整 CI 和 Pages 部署成功。线上 `site-release.json` 的 sourceRevision 与本批源码相同。五页 HTTP 200、109 条内部链接、十四篇目录、根 sitemap 369 条及两新 URL 已回读通过。初始同步前本地 sitemap 为 361；同步 main 后本地与线上均 369，集合比较无差异，不把其他产品已发布 URL 增量计为本批产量。

两新页手机端实读无横向溢出，现有报告图片各四处均解码完成、naturalWidth 692；首屏截图已查看。不将网站展示验证表述为公开版 App 的真机操作测试。

GSC 根 sitemap 已收到 `Sitemap submitted successfully` 回执；最终列表显示 12 月 14 日提交/读取、Success、369 条发现页面（不是收录数量）；单页请求：两篇新指南（小组件、Notes）和排障页三项均收到 `Indexing requested` 优先抓取队列回执；新页请求前为 URL unknown，排障页已收录。报告页在下一项请求时收到 `Quota Exceeded`，未获接收，遂停止，裁短页未尝试。报告页本身仍显示已收录，不把更新请求失败写成页面掉索引。待下一轮先核对抓取与更新发现情况，有额度且仍需时补交报告页和裁短页，不重交已经接收的三项催促。既有 IndexNow 根 key 文件实际 HTTP 200 且内容吻合，Bing 接收五个变更 Guide 加目录和产品首页共七条，HTTP 200；接收不等于抓取或收录。

研究时十二篇检查八篇 PASS，Focus/裁短新页与两篇旧页已发现未收录。排障、评分有 12 月 13 日新抓取。final 11-28–12-11 的前后七日均 1 曝光、0 点击，查询缺失与样本量不支持增长结论。本机证据 `/Users/ajigu/.codex/seo-evidence/gosleep/2026-12-14-release/`，私有账户与原始检查链接不入库。
