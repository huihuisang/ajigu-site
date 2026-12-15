# 12 月 15 日：午睡与视频回看发布记录

研究与页面分工见 [021](021-nap-and-video-review-research.md)。源码 `255afae386ba53dac8011119151b0ddca98063c8`，仅 Go Sleep 三个源码/配置文件及两份研究证据，基于已发布 main `684a1c22`；未夹带他人未发布修改。两新 Guide 加三个完整章节，目录 14→16。只更新本批五页修改日期，旧锚点保留。

## 已执行验证

`pnpm format:check`、`pnpm verify`（类型、77/77 单元测试、完整构建与构建检查）、`pnpm test:guides` 通过。Guide 全局检查 302 条文章链接、88 篇编辑页和 24 个内嵌片段通过。本批五页的唯一 H1、自引用 canonical、Article 修改日期、旧锚点及新锚点 6/8/7 通过，98 条 Go Sleep 内链含片段均可解析。目录 16 篇，本地根 sitemap 371 条含两新页。

ego-browser 检查五页在 320/390/1440 三档无横向溢出；两新页首屏及三个完整章节 390 宽截图实际查看正常。预览进程停止，端口已核对无监听。没有真机午睡、AirDrop、Notes 或录音失真实验，不把网站验证表述为 App 功能实测。旧域声音页实际 HTTP 301 到当前路径。

## 部署与提交

[部署 49435399430](https://github.com/huihuisang/ajigu-site/actions/runs/49435399430) 完整 CI 与 Pages 部署成功。线上 sourceRevision 与本批源码相同；五页 HTTP 200、唯一 H1、自引用 canonical、修改日期、锚点及 98 条内部链接均回读通过，目录 16 篇，根 sitemap 371 条含两新 URL。两新页 390 宽首屏截图已查看，四处报告图片均完成解码、naturalWidth 692。

GSC 根 sitemap 已收到 `Sitemap submitted successfully`；最终列表为 12 月 15 日提交/读取、Success、371 条发现页面（不是收录数）；首先对报告页补交更新请求，立即收到 `Quota Exceeded`，未获接收；随即停止。两新指南、Notes/评分更新及裁短补交均未继续尝试，不写成已经提交或进入队列。报告页本身仍显示已收录，配额错误不是掉索引。下轮先复核抓取/更新发现及额度，按需要补交，不重复催促已经接收且不变的 URL。Bing IndexNow 既有根 key 通过 HTTP 200 和内容核验，五个变更 Guide 加目录/产品首页七条收到 HTTP 200。接收不等于抓取或收录。

研究时十四篇检查九篇已收录，Notes 日记新增收录线索、排障有新抓取。报告页和裁短页昨日新请求未获接收，按最新抓取及额度补交；昨天已经接收且本轮不变的页不催促。当前 final 窗口前七日 2 曝光/0 点击、后七日 0/0，不作增长结论。

原始证据在本机 `/Users/ajigu/.codex/seo-evidence/gosleep/2026-12-15-release/`，临时产物只在登记任务目录；账户、完整第三方正文和原始 GSC 检查链接不入库。

发布后远端 main 前进到 `9c0233a1`，已核实是本批源码的后继，Go Sleep 文件无差异；仅包含其他任务已发布的变更。收尾记录会基于最新 main 单独提交，不改写已发布内容。

三个章节沿用原页面 H1：`How to Read a Go Sleep Sound Report`、`Does a High Snoring Score Mean Sleep Apnea?`、`Keep a Private Sleep Sound Diary in Apple Notes`。021 中三个章节的 Title 是各自 H2，Meta 为对应页面的新描述；不是另建三个同意图页面。

同步远端已发布变更后，重新执行格式、类型、完整构建、构建检查、最新 Guide 回归及本批五页校验均通过。此时本地全站 sitemap 379 条，Go Sleep 仍 16 篇，任务文件未变；前述 371 是本批首次部署回读与当时 GSC 显示值，不把其他产品增量计为本批产量。
