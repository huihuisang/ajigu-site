# Go Sleep SEO 自动发布约定

## 后续选题与文章结构

2026-12-10，灰桑要求借鉴 App Store 高下载量睡眠 App 的官网长尾内容。后续执行先读 [竞品内容借鉴规范](../docs-ai/018-gosleep-product-story/010-competitor-content-playbook.md)：学习 ShutEye 的问题簇、BetterSleep 的场景/比较页、Headspace 的开头要点与段内演示；扩大到声音记录实际可承接的发现、理解和工具选择问题，避免每天只写设置/排障。选题仍须真实需求及当前功能证据，同任务优先旧 URL，不同意图才独立页面。每次说明参考竞品页面与本站具体帮助，正文原创，比较页披露利益关系，不移用医学能力或虚构审阅。每日五项及已授权发布/提交流程不变。下载估计不是 SEO 成效证明。

## 发布授权

首批竞品方法已于 2026-12-10 实施上线：新增独睡观察指南与 Voice Memos/睡眠录音工具比较指南，另扩写鼾声听感、语音样声音区分和就诊沟通三个完整章节，目录现有八篇。研究/正文安排见 [011](../docs-ai/018-gosleep-product-story/011-first-content-cluster.md)，发布与索引回执见 [012](../docs-ai/018-gosleep-product-story/012-first-content-cluster-release.md)。后续不要重复这些任务，也不要把比较页写成独立实测排名。

2026-12-07，灰桑在 Go Sleep SEO 聊天明确要求：“发布，以后直接push 发布 然后提交 gsc 和 bing 收录”。

持续授权仅用于 Go Sleep 网站 SEO 内容：研究与实施 → 必要验证 → 只提交本次文件 → jj git fetch 同步 main → jj git push 推送发布 → 等待部署成功 → 回读线上正文、canonical、内链和 sitemap → GSC sitemap/重要变更页请求编入索引 → Bing Webmaster Tools 或 IndexNow 提交变更 URL。

无需逐次询问发布权限。该指令更新此前该任务“只交草稿、发布另行授权”的限制；不扩大到其他产品、付费服务、破坏性操作或强推。原有未发布变更必须保留，不夹带发布。登录、验证码、权限、配额或部署失败时如实报告，正常验证失败先修复。区分提交被接收、抓取和实际收录，不承诺收录或排名；不重复提交同一 URL 催促。

定时任务：Go Sleep · 每日长尾词与 Guide，每天北京时间 09:00，在原 Go Sleep 聊天回报结果；任务配置已同步持续授权。

本轮 Bing 入口的当前账号显示 ajigu.com 未验证，线上 XML 属于另一验证 key；不覆盖原验证配置。已验证并成功使用站点现有根目录 IndexNow 文本 key 向 Bing IndexNow 批量提交；后续可沿用该方式，无需创建第二个 key。HTTP 200 表示接收，不表示收录。

2026-12-10 待复核：`/gosleep/guides/night-sounds/` 的实质章节更新在 GSC 单页请求中连续两次返回临时提交错误，未获入队确认；sitemap 已 Success（312 条），该页及其他变更已获 Bing IndexNow HTTP 200。该页本身已收录，下轮先看最近抓取及更新发现情况，按需处理，不为催促连续重复提交。排障指南同轮请求已接收，录梦话页沿用昨日请求。

## 2026-12-11 批次与回执

新增睡姿观察完整指南，强调 reported position 与事件时刻实际姿势的区别；声音概览补口鼻来源与磨牙检测边界，报告页补次数/时长/最长事件及声音时间线/睡眠分期，共五项不同问题。目录九篇，研究见 [013](../docs-ai/018-gosleep-product-story/013-position-and-report-research.md)，验收回执见 [014](../docs-ai/018-gosleep-product-story/014-position-and-report-release.md)。后续勿重复这些任务；公开版 1.0.5 没有因本次内容而新增医学分期、磨牙专项检测或持续姿势测量承诺。

GSC 完整数据仍截止 12 月 8 日，两个连续七日窗口各 1 曝光、0 点击，仅一个可见非品牌声音文字查询。美国英语 Google 样本保留实际地理/个性化限制，Semrush 单词样本 20/月仅属第三方估计，不外推总量。八篇检查六篇 PASS；独睡新页已收录，比较页尚无收录线索，录梦话已发现未收录，不重复催促。

