# 12 月 16 日：声音回听与分享发布记录

五个完整章节及证据见 [023](023-sound-listening-research.md)。源码 `658ec5e5a218b2ae0496dff85f0eeabd4a85ec8d`，已按授权推送；两次同步 main，只包含本批 Go Sleep 三个源码/配置文件及两份研究文件。五项分别处理宠物声音归属、邮件附件过大、旅行时区、难辨梦话和耳机回放；目录仍 16 篇，旧锚点保留。

`pnpm format:check`、`pnpm verify`（77/77 单元测试、类型、构建和构建检查）通过。首次额外 Guide 浏览器回归因 page/context/browser 被关闭而失败，独立重跑通过；同步最新已发布 main 后重新执行格式、类型、构建、构建检查、Guide 回归和五页 SEO 校验通过。五页 122 条 Go Sleep 内链、H1、canonical、修改日期和新增锚点通过；320/390/1440 宽无横向溢出，五个手机章节截图均实际查看。没有做真机录音、邮件或时区测试。

[部署 49689478055](https://github.com/huihuisang/ajigu-site/actions/runs/49689478055) 完整 CI 与 Pages 部署成功，线上 sourceRevision 与本批源码一致。五页 HTTP 200、122 条内链、canonical、日期、锚点及 16 篇目录回读通过；根 sitemap 394 条。

GSC 根 sitemap 提交成功，最终列表显示 12 月 16 日提交和读取、Success、394 条发现页面，不是收录数量。九个不同 URL 的单页请求均收到 `Indexing requested`：本轮五个更新页，以及昨日未接收的午睡、裁短、Notes、评分四个页面；AirDrop 和报告同时覆盖昨日与本轮。中途 URL 检查界面等待超时，确认停留在上一个成功回执后重新打开 sitemap，再对尚未请求的 URL 操作，没有重提已接收的页面。Bing IndexNow 根 key 验证通过，本轮五页加目录和产品首页共七条 HTTP 200。接收不代表抓取或收录；昨日两新页请求前已发现未收录。
