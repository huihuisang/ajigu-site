# 博客与教程分工和验收

2026-12-28（UTC+8），开发版。保留既有 35 个教程地址，新增 35 个本地化教程、60 个博客正文、10 个博客目录、5 个教程目录和 5 个本地化产品入口。MacSpacey 共 160 个站点地图地址。新版产品入口使用简短介绍、产品截图、常见问题及沿用现有来源的测试版下载。其他产品、站点总首页与应用本身没有增加语言。原有图像仍为英文界面。

## 搜索证据

[关键词证据](004-keywords.csv) 中的 257 条记录按语言与查询去重，同一个词在不同市场可分别出现。中国大陆取百度，其他市场使用带 gl、hl 的 Google 搜索建议。重新请求种子并筛选，保留原始文字、查询入口和相关路径。搜索建议因时间、设备和地区而变。它们不能说明具体搜索人数、历史点击、月量或排名。输入词本身也可能出现在建议列表里。此前 Semrush 样本见 [初次调研](002-research.md)，本轮没有可比的十市场量级数据。

|市场|条数|样例|内容处理|
|---|---:|---|---|
|美国|40|mac switch desktops without trackpad|从键盘和触控板两种方式进入教程|
|中国大陆|27|mac多个桌面怎么不同步|区分共享目录和跨设备同步|
|台湾|26|mac 桌面切換 快速鍵|用快速鍵、指揮中心、圖示讲操作|
|日本|43|mac デスクトップごとにファイル|为同一文件夹的现象单列解释，另保留快捷键教程|
|韩国|25|맥북 바탕화면 아이콘 숨기기|按 MacBook 用户的桌面说法写隐藏图标教程|
|德国|20|mac schreibtisch wechseln tastenkombination|将系统组合键与应用内搜索分开|
|法国|19|changer de bureau mac raccourci|以快捷键和顺序变化为故障场景|
|西班牙|26|cambiar de escritorio mac con teclado|用 teclado 说明切换，用 iconos 解释显示范围|
|巴西|15|como mudar de mesa no mac pelo teclado|Mac 用 mesa，Windows 用 área de trabalho|
|意大利|16|come cambiare scrivania su mac con tastiera|在键盘教程使用 scrivania，跨平台文章使用 desktop virtuali|

提及两个产品的比较属于编辑选题。搜索建议关联 81 个内容页，不代表 130 篇都有单独的搜索量证明。未匹配的题目依据用户的明确选题、已知功能和读者工作场景。比较核对 [Apple 多空间](https://support.apple.com/guide/mac-help/mh14112/mac)、[微软快捷键](https://support.microsoft.com/en-gb/accessibility/windows/keyboard-shortcuts-in-windows)、[InfiniDesk FAQ](https://infinidesk.app/faq) 和 [Follow Spaces](https://infinidesk.app/tutorials/follow-spaces-mode-for-true-virtual-desktops-on-mac)。MacSpacey 的绑定、文件可见性和权限以本站现有说明为准。不要把隐藏、还原布局描述为备份或系统账户隔离。

## 回归检查

在工作区根目录运行 pnpm verify，再运行 node tests/macspacey-library.mjs（需要 Chrome），使用与构建相同的 STUDIO_OUTPUT_DIR。检查每组规范网址、十语双向互指和 x-default、站点地图、目录、跨栏目链接、旧路径、结构化数据、资源与锚点。另运行 pnpm test:guides、pnpm test:locale、pnpm test:layout 和 pnpm test:header。160 页分别在 320 和 1280 像素下检查，30 个比较表。站内链接、元数据及资源引用合计 8795 处，含 935 处锚点。站外资料逐个回读，两处 Apple 支持链接初次限流，复查均可访问。全仓格式检查报告基线中未修改的 TUTU Page.astro，本任务修改的格式检查范围通过。

首次全仓布局和页头检查暴露共享 CSS 顺序变化。用相同浏览器对比原始 dev 和开发版，Go Sleep 德语、法语页在 320 像素下分别多出 11、3 像素。将多语言内容组件移到共享布局导入之后，恢复样式优先顺序。额外验证 10 个市场从产品页到博客，再到教程、返回文章并切换到英语的路径。测试结果只代表本地构建，不涉及线上收录或搜索排名。