本轮源码 `5e8bf03d5b5febd4100eddbfaf5a74c2f29b82c6` 完整 CI 与部署成功，正式站版本吻合，三个变更页和 77 条内链验收通过。GSC 根 sitemap 提交成功；睡姿新页请求已接收，报告页更新请求因 `Quota Exceeded` 未接收，声音概览未继续请求。下轮先检查两个更新页的最新抓取，再在有额度且仍需要时补交，不重提已入队的新页催促。Bing IndexNow 五条 HTTP 200。已接收不代表收录。

## 2026-12-12 内容与回执

本轮新增“为什么睡眠 App 结果不同”完整指南，另补夜间咳声回听、梦话不是秘密或梦境证据、独立检查 Clock 闹钟、跨午夜按会话起止时间找记录四个完整章节。研究见 [015](../docs-ai/018-gosleep-product-story/015-sound-meaning-and-comparison-research.md)，实际部署与提交通知见 [016](../docs-ai/018-gosleep-product-story/016-sound-meaning-and-comparison-release.md)。目录现有十篇，后续勿重复这些任务。没有声称两款 App 同时录音可用、自动恢复、按固定日期归档或医学准确性；示例不是实测。

今日九篇检查七篇 PASS，昨日睡姿新页已收录（12 月 11 日 06:44:47 UTC 抓取），录梦话仍已发现未收录、Voice Memos 比较页 API 仍 unknown；不因未收录重复催促。final 查询截至 12 月 9 日，前后七日各 1 曝光/0 点击，不能评价本轮或昨日流量增长。Semrush 美国宽词样本 `snore score` 90/月仅是第三方估计，不分配给长尾；Google 实际 IP 显示美国加州，仍有个性化限制。

本轮源码 `ac6e906ad519db7d03f765c134474b5af94fb1a3` 完整 CI 与部署成功，正式站版本相同，四个变更页及 114 条内部链接回读通过。GSC 根 sitemap 提交成功；声音概览、新结果比较指南、报告页、录梦话页四项请求均已接收，优先队列回执已保存。此前声音概览未入队和报告页额度阻塞的“请求接收”待办已解除，后续只核对抓取与收录，不重复催交。本轮 Bing IndexNow 六条 HTTP 200。新比较页、录梦话页请求前仍未收录，不把接收当收录。

## 2026-12-13 内容与回执

本轮新增 Sleep Focus 与声音录音分工、Photos 裁短导出睡眠视频两篇完整指南；排障页加换机检查，工具比较页加文件位置，评分页加 CPAP 期间观察边界，共五项不同任务，目录现有十二篇。研究与关键词见 [017](../docs-ai/018-gosleep-product-story/017-export-and-continuity-research.md)，实际发布和索引结果见 [018](../docs-ai/018-gosleep-product-story/018-export-and-continuity-release.md)。后续勿重复这些任务，勿声称 Focus 自动启动录音、Go Sleep 内置视频剪辑、万能换机恢复或 CPAP 治疗监测。

今日十篇检查八篇 PASS，昨天结果比较新页已收录；声音概览/报告页有 12 月 12 日新抓取，但未直接核对 Google 所存章节全文。录梦话、Voice Memos 比较页仍已发现未收录，不因此催促已接收请求。final 查询截至 12 月 10 日，前后七日各 1 曝光、0 点击，不能判断增长。美国免费宽词 `sleep recorder iphone` 20/月是第三方估计，不分配给五个长尾。

本轮源码 `2addfb13d9ecb14c6a781bca924ad888d4a5890d` 完整 CI 与部署成功，正式站版本吻合；五页、99 条内部链接、十二篇目录及 root sitemap 359 条通过回读。GSC 根 sitemap 提交成功，最终显示 12 月 13 日提交/读取、Success、359 条。两篇新指南、文件位置、换机与 CPAP 章节五个变更 URL 请求均接收，Bing IndexNow 七条 HTTP 200。后续先看抓取和收录，不为催促重复提交；接收不等于收录。

## 2026-12-14 内容与回执

本轮新增 Home Screen 小组件启动入口、Apple Notes 私人声音日记两篇完整指南；排障页加锁屏与强退区分，报告页加事件时间与醒来笔记对照，裁短页加无声视频排障，共五项不同任务，目录现有十四篇。研究与关键词见 [019](../docs-ai/018-gosleep-product-story/019-widget-and-private-review-research.md)，实际发布与回执见 [020](../docs-ai/018-gosleep-product-story/020-widget-and-private-review-release.md)。后续勿重复这些任务，不声称免解锁启动、自动 Notes 导入、自动检测觉醒或音频因果诊断；示例非实测。

