# 2026-12-09 指南发布与收录回执

## 交付

[研究与完整章节安排](006-report-guide-research.md)中的五项内容已发布：

1. [录梦话是否需要 Apple Watch](https://ajigu.com/gosleep/guides/record-sleep-talking-iphone/#step-5)
2. [为什么没有梦话文字转写](https://ajigu.com/gosleep/guides/record-sleep-talking-iphone/#step-6)
3. [缺失分数与零分的区别](https://ajigu.com/gosleep/guides/read-sleep-sound-report/#step-1)
4. [相对响度的适用范围](https://ajigu.com/gosleep/guides/read-sleep-sound-report/#step-2)
5. [删除录音及其其他副本](https://ajigu.com/gosleep/guides/night-sounds/#delete-sleep-recordings)

新增一篇报告解读指南，两篇旧指南共补三章，目录现为六篇。具体主词、相关表达、需求证据和素材缺口见研究记录；没有将宽词月量分配给长尾，没有宣称语音转写、校准声压测量或医学诊断能力。

## 验证与发布

灰桑本轮再次确认持续授权：以后验证后直接 push 发布，再提交 GSC 和 Bing。沿用[长期约定](../../memory/gosleep-seo.md)，只提交本次六个文件；独立副本先同步正式分支中已发布的 Moodsk 改动，未切换或夹带共享工作区的未发布内容。

- 同步后的格式检查、类型检查、77 项单元测试、完整构建和构建输出验证通过。指南专项覆盖 39 个产品入口、29 个目录、102 个文章链接，44 个编辑页和 24 个内嵌片段。
- 六篇 Go Sleep 指南的 canonical、修改日期、锚点核对通过：三篇变更页为 12 月 9 日，另三篇保持 12 月 8 日。保留概览旧章节锚点；新报告页进入正式 sitemap。
- 源码 `e768d24af1f6e1bc515fbe0c470636b096b94ea7`。[完整云端验证与生产部署](https://github.com/huihuisang/ajigu-site/actions/runs/48203272635)均成功。
- 正式站 `site-release.json` 回读为同一源码。三篇文章 HTTP 200、唯一 H1、自引用 canonical、日期和五章正文均正确，检查 56 个内部链接及相关锚点；目录和英文产品页可访问，根 sitemap 共 164 个 URL（含正式分支其他产品已发布内容）。
- Ego 浏览器分别在 390px/1440px 回读三页，无横向溢出，唯一 H1，可见图片加载正常。本轮没有执行或声称实机录音、删除用户数据或医学测试。

## 搜索引擎回执

GSC 根 sitemap 收到 Sitemap submitted successfully。提交与读取日期均显示 12 月 9 日、状态 Success；发现页数暂显示旧值 161，不能等同线上 sitemap 的 164 条，也不能据此判定新增页已收录。新报告页和录梦话页在请求前均为 Discovered - currently not indexed，暂无抓取记录；已发现不等于已抓取。

新报告页和更新后的录梦话页均通过请求中的实时检查，收到 Indexing requested 和加入优先抓取队列的确认。两页各请求一次；没有遇到需要人工处理的验证码或配额阻塞。请求被接收不等于已经抓取或收录。

Bing 沿用线上核对通过的站点现有 IndexNow key，向 `https://www.bing.com/indexnow` 提交三篇变更指南、指南目录和产品页五个 canonical 地址，返回 HTTP 200。未更改 Bing 账号验证 XML、未新建 key；接收不代表收录。

性能与发布前收录观测见研究记录；最新性能数据仅到 12 月 6 日，小样本无法评价本轮效果。

## 证据与产物

本机证据位于 `/Users/ajigu/.codex/seo-evidence/gosleep/2026-12-09-release/`：实际搜索样本、GSC 性能/查询与发布前检查、验证日志、SEO 和浏览器线上回读、生产版本、部署结果、GSC 提交及 Bing 回执。原始账号页面和不透明检查链接只留本机，校验表保存证据哈希。

登记任务 `13128bde332c44d3be09561f7aa9334c` 的本轮可再生产物仅在验证记录、源文件/远端提交匹配和空闲门槛全部满足后清理。独立源码副本与长期证据保留，不处理其他任务产物。
