# Go Sleep 首轮长尾指南

2026-12-07。依据当前聊天中灰桑对五篇草稿的“好继续”，将英文内容落到网站本地源码；未授权推送、部署或索引提交。

## 范围与决策

- 四个独立任务新增英文指南：录梦话、无录音排查、同房声音来源、鼾声分数与睡眠呼吸暂停。
- 隐私任务扩写现有 `night-sounds` 英文指南，不另建重复页面；明确设备端分析、私有 iCloud Sync 和 Discover 公开分享的区别。
- 使用现有生成指南管线、共享布局与报告封面，不添加未拍摄的演示图。新增文章只声明实际存在的英文版本，保留原有中日文概览 URL。
- 新文章包含来源、内链和失败回退，医疗相关结论参考 NHLBI；不把 Snore Load 解释为诊断或治疗依据。不新增产品功能、人物识别或检测准确率承诺。
- 原文档属于兼容快照也是现有文章正文源，因此同步更新该英文文件的兼容摘要，未重置其他快照。构建仍从产品静态 sitemap 汇总站点地图，因此同步添加四个文章条目并更新 sitemap 摘要。
- 网站已有其他任务未提交的内容、素材和验证记录，本任务不改动或提交这些文件。

## 研究依据

当前聊天保存了 2026-12-07 的完整研究和五篇原稿。免费 Semrush 美国报告对 `record sleep talking` 回传月量估计 50、KD 31、CPC USD 1.54；其余选题没有取得量级，不填零、不推导流量承诺。

Search Console 属性 `sc-domain:ajigu.com`，页面筛选包含 `gosleep`，final 数据、太平洋时间：11 月 21–27 日 3 次曝光、0 点击；11 月 28 日–12 月 4 日 1 次曝光、0 点击。小样本不支持趋势结论，查询明细不等于完整非品牌数据。

参考：

- [研究 SOP](../016-tutu-guides/009-free-seo-research-sop.md)
- [Semrush 样本](https://www.semrush.com/free-tools/keyword-search-volume-checker/?db=us&keyword=record+sleep+talking)
- [公开版本与功能](https://apps.apple.com/us/app/go-sleep-snore-recorder/id6799618137)
- [Apple 麦克风排查](https://support.apple.com/en-us/101600)
- [NHLBI 症状](https://www.nhlbi.nih.gov/health/sleep-apnea/symptoms)
- [NHLBI 诊断](https://www.nhlbi.nih.gov/health/sleep-apnea/diagnosis)

## 验证

- `pnpm check`：通过，Astro 46 个文件无错误、警告或提示。
- `pnpm test`：77 项中 76 项通过；品牌素材清单检查失败，清单已有四张 avatar PNG，但测试仍固定期待三张原始文件。本任务未修改该清单、测试或素材。
- `pnpm build` 与 `node scripts/check-build.mjs`：通过，包含四个新文章路由及兼容输出。
- `pnpm test:guides`：通过，39 个产品入口、29 个目录、95 个文章链接，另有 40 个 editorial 页面与 24 个媒体片段通过。
- Ego 浏览器：通过目录点击进入新文章，五篇文章分别在 390px 与 1440px 核对唯一 H1、无横向溢出、canonical 和图片状态；新文章仅声明 en 与 x-default。
- 最终源码绑定验证：执行类型检查、产品迁移及 URL/工作区回归，并检查五篇构建 HTML 的站点地图、canonical、语言、内部链接、目录与 Article 元数据。以 task-artifacts 最终验证回执为准。

本地构建和指南测试输出保存在仓库外登记目录 `/Volumes/Samsung SSD 990 PRO 2T/SSD/AppData/LocalShare/task-artifacts/work/46a14c5c5d6c4195919d52af8ec18647`。未获推送授权，因此保留产物。未执行独立审核；未执行应用录音测试，不声称实测产品录音准确率或新素材。全量测试的既有品牌问题仍待另行处理。