十二篇检查八篇 PASS，排障、评分有 12 月 13 日新抓取。昨天 Focus/裁短页与梦话、Voice Memos 比较页仍已发现未收录，不为催促重复请求不变页。final 窗口 11-28–12-11 前后七日均 1 曝光、0 点击，不能判断增长。Google 实际 Texas IP 且有个性化；Semrush 美国宽词 `sleep diary` 2.9K/月仅属第三方宽词估计，不分配给精确长尾。

内容源码 `f968e97ad2927735bb73f0bdec32a0851be6d12b` 完整 CI 与 Pages 部署成功，线上版本吻合。五页及 109 条内部链接、十四篇目录、根 sitemap 369 条通过回读。GSC 根 sitemap 提交成功；小组件/Notes 两新页和排障页三项请求接收。报告页更新请求返回 `Quota Exceeded`，裁短页随即未尝试；报告页本身仍已收录。下轮先看两页抓取与更新发现，额度恢复且仍需时补交报告页和裁短页，不催促已经入队的三项。Bing IndexNow 七条 HTTP 200。接收不代表抓取或收录。

## 2026-12-15 内容与回执

本轮新增午睡声音观察、AirDrop 将导出视频传到 Mac 两篇完整指南；日记补视频附件不可加锁，报告补失真片段解释，评分页补感冒/鼻塞背景，共五项不同问题，目录十六篇。研究与证据见 [021](../docs-ai/018-gosleep-product-story/021-nap-and-video-review-research.md)，发布回执见 [022](../docs-ai/018-gosleep-product-story/022-nap-and-video-review-release.md)。不承诺专属午睡模式或短时评分，不把失真当医学严重程度，不用音频证明感冒病因/药物疗效，锁文字不锁外部视频。

十四页检查九页 PASS，昨日 Notes 新页已收录（12-14 01:46:47 UTC），排障新抓取 12-14 07:07:23 UTC。报告页仍旧抓取，裁短已发现未收录，昨天配额待办仍需按需补交；Voice Memos API 状态 unknown 不等于掉索引。final 11-29–12-12 前七日 2 曝光/0 点击、后七日 0/0，是旧曝光随窗口滚动，不是增长实验。Semrush 午睡词 N/A 不记为零，Google 实际 Fujian past activity 且个性化，不宣称美国固定排名。

源码 `255afae386ba53dac8011119151b0ddca98063c8` 完整 CI 与 Pages 部署成功，线上版本一致。五页、98 条内链、十六篇目录、根 sitemap 371 URL 回读通过。GSC 根 sitemap 提交成功，首先给报告页补交时立即 `Quota Exceeded`，本轮没有任何单页新请求获得接收；两新页、Notes/评分更新及裁短补交均未继续尝试。报告页本身仍已收录。下轮先核对抓取与更新发现、额度恢复且仍需时补交这六个 URL，不催促其他已接收且不变的页。Bing IndexNow 五个变更 Guide 加目录/首页共七条 HTTP 200；接收不等于收录。

## 2026-12-16 内容与回执

五篇既有指南分别增加宠物声音归属、邮件附件过大、旅行时区、难辨梦话和耳机回放完整章节，目录仍 16 篇。研究见 [023](../docs-ai/018-gosleep-product-story/023-sound-listening-research.md)，部署和搜索引擎回执见 [024](../docs-ai/018-gosleep-product-story/024-sound-listening-release.md)。不推断宠物身份、时区转换、梦话内容或医学结论；邮件附件与 Apple 服务按实际选项，不声称真机测试。

本次 GSC final 11-30–12-13 前七日 2 曝光、后七日 0，均零点击；查询可能隐藏，小样本不支持增长判断。昨日两新页已发现未收录，报告与评分已收录但最近抓取早于更新；配额待办按需复核。Google 结果带福州历史定位和个性化，非美国固定排名；未获取精确长尾月量。

源码 `658ec5e5a218b2ae0496dff85f0eeabd4a85ec8d` 完整 CI 与 Pages 部署成功，线上版本一致；五页 122 条内链、16 篇目录、394 条 sitemap 回读通过。GSC sitemap 成功，今日五页和昨日遗留的午睡、裁短、Notes、评分共九个不同 URL 请求均接收；AirDrop、报告同时覆盖两日更新。昨天受配额阻塞的六个页面均已获本次接收，之后只复核抓取和收录，不重复催促。Bing 本轮七条 HTTP 200，接收不等于收录。
