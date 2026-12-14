# 12 月 14 日：小组件入口与私人回看五项内容

按 [竞品规范](010-competitor-content-playbook.md)采用直接答案、完整操作、实例与失败回退结构，正文原创。交付两篇新 Guide 和三个完整章节；近义词不拆页。全文在 `apps/ajigu/src/products/gosleep/content/guides.ts`，关键词、来源和限制见 [证据表](019-widget-and-private-review-evidence.csv)。

## 免费观测与取舍

GSC `sc-domain:ajigu.com` 按 page contains gosleep，覆盖当前路径及历史子域。本次请求 final 窗口 2026-11-28–12-11（Pacific Time），不额外宣称该结束日是独立核实的最新 final 日期。前七日 11-28–12-04 与后七日 12-05–12-11 均 1 曝光、0 点击；总计 2 曝光、0 点击。唯一可见查询 `snoring sounds in words` 为 1 曝光、0 点击，已被已有章节承接。隐藏查询、全部国家/设备和小样本不支持计算完整非品牌占比或判断新增文章增长。

十二页检查八页 PASS。排障页最近抓取更新至 12-13 01:48:51 UTC，评分页更新至 12-13 06:55:10 UTC；报告页与声音页最近抓取仍为 12-12。梦话、Voice Memos 比较、昨天的 Focus 和裁短页均为已发现未收录。新抓取不等于已核对 Google 存储的新增正文；不因昨天请求后尚未收录就重复催促不变 URL。

先围绕公开版支持的入口、保存、回放、回看与记录连续性扩展候选，再按操作结果分五组。Google 五组实际结果和链接留在本机，`gl=us&hl=en`，界面实际显示 Texas IP 和个性化提示，不写为加州或固定无个性化自然排名。PAA 仅记录实际出现与否；没有逐条展开的问题不当成已读依据。醒来相关结果含超自然社区故事，已排除这类内容，不作真实功能或健康证据。

Semrush 仅使用一次免费宽词查询 `sleep diary`：美国月量估计 2.9K、全球 6.3K、KD 21%、Informational、CPC $1.38，保留第三方原始精度。它不是 Apple Notes 精确长尾或五项任务的搜索量，不分摊、不累加。初始界面余额 5/5，回读结果页为 3/5；本次只提交一个词，不由共享余额变化推定额外查询次数。没有付费查询、试用或虚构精确长尾月量。微信原方法页未能访问，沿用仓库 SOP，不声称重新读到全文。

## 五项完整交付

