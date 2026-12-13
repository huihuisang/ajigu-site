# 12 月 13 日：导出与记录连续性的五项内容

日期：2026-12-13，北京时间 09 时段。按 [竞品规范](010-competitor-content-playbook.md)沿用解释、完整操作和失败回退结构，正文原创，不复制产品功能。完整正文在 Guide 数据源，正式关键词行见 [证据表](017-export-and-continuity-evidence.csv)。

## 观测与需求

GSC `sc-domain:ajigu.com` 按 page contains gosleep，同时兼查旧子域和正式路径。本轮 final 窗口为 11 月 27 日–12 月 10 日，GSC 日期按 Pacific Time；前七日（11 月 27 日–12 月 3 日）和后七日（12 月 4–10 日）各 1 曝光、0 点击。唯一可见查询仍为 `snoring sounds in words`，已有完整章节，不重复计产量。数据是全部国家/设备的小样本，查询可能隐藏，不能推断完整非品牌占比或评价昨天内容的增长。

十篇检查八篇 PASS。昨天的结果比较指南已收录，最近抓取 12 月 12 日 07:05:55 UTC；声音概览、报告页最近抓取更新至 12 月 12 日 11:31:17、07:09:02 UTC。抓取时间晚于昨天部署，支持“有新抓取”这个观察，但未核对 Google 所存正文，不直接声称所有新增章节已进入搜索摘要。录梦话、Voice Memos 比较页都已发现未收录，不因此重复催促昨天已接收的请求。

先广泛搜集 Sleep Focus/声音播放与录音混淆、手机迁移、文件位置、分享片段编辑、CPAP 期间观察等问题，再选择五项。美国英语 Google 使用 `gl=us&hl=en`，浏览器显示美国加州 IP 定位及个性化提示；五组快照和每组 8–9 个实际结果标题链接按 DOM 顺序保存在本机，混合结果顺序不当作无个性化的固定自然排名。PAA、相关搜索只按实际界面保留，不由聚合结果编造。部分“sleep recordings”结果指 Health 睡眠历史而非音频，正文先区分来源，未将混合意图当成纯音频需求量。

Semrush 美国免费宽词 `sleep recorder iphone` 实读月量估计 20、全球 120，KD/意图/CPC 均 N/A；初始余额 4/5，使用一次，结果余额另按快照记录。宽词不是五个精确长尾的月量，不分摊、不累加；未注册试用或使用付费工具。其他任务按公开问题与功能匹配定性筛选。

## 五项交付与页面分工

