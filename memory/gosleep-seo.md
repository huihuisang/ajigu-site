# Go Sleep SEO 自动发布约定

2026-12-07，灰桑在 Go Sleep SEO 聊天明确要求：“发布，以后直接push 发布 然后提交 gsc 和 bing 收录”。

持续授权仅用于 Go Sleep 网站 SEO 内容：研究与实施 → 必要验证 → 只提交本次文件 → jj git fetch 同步 main → jj git push 推送发布 → 等待部署成功 → 回读线上正文、canonical、内链和 sitemap → GSC sitemap/重要变更页请求编入索引 → Bing Webmaster Tools 或 IndexNow 提交变更 URL。

无需逐次询问发布权限。该指令更新此前该任务“只交草稿、发布另行授权”的限制；不扩大到其他产品、付费服务、破坏性操作或强推。原有未发布变更必须保留，不夹带发布。登录、验证码、权限、配额或部署失败时如实报告，正常验证失败先修复。区分提交被接收、抓取和实际收录，不承诺收录或排名；不重复提交同一 URL 催促。

定时任务：Go Sleep · 每日长尾词与 Guide，每天北京时间 09:00，在原 Go Sleep 聊天回报结果；任务配置已同步持续授权。

本轮 Bing 入口的当前账号显示 ajigu.com 未验证，线上 XML 属于另一验证 key；不覆盖原验证配置。已验证并成功使用站点现有根目录 IndexNow 文本 key 向 Bing IndexNow 批量提交；后续可沿用该方式，无需创建第二个 key。HTTP 200 表示接收，不表示收录。

2026-12-10 待复核：`/gosleep/guides/night-sounds/` 的实质章节更新在 GSC 单页请求中连续两次返回临时提交错误，未获入队确认；sitemap 已 Success（312 条），该页及其他变更已获 Bing IndexNow HTTP 200。该页本身已收录，下轮先看最近抓取及更新发现情况，按需处理，不为催促连续重复提交。排障指南同轮请求已接收，录梦话页沿用昨日请求。
