# TUTU 长尾词与页面分工

2026-12-02。OpenSEO Ajigu 项目使用美国英语市场。先读取 Search Console 的 `/tutu/` 查询与页面数据，2026-11-02 至 11-29 回传 3 条查询、合计 6 次展示、0 次点击，出现的是品牌及拼写近似词。该合计只覆盖工具回传的查询行。缺少能据此优先追赶的非品牌词。

| 美国英语查询 | 月搜索量估计 | KD | 页面 |
| --- | ---: | ---: | --- |
| how to blur part of a picture on iphone | 720 | 0 | 局部模糊、脸部打码与截图敏感信息 |
| how to blur faces in photos on iphone | 210 | 0 | 同一隐私打码教程 |
| how to blur a screenshot on iphone | 90 | 0 | 同一隐私打码教程 |
| remove objects from photos iphone | 590 | 6 | 产品页覆盖工具意图，消除教程回答操作意图 |
| how to remove people from photos on iphone | 140 | 2 | 同一物体消除教程 |
| how to watermark photos on iphone | 390 | 0 | 平铺文字水印教程 |
| how to add a watermark to a photo on iphone | 140 | 0 | 同一水印教程 |
| how to circle something in a photo on iphone | 90 | 0 | 截图标注教程，包含圈选、箭头与序号 |
| how to draw on a screenshot iphone | 40 | 0 | 同一截图标注教程 |
| how to remove text from a picture on iphone | 30 | 0 | 单词选择、笔画与矩形消除教程 |
| how to remove the background from a photo on iphone | 30 | 0 | 主体分离教程，回答切边与透明度 |
| how to make a sticker from a photo on iphone | 3600 | 8 | 贴图教程，分别给出系统贴纸和 TUTU 合成步骤 |

指标来自 OpenSEO `get_keyword_metrics`，近义变体可能共用搜索量，表中数值不相加。KD 表示工具估计。OpenSEO 关键词探索完成消除、隐私和水印 3 组，标注和贴图探索因积分不足未返回。SERP 抽查完成消除、局部模糊和水印 3 组。物体消除结果兼有 Apple 照片清理说明及 App Store 工具，局部模糊和水印以操作内容为主。贴图、截图圈选和文字消除的 OpenSEO SERP 未返回。贴图文章用 Apple 官方资料核对系统贴纸操作，另以 TUTU 源码核对画布贴图。日语、韩语及中文本轮没有查询量验证。

以对象消除、隐私打码和水印作为首轮重点。主体分离回答如何得到独立图像，贴图回答如何复用到聊天或叠加到另一张图。既有产品页承载品牌与整体能力，8 个独立教程承载使用任务，英文和简体中文分别建立可访问的索引与文章路径。

2026-12-02 美国 App Store 查询显示 TUTU 1.0.5，发行说明覆盖对象和文字消除。较新的 1.0.6 开发构建中核对了新手引导、四种模式及当前功能。产品页和新版教程均标明构建适用性。视频使用项目已有示例素材，选取启动模式和标注引导片段，录像里的中文界面由各语言文本补足。旧引导仅复用样图截图，步骤按当前源码撰写。

- [OpenSEO Ajigu 项目](https://app.openseo.so/p/ad2a2778-318c-4517-b857-1f3541df741a/keywords)
- [OpenSEO Search Console 数据](https://app.openseo.so/p/ad2a2778-318c-4517-b857-1f3541df741a/search-performance)
- [TUTU 美国 App Store](https://apps.apple.com/us/app/tutu-ai-object-remover/id6480340301)
- [Apple 照片贴纸说明](https://support.apple.com/guide/iphone/iph9b4106303/ios)
- [Google 本地化页面文档](https://developers.google.com/search/docs/specialty/international/localized-versions)