1. 主词 `start sleep recording iPhone widget`，相关 `sleep recorder Home Screen shortcut`、`Go Sleep widget start recording`。新页 [Home Screen 入口](https://ajigu.com/gosleep/guides/start-sleep-recording-iphone-widget/)，标题 `Start a Sleep Recording from Your iPhone Home Screen`；meta `Add a Go Sleep Home Screen widget, use the available recording shortcut, and check the actual session. A widget on the screen does not mean recording has started.`。Google 实际出现录音/小组件产品结果，[BetterSleep 官方问答](https://www.bettersleep.com/support/en/articles/6350222-using-the-sleep-recorder-tracker)提供同类入口任务证据；Go Sleep 功能另以公开商店核实。依据 [Apple 小组件操作](https://support.apple.com/en-us/118610)，交付添加、选择实际提供布局、启动后核对会话、清醒短测、直接进 App 回退。没有承诺特定尺寸、锁屏录音控件、免解锁、Siri 或定时启动。
2. 主词 `sleep sound diary Apple Notes`，相关 `attach snoring video to Notes`、`private sound observation diary iPhone`。新页 [私人声音日记](https://ajigu.com/gosleep/guides/sleep-sound-diary-apple-notes/)，标题 `Keep a Private Sleep Sound Diary in Apple Notes`；meta `Keep dated observations and selected Go Sleep video exports together in Apple Notes. Check the note’s destination, replay attachments, and separate sound from inference.`。实际结果有多种日记产品；[公开日记产品评论](https://apps.apple.com/us/app/better-sleep-diary-tracker/id6754345892)提供 Notes 记录使用场景，宽词量只作上下文。依据 [Apple Notes](https://support.apple.com/en-hk/118442)与[附件指南](https://support.apple.com/en-mide/guide/iphone/iph23f4d9aa9/ios)，交付目标账户/文件夹与协作检查、带日期模板、已支持视频导出后手动附件、重新播放、文本回退和独立副本管理；不声称自动同步、转写或可替代医生指定日记。
3. 主词 `sleep recorder stops when I close app iPhone`，相关 `force quit sleep recorder`、`lock screen vs swipe away recording`。排障页新增完整 [step-9](https://ajigu.com/gosleep/guides/no-sleep-recordings/#step-9)，标题 `Locking the screen is different from swiping the recorder away`。实际搜索与[另一录音产品公开排障](https://blackboxrecorder.app/blog/voice-recorder-stops-recording-fix)证明问题存在；系统说明依据 [Apple](https://support.apple.com/en-euro/guide/iphone/iph83bfec492/ios)。交付锁屏、离开与强退的区分，强退后检查实际时段和有意重启下一会话、冻结失败回退；不承诺退出后自动恢复，不照搬竞品测试时长。页面 meta `Missing sleep clips? Check saved sessions, force-quitting, retained audio, storage, and phone transfers before deleting original recordings.`。
4. 主词 `sleep tracker waking up noise recording`，相关 `sound event near waking time`、`did a noise wake me up`。报告页新增完整 [step-7](https://ajigu.com/gosleep/guides/read-sleep-sound-report/#step-7)，标题 `Compare an event time with a waking note without assuming the cause`。实际结果有 Sleep Cycle Nighttime Sounds 等产品页；[公开使用文章](https://www.tomsguide.com/wellness/sleep/this-free-iphone-sleep-tracker-decodes-my-3-a-m-wake-ups-and-its-a-worthy-rival-to-my-oura-ring-5)体现用户想解释凌晨醒来的任务，仅用作需求证据，不采用其准确性/因果暗示。交付两个时间字段、覆盖时段、保留片段、源不确定性和假设例子，不声称 Go Sleep 检测觉醒或判断原因。正文只提示持续疑虑咨询专业人士，不新增疾病诊断/治疗建议。页面 meta `Read a Go Sleep report: check event times, waking notes, dates, counts and duration without treating sounds as sleep stages or causes of awakening.`。
5. 主词 `exported sleep recording video no sound iPhone`，相关 `silent exported snoring clip`、`Photos video mute sound`。裁短页新增完整 [step-6](https://ajigu.com/gosleep/guides/trim-sleep-recording-video-iphone/#step-6)，标题 `The exported video plays, but you cannot hear the sound`。Google 实际有视频无声操作结果，[公开用户问题](https://eu.community.samsung.com/t5/wearables/snoring-video-sound-on-s4/m-p/3867509/highlight/true)仅作需求证据，不外推 Android 行为。依据 [Apple Photos 播放控件](https://support.apple.com/en-gb/guide/iphone/iph3d267610/26/ios/26)，交付媒体静音/音量/输出检查、源片段/完整导出/编辑副本三分对照、保留原件和支持回退；不说麦克风权限可修复已有无声视频。页面 meta `Trim an exported Go Sleep video in Photos, keep a separate copy, and troubleshoot silent playback before sharing the checked excerpt.`。

## 公开功能与验证边界

今日浏览器实读美国 [App Store 公开页](https://apps.apple.com/us/app/go-sleep-snore-recorder/id6799618137)：1.0.5、Home Screen 启动/活动入口、三类声音和免费私有 iCloud。视频导出沿用已核对公开 1.0.2 版本史与现有正式导出章节；本地 1.0.5 送审文档只辅助核对来源，不把开发版能力写成公开版。Apple Notes 公开页标明 2026-09-14，按实际可见正文核实，不推测所有账户功能相同。没有为本次文字新做真机录音、小组件或附件实验。

正式产品页和目录 200，两个新 URL 发布前均 404，旧 night-sounds 子域 301 到当前路径。旧章节锚点保持，仅在末尾添加 9/7/6；目录 12→14，三个更新页及两新页 lastmod 改为当天，未刷新所有页面日期。沿用现有报告插图，不伪造新演示。需要补拍：公开版小组件选择→点击→实际会话状态；Notes 目标文件夹/账户→添加视频→有声重放；源片段、完整导出、裁短副本的静音与播放对照。文字流程可独立使用，示例明确为假设。

本次采用持续授权的 main 正式网站发布流程，与日常原生开发的 dev 默认分支分开；未改原生源码或共享网站工作区。原始 GSC 链接、浏览器账户信息、截图和日志只留本机 `/Users/ajigu/.codex/seo-evidence/gosleep/2026-12-14-release/`，发布及提交回执另记 020。
