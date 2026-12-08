# 2026-12-08 指南发布与收录回执

## 已交付

[研究与正文安排](004-daily-guide-chapters.md)中的五个完整英文章节已发布到原有 URL，保留同一搜索意图的页面归属：

1. [锁屏录音的短会话检查](https://ajigu.com/gosleep/guides/record-sleep-talking-iphone/#step-4)
2. [报告仍在但旧片段无法播放](https://ajigu.com/gosleep/guides/no-sleep-recordings/#step-5)
3. [风扇、白噪音与声音来源](https://ajigu.com/gosleep/guides/partner-snoring-recordings/#step-5)
4. [跨夜比较与记录日志](https://ajigu.com/gosleep/guides/snoring-score-sleep-apnea/#step-5)
5. [导出片段而不发布到 Discover](https://ajigu.com/gosleep/guides/night-sounds/#export-a-clip-without-publishing)

每项的主词、相关表达、研究依据和取舍在前一记录；标题、描述和完整正文在对应页面及内容源码。五个长尾未获得月量，不把宽词 `snore recorder` 的美国月量估计 140 分摊给它们。

## 验证与发布

- 本地完整验证与格式检查通过，指南专项覆盖 39 个产品入口、29 个目录、99 个文章链接；五页的章节、canonical、Article 修改日期、sitemap 及内链锚点检查通过。Ego 浏览器在 390px/1440px 下无溢出、唯一 H1、图片加载正常。
- 持续授权来自 [Go Sleep SEO 自动发布约定](../../memory/gosleep-seo.md)。只提交本轮六个文件，推送前同步到已在远端的 Moodsk 提交，未夹带原工作区未发布内容。
- 生产源码 `7516aebc327844f69ccab28b5d97802bbfaca66f`。[云端流水线](https://github.com/huihuisang/ajigu-site/actions/runs/47959940679)完整验证和首次部署均成功。
- 生产回读确认版本，五个完整章节均存在、Article 日期为 2026-12-08，五篇指南及目录/英文产品页共七页 HTTP 200、唯一 H1、自引用 canonical；根 sitemap 有 161 个 URL。
- 随后的 TUTU 提交 `b0a9541779bccaed0d8dfa9e11fac8371cfca45c` 是本轮源码的后代，未改变 Go Sleep 相关文件；发布记录同步到最新 main。

## GSC 与 Bing

GSC 属性 `sc-domain:ajigu.com`：

- 根 sitemap 提交成功，页面显示 Success，提交与读取日期均为 12 月 8 日，发现 URL 数 161。
- 锁屏录音指南与隐私/导出概览的更新请求均收到 “Indexing requested” 和加入优先抓取队列确认。其余三篇更新通过 sitemap 和真实内链发现，没有为催促而重复提交昨天的请求。
- 晨间检查五页中四页已收录，canonical 一致；录梦话指南当时仍未知。该检查早于今日部署，本轮提交被接收不等于新的内容已抓取或收录。性能数据只到 12 月 5 日，不能报告昨日/今日改动的流量效果。

Bing：沿用线上核对通过的现有 IndexNow key，经 `https://www.bing.com/indexnow` 提交五篇指南、目录和英文产品页七个变更地址，返回 HTTP 200。未覆盖当前 Bing Webmaster Tools 账号不匹配的 XML 验证配置，也没有创建第二个 key。接收不代表收录。

## 证据与产物

完整本机证据位于 `/Users/ajigu/.codex/seo-evidence/gosleep/2026-12-08-release/`：搜索样本、GSC 查询与发布前收录状态、浏览器与 SEO 检查、生产回读、部署结果、GSC sitemap/两篇请求、Bing IndexNow 回执，以及 `sha256.json` 校验表。账号页面和不透明检查链接只留本机，未公开原始回执。

本轮独立副本登记任务 `c355139b604743648276e9c25dff1894` 在验证、远端匹配和空闲检查通过后清理其可再生产物；独立源码副本保留。原目录中先登记的 `2bec8516d1874dd0be7c6d91fc744c1c` 未生成验证产物，未冒领为已验证任务或清理其他任务内容。

未来定时任务已修正不存在的 TUTU `010-daily-long-tail-guides.md` 引用，改读 Go Sleep 的长期约定。后续观察真实抓取、收录与非品牌曝光；不将单日小样本或请求回执当作增长证明。
