# 2026-12-08 Go Sleep 五项指南补充

## 授权与范围

沿用 [自动发布约定](../../memory/gosleep-seo.md)。本轮补充五个不同用户问题的完整英文章节，保留五个现有 URL，不因同义词再建页面。当前主仓库同时有 Moodsk 的未提交任务；本轮在独立 jj 克隆 `/Users/ajigu/.codex/checkouts/gosleep-seo-2026-12-08/ajigu-site` 操作，原工作区与改动保持原样。

`docs-ai/016-tutu-guides/010-daily-long-tail-guides.md` 已不在当前 main，未冒称读到；流程采用仍存在的 [免费研究 SOP](../016-tutu-guides/009-free-seo-research-sop.md)、本项目既有指南和昨日发布记录。微信方法原文本次读取失败，不声称重新核验原文。

## 研究与取舍

市场目标：美国英语。2026-12-08 09:00 时段（北京时间）。Google 查询带 `gl=us&hl=en`，但页面显示个性化结果及中国所在地，因此仅记录实见问题与结果类型，不声称美国无个性化排名。

免费 Semrush 对宽词 `snore recorder` 回传美国月量估计 140、KD 36、CPC USD 1.87，信息意图；页面显示用量从 3/5 到 2/5。该宽词只作主题需求基准，不能分配给以下五个长尾，也不能将相关表达的量相加。五个长尾的月量、KD 和 CPC 均未取得，留空。

| 主词与相关表达 | 实际证据 | 页面和本轮正文 | 可提供的增量 |
|---|---|---|---|
| sleep recorder locked screen iPhone；sleep recording stops when locked | Google 实见 PAA “How to keep iPhone recording when screen is locked?”；Sleep Cycle 专项帮助页及 SnoreLab FAQ 有该问题 | `record-sleep-talking-iphone`：Check a locked-screen session before relying on it overnight | 可重复的短会话时间戳检查，区分锁屏、录音状态和事件片段；不承诺 Go Sleep 锁屏可靠性 |
| old sleep recordings will not play；sleep report but no audio | SnoreLab FAQ 的音频保留/清理问题，Go Sleep 公开隐私政策区分报告和片段保留 | `no-sleep-recordings`：A report is still visible, but its old clip will not play | 分别检查单文件、其他近期片段、保留设置、已有同步状态；不以升级承诺恢复过期音频 |
| snore recorder fan noise；white noise mistaken for snoring | SnoreLab FAQ 明确列风扇/空调干扰；同房声音来源已有实际社区需求 | `partner-snoring-recordings`：Check whether a fan or white-noise source is confusing the recording | 先听清房间噪声、保持位置一致，无法归因时不强行认人；不虚构去噪开关 |
| compare snoring recordings across nights；phone placement snore score | 用户社区讨论手机位置改变后分数差异；SnoreLab FAQ 将位置/噪声列为估计影响条件 | `snoring-score-sleep-apnea`：Compare nights with a consistent setup and a simple log | 明确记录时长、位置、环境与缺失值的日志，避免把观察当因果或医疗结论 |
| share sleep recording privately；save snore clip without publishing | Sleep Cycle 有逐片导出帮助；Go Sleep 公开版本记录含视频导出/保存 Photos | `night-sounds`：Export a clip without publishing it to Discover | 区分本地导出、接收者、Discover；提醒 Photos 的独立 iCloud 设置，保存后真实回放 |

每个章节均有直接答案、可执行步骤、适用范围、示例、失败回退和站内链接。四篇生成文章更新标题下的修改日期与 Article 日期；既有概览更新 Article 日期；调整描述与五个 sitemap 源条目的修改日。未添加未经核实的产品按钮、计分公式、恢复能力或医疗诊断承诺。

## 当前官方与公开来源

- [Go Sleep 公开功能和版本历史](https://apps.apple.com/us/app/go-sleep-snore-recorder/id6799618137)：当前公开版本 1.0.5；开发版源码仅用于交叉检查，不把开发功能写成已发布。
- [Go Sleep 隐私政策](https://ajigu.com/gosleep/privacy/)：报告、音频、私有同步和公开分享分别处理。
- [Apple 麦克风排查](https://support.apple.com/en-us/101600)
- [Apple iCloud Photos](https://support.apple.com/en-us/108782)
- [Sleep Cycle 锁屏帮助](https://support.sleepcycle.com/hc/en-us/articles/207392385-Sleep-Cycle-app-and-Locked-Screens-Will-it-still-work)
- [Sleep Cycle 逐片导出帮助](https://support.sleepcycle.com/hc/en-us/articles/22269332999324-Can-I-download-export-all-my-recordings-at-once)
- [SnoreLab FAQ](https://www.snorelab.com/faq)：仅作为需求/问题证据，不将其设置和产品行为套用到 Go Sleep。
- [用户讨论手机摆放与分数](https://www.reddit.com/r/snoring/comments/197282i/how_terrible_is_my_snoring/)
- [NHLBI 诊断说明](https://www.nhlbi.nih.gov/health/sleep-apnea/diagnosis)
- [Semrush 样本](https://www.semrush.com/free-tools/keyword-search-volume-checker/?db=us&keyword=snore+recorder)

可补拍的演示素材：锁屏前后会话状态、旧片段无法播放的真实状态、风扇与手机摆放、跨夜报告对照、私有导出与 Discover 入口。当前采用正文步骤与已有封面，不用占位素材冒充实测。

## Search Console 基线

属性 `sc-domain:ajigu.com`，页面包含 `gosleep`，final 数据，太平洋日期 11 月 22 日至 12 月 5 日：页面维度合计 2 次曝光、0 点击。前 7 日（11 月 22–28 日）0 次可见曝光，后 7 日（11 月 29 日至 12 月 5 日）2 次，均 0 点击。数据截止日早于昨日发布，不能据此解释新文效果。可见查询只有 `snoring sounds in words` 1 次曝光、平均位置 86，仍指旧子域名概览；不能据此报告完整非品牌占比。

12 月 8 日 URL Inspection API 返回 `night-sounds`、`no-sleep-recordings`、`partner-snoring-recordings`、`snoring-score-sleep-apnea` 为 Submitted and indexed，Google canonical 与本站声明一致；`record-sleep-talking-iphone` 为未知。该事实是收录状态，不能推导昨天提交导致收录或已有排名收益。

## 实施、验证与发布

实施：五个英文章节已写入。`pnpm verify`（类型检查、全量单测、构建和产物检查）通过，`pnpm format:check` 通过；`pnpm test:guides` 覆盖 39 个产品入口、29 个目录、99 个文章链接，另有 44 个 editorial 页面与 24 个媒体片段通过。Ego 浏览器五个页面分别在 390px/1440px 下核对章节标题、唯一 H1、无溢出及图片加载。部署与收录提交结果见 [发布回执](005-daily-guide-release.md)。网页内容检查不等于应用真机录音、保存或识别准确率实测。

研究与发布原始回执保留在仓库外 `/Users/ajigu/.codex/seo-evidence/gosleep/2026-12-08-release/`；构建输出在登记任务 `c355139b604743648276e9c25dff1894`。独立副本是交付源码，不属于可再生产物清理范围。
