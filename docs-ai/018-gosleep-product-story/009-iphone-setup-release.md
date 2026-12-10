# 2026-12-10 设备设置与中断指南发布记录

## 五项交付

[研究与取舍](008-iphone-setup-research.md)中的五个完整章节：

1. [安全摆放、手机壳与麦克风遮挡](https://ajigu.com/gosleep/guides/record-sleep-talking-iphone/#step-2)：扩写原设置章，保留锚点。
2. [蓝牙配件与录音输入](https://ajigu.com/gosleep/guides/record-sleep-talking-iphone/#step-7)：新增完整对照与失败回退。
3. [来电及其他音频中断](https://ajigu.com/gosleep/guides/no-sleep-recordings/#step-6)：核对会话时间，不假定自动恢复。
4. [存储不足时保留有用录音](https://ajigu.com/gosleep/guides/no-sleep-recordings/#step-7)：区分本机/云容量、卸载/删除、旧文件保留。
5. [橙色麦克风指示灯](https://ajigu.com/gosleep/guides/night-sounds/#orange-microphone-indicator)：区分使用/最近使用、保存与上传，按正常结束及权限操作核对。

只改三篇既有指南，目录仍为六篇。没有重复昨日的分数、响度、转写、手表和删除副本主题，没有新增相近 URL。最终正文、页面标题和描述见内容源码；原始搜索样本和 GSC 明细仅留本机。

## 验证与交付边界

持续授权按 [memory/gosleep-seo.md](../../memory/gosleep-seo.md) 执行。独立副本先同步已在正式分支发布的其他产品改动，未切换共享工作区或夹带其未发布内容。源码提交仅含本轮五个文件。

格式、类型检查、77 项单元测试、构建及输出验证通过；指南专项覆盖 39 个产品入口、31 个目录、248 个文章链接，另有 44 个编辑页和 24 个内嵌片段。六篇 Go Sleep 指南的 canonical、内链与锚点检查通过：三篇实改页为 12 月 10 日，另外三篇保持 12 月 8–9 日。Ego 本地在 390px/1440px 下三页无横向溢出、H1 唯一，新增锚点可定位。

本轮没有执行实际通话、整夜录音、蓝牙录音路由或删除数据实验；网页操作建议不等于 Go Sleep 实机行为的验证。保留助听设备需求与重要联系人，不为录音建议关闭关键联系路线。

生产源码 `68178b57776cd6c22eff93a3d8490adae8c835df`，发布流水线 [48445035607](https://github.com/huihuisang/ajigu-site/actions/runs/48445035607)。完整云端验证与生产部署均成功。正式站 site-release.json 回读为同一源码，三篇文章 HTTP 200、唯一 H1、自引用 canonical、修改日期与新正文均正确，核对 78 个内部链接及相关锚点。根 sitemap 有 312 个 URL，包含正式分支其他产品已发布内容。Ego 正式站在 390px/1440px 下均无溢出、可见图片正常。随后正式分支的 TUTU 提交是本轮源码后代，未改 Go Sleep 文件；发布记录同步到其后。

## 收录观测与提交

晨间 API 六篇中五篇 PASS，canonical 一致；昨天新报告页已收录、最近抓取为 12 月 9 日 01:36:53 UTC。录梦话页 API 仍为 unknown，昨日浏览器为 discovered，属于接口/时点差异，不能写成掉索引。性能仅到 12 月 7 日且两周各一曝光，不能评价最近内容的增长效果。

GSC 根 sitemap 收到 Sitemap submitted successfully；提交时表格短暂保留旧数 232，稍后回读显示提交/读取均为 12 月 10 日、状态 Success、发现数 312，与线上 sitemap 条目数一致。发现数不等于收录数。排障指南收到 Indexing requested 和优先抓取队列确认。隐私概览首次请求返回 Oops! Something went wrong / We had a problem submitting your indexing request；保存回执并等待后重试一次，仍返回同样的临时提交错误。没有成功入队确认，不报告为已接收，也未无限重试或绕过验证。该页原已收录，新章节更新仍通过成功的 sitemap、内链和 Bing 提交供发现；下轮先复核抓取状态，再按需要处理。此次没有出现明确要求人工处理的验证码或配额提示。录梦话页昨日已有请求，本轮通过 sitemap、内链与 Bing 发现更新，不为催促重复请求。

Bing 沿用线上核对通过的既有 IndexNow key，提交三篇指南、指南目录和产品页五个 canonical URL，返回 HTTP 200。未新建 key 或覆盖账号验证 XML；接收不表示已抓取或收录。

## 本机证据与产物

本机证据目录 `/Users/ajigu/.codex/seo-evidence/gosleep/2026-12-10-release/` 保留免费样本、公开搜索、Apple 正文、GSC 基线、验证日志、SEO/浏览器检查以及部署与提交回执；账号内容不入库，哈希校验表随最终证据归档。

登记任务 `a48b2c0ecc4644438adf0addce0fdbbc` 仅在验证、源文件与远端提交匹配、空闲检查通过后清理本轮可再生产物；独立源码副本、证据和其他任务产物保留。
