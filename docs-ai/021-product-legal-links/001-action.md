# 实施与验证

实施状态：已完成本地代码；未发布。验证状态：部分通过。审核状态：未独立审核。

- AC-01：部分通过。构建产物中检查了 DeskDeck、WalkBox、LogLift、TUTU、DailyApod、Go Sleep、Moodsk、TypeNote 和 Nameplate 的英文详情页入口；新增页面已生成。复用的 TUTU、LogLift 和 Apple 外部链接返回 HTTP 200；未逐一人工浏览所有政策内容。
- AC-02：通过 Astro 类型检查、静态构建及构建检查，28 项语言路由场景通过。TypeNote、Nameplate 新政策和通用条款正文目前为英文；页脚标签本地化。
- AC-03：未通过。`pnpm verify` 的 77 项测试中，Go Sleep 的 `support/index.html` 内容哈希与既有兼容清单不匹配；这一失败在本次修改前已经存在。未更改该历史文件或兼容清单。

DeskDeck 的单独政策和页脚来自前一项本地提交。现有 Moodsk、Go Sleep、WalkBox、TUTU 和 LogLift 隐私政策或许可继续保留；DailyApod 复用其应用代码中的隐私链接。模板为缺少产品专属条款的页面提供通用条款，不能替代产品自身的许可或商店条款。新增产品需维护自己的政策配置。