1. `does Sleep Focus record snoring iPhone`；相关 `sleep mode audio recording`、`Sleep Focus vs recorder`。新完整 [Sleep Focus 指南](https://ajigu.com/gosleep/guides/iphone-sleep-focus-vs-sound-recording/)，标题 `Does iPhone Sleep Focus Record Snoring?`，meta `Sleep Focus manages bedtime distractions; a recorder captures audio. Set up the two separately and check what actually saved before relying on overnight clips.`。实际 Google 有 iPhone 是否夜间录音的解释结果；[Apple 睡眠设置](https://support.apple.com/en-euro/guide/iphone/iphaf56dceb4/ios)说明日程/Focus，不是录音功能。本站交付两项设置的完整分工、手动启动、会话时间与失败回退，不把昨天的闹钟检查换个问法重复计量。
2. `trim sleep recording video iPhone`；相关 `shorten exported snoring clip`、`share part of sleep recording`。新完整 [视频裁短指南](https://ajigu.com/gosleep/guides/trim-sleep-recording-video-iphone/)，标题 `How to Trim a Sleep Recording Video on iPhone`，meta `Shorten an exported Go Sleep clip in Photos, save a separate copy, and check its sound and private details before sharing. Keep the original recording intact.`。Google 结果以系统编辑/录音工具为主，[Apple Photos](https://support.apple.com/en-gb/104968)直接回答只分享部分视频的需求。本站将已支持的夜间片段视频导出接到 Photos 的实际工作流，区别于现有“导出到 Photos”章节：交付选择连续片段、保留副本、重放与分享检查，不说 Go Sleep 新增内置剪辑器。没有此精确长尾的独立量或专属竞品页证据，按明确的导出后操作需求筛选。
3. `snore recordings new iPhone transfer`；相关 `sleep recordings missing after phone transfer`、`iCloud sync sleep history`。在排障页新增完整 [换机检查章节](https://ajigu.com/gosleep/guides/no-sleep-recordings/#step-8)，标题 `Check missing history after moving to a new iPhone`。依据 [SnoreLab 公开换机评论及开发者回复](https://apps.apple.com/ie/app/snorelab-record-your-snoring/id529443604?platform=ipad&see-all=reviews)、[另一记录产品的云端恢复问答](https://help.tempurpedic.com/hc/en-us/articles/36896546352407-How-does-the-cloud-backup-my-information)和实际搜索；它们只证明任务存在，不证明 Go Sleep 的备份实现。正文依据 [Apple](https://support.apple.com/en-us/108770)区分同步和备份，保留旧机、分别核对报告与播放、记录实际错误，不许诺所有文件必恢复。
4. `where are sleep recordings stored iPhone`；相关 `sleep clips in Voice Memos`、`find snore recordings Files`。在工具比较页新增完整 [文件位置章节](https://ajigu.com/gosleep/guides/voice-memos-vs-sleep-recorder-iphone/#step-6)，标题 `Find the recording in the app that created it`。依据实际 Google 的历史/音频混合结果与 [SnoreLab 导出问答](https://www.snorelab.com/faq)中“可否导出音频”的具体任务。本站区分创建 App、源片段与导出副本，不提供不存在的沙盒路径，不声称私有同步必有可浏览的 Drive 文件夹。
5. `SnoreLab CPAP recording noise`；相关 `snoring recorder while using CPAP`、`CPAP sound app score`。在评分/诊断页新增完整 [CPAP 观察边界章节](https://ajigu.com/gosleep/guides/snoring-score-sleep-apnea/#step-6)，标题 `Keep CPAP treatment checks separate from room-audio observations`。Google 与 [公开 CPAP 用户讨论](https://www.reddit.com/r/CPAP/comments/1kt041w)有录音与设备结果的需求。依据 [NHLBI CPAP](https://www.nhlbi.nih.gov/health/cpap)核对治疗随访边界，不采用社区治疗建议，不停止处方治疗做实验，不给压力/漏气判断。与已有一般分数说明不同，交付治疗设备记录和房间音频的分工、设备背景记录及团队沟通回退。

三个章节沿用原页面 H1。排障页 meta 更新为 `Missing sleep clips or history after moving to a new iPhone? Check sessions, retained audio, storage, and sync before deleting original recordings.`；工具比较页 meta 沿用 `Compare Voice Memos with Go Sleep for nighttime audio: a manually reviewed recording versus detected event clips, plus privacy, transcription, and cost limits.`；评分页 meta 改为 `Understand snoring scores, compare sound observations, and keep CPAP treatment decisions with your clinician instead of relying on an app recording.`。近义词不单独建页；两个新页对应系统设置分工和视频裁短两个不同结果。

## 功能、来源和演示限制

今日浏览器确认美国公开商店 1.0.5、三类声音与免费私有 iCloud Sync。美国浏览器界面当前未显示完整旧版本史；视频保存到 Photos 的依据是此前已读的官方版本史、今日检索到的 [Apple 同 App 公开版本史](https://apps.apple.com/br/app/go-sleep-snore-recorder/id6799618137?platform=vision)中 1.0.2 记录，以及现有正式导出章节，不拿巴西价格或地区评级外推美国。未把本地开发版功能当作公开版；本地 1.0.5 送审记录只用于核对版本来源。没有为文案新做真机导出/换机/CPAP 实验，不声明本轮已实测这些交互。

Apple 文档在网页抓取工具中多次不可访问，使用 ego-browser 打开相同公开页面读取实际可见正文并留证。NHLBI CPAP 当前公开页注明更新于 2022-03-24，作为一般患者指导，不称新的临床指南。微信原方法页面仍不可访问，沿用仓库 SOP，不声称取得全文。

沿用现有报告插图，不伪造声音。后续需要补拍：公开版 Go Sleep 视频导出→Photos 裁短→另存→声音回放的连续过程；旧机/新机同一条已获同意样本的报告及播放核对；Sleep Focus 与录音状态两项分别显示。CPAP 只可用授权设备场景作房间背景说明，不拍成医疗有效性实验。本文示例均标明为假设，现有文字步骤可以独立使用。

正式路由预查：两个新 URL 均 404，产品页/目录 200，旧声音域名 301 至当前路径。原始证据位于本机 `/Users/ajigu/.codex/seo-evidence/gosleep/2026-12-13-release/`；账户标识、GSC 原始检查链接和临时截图不入库。发布与索引实际结果另记 018。
