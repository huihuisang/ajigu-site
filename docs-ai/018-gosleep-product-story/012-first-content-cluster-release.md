# 竞品方法首批内容发布与索引回执

日期：2026-12-10。灰桑明确要求开始实施，研究与页面决策见 [011](011-first-content-cluster.md)，方法见 [010](010-competitor-content-playbook.md)。本轮是晨间设置/排障批次之后的新增实施，交付两篇独立完整指南和三项完整章节。

## 已交付内容

1. [独睡时如何观察自己是否打鼾](https://ajigu.com/gosleep/guides/how-to-know-if-you-snore-when-you-sleep-alone/)：完整发现流程、有效记录检查、回听、示例日志和限制。
2. [Voice Memos 与睡眠录音 App 怎么选](https://ajigu.com/gosleep/guides/voice-memos-vs-sleep-recorder-iphone/)：完整选型指南，快速对比、各自工作流、费用/隐私/保留边界及选择检查；披露来自 Go Sleep 项目，不声称独立性能测试。
3. [鼾声听感与回听步骤](https://ajigu.com/gosleep/guides/night-sounds/#guide-section-1)：原短段扩为完整章节，直接承接已有 GSC 的声音文字查询线索。
4. [语音样声音与不确定来源](https://ajigu.com/gosleep/guides/night-sounds/#guide-section-2)：完整区分和不确定性记录流程，与既有转写说明互链。
5. [整理材料供就诊沟通](https://ajigu.com/gosleep/guides/read-sleep-sound-report/#step-3)：先问接收渠道和格式、最少必要上下文、隐私和文件回放检查，不把音频当临床检验。

目录从六篇变八篇，现有概览问答与录梦话页提供入口，新页相互连接并回到已有操作/排障。声音解释同任务留原 URL，发现与工具选择是不同用户结果，新增独立页。未新增追踪 SDK、伪造音频、医学审阅或实机实验。

## 验证与发布

独立副本先同步正式 main 中已发布的其他产品改动，只提交 Go Sleep 本轮五个文件，保留共享工作区。格式、类型、77 项单元测试、构建及输出检查通过；指南专项覆盖 39 个产品入口、31 个目录、258 个文章链接，52 个编辑页和 24 个内嵌片段。新 URL 上线前确认 HTTP 404，没有覆盖已存在页面。

第一版源码 `2f2935aaa10b6ca7100a1c985a112156e418c78c`，[云端完整验证与部署](https://github.com/huihuisang/ajigu-site/actions/runs/48485540925)成功。正式回读五页均为 HTTP 200、唯一 H1、自引用 canonical、日期正确，110 个内部链接及相关锚点通过；八篇目录及根 sitemap 两条新地址均可发现，根 sitemap 共 322 条（含其他产品内容）。

正式站 390px 截图发现比较表虽不横向溢出，但自动列宽会把长行名拆成碎片；几何通过不代表文字可读。修正为短行名、固定列宽、单元格留白及主题边线。局部使用既有语义颜色，未修改共享布局或其他产品。构建输出已确认列宽和标签与 390px 验证方案一致，正式站截图复核通过：390px 行名正常单行，单元格有留白和边线；320、390、1440px 均无横向溢出。320px 窄视口仍允许标签换行，未宣称所有宽度单行。

补发源码 `21f639bef111fd4aa06e38e54739eb1a04084723`，[补发流水线](https://github.com/huihuisang/ajigu-site/actions/runs/48490614367)完整云端验证与部署均成功。正式站 site-release.json 回读为补发源码，五页正文、canonical、修改日期、110 个内部链接与锚点再次通过，目录八篇与 sitemap 322 条核对一致。

Voice Memos 当前商店显示免费；Go Sleep 免费下载含内购，公开版 1.0.5 的保留限制与设备端分析已核实。Apple 官方说明核实转写的支持条件，正文未给不支持的设备/语言许诺。医疗材料只核实一般听感与临床评估/日志边界，不移用竞品医学能力。

## GSC 与 Bing

第一版部署回读通过后，GSC 根 sitemap 收到 Sitemap submitted successfully。独睡新指南检查显示 Discovered - currently not indexed、暂无抓取，随后请求收到 Indexing requested 和优先抓取队列确认。该结果只表示请求接收。

比较新指南在补发上线且回读通过后顺序请求，同样收到 Indexing requested 和优先抓取队列确认；两篇新页请求前均为已发现但未收录，本轮提交被接收不等于已经抓取或收录。不催促重提已接收的独睡 URL，也不重试晨间旧概览的失败请求。

首次 Bing 提交遇 Node fetch/HTTP2 连接关闭，无 HTTP 状态和接收回执，状态不确定，没有报告成功。补发后重新核对既有 key，以 HTTP/1.1 对本轮七个变更 canonical 地址提交一次，返回 HTTP 200，收到接收回执；没有更换 key 或覆盖 Bing 账号验证 XML。接收不代表收录。

## 证据与临时产物

本机证据目录 `/Users/ajigu/.codex/seo-evidence/gosleep/2026-12-10-first-content-cluster/` 保存免费关键词、两组 Google 样本、Apple 正文、源内容、验证日志、上线前后路由、SEO/浏览器数据、比较表前后截图、部署和索引回执。原始账号信息和链接标识不入库，最终保留 SHA-256 校验表。

任务 `8ae0697d3ddd45489b5579bb42151380` 只有在源码、成功验证与远端提交匹配、产物空闲时才清理本轮可再生输出；保留源码副本和长期证据，不清理共享缓存或其他任务材料。

