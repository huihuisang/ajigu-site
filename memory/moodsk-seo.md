# Moodsk SEO 发布约定

灰桑于 2026-12-07 在 Moodsk SEO 聊天中明确授权：今后该任务验证后直接提交、推送与发布，再提交 GSC 和 Bing，无需逐次确认。范围仅为 Moodsk SEO 内容与必要站点改动，不包括付费查询、应用功能改动、强推或破坏性操作。

现有教程使用 `/moodsk/tutorials/` 与 `/moodsk/zh-hans/tutorials/`，不是 `/guides/`。同意图优先补现有页面；未完成关键操作核验的稿件保留待审，不为凑数量发布。

源码与部署遵循网站 README：jj 推送到 main，GitHub Actions 验证后发布。发布后确认线上内容，再提交 GSC sitemap 与 Bing IndexNow，分别记录回执；受理不等于收录。

## 2026-12-09 内容分工

新增独立照片小组件指南 `photo-widget-on-mac`（英中），解释选图、保存配置与桌面选择；自用照片壁纸、桌面替身补入 `customize-mac-desktop`；透明 PNG 和 Tahoe 表情文件夹补入 `change-folder-icons-on-mac`。不要为近义表达重复建页。使用独立发布目录避免与其他 SEO 定时任务切换共享工作区。

## 2026-12-10 内容分工

五个不同任务补入既有指南，英中同步：照片组件保留彩色 → photo-widget-on-mac；临时隐藏组件、关闭壁纸点按让窗、多屏与 Spaces 共用壁纸 → customize-mac-desktop；恢复原始文件夹图标 → change-folder-icons-on-mac。同义词不新建页面，不与选图、换图标主流程重复建页。Google 已发现昨天新照片指南的英中 URL，但当前尚未收录，不能把 sitemap 成功回执当作收录。

## 2026-12-11 内容分工

五项补既有指南并同步英中：系统指针大小/颜色、固定壁纸不轮换、隐藏桌面文件项目 → customize-mac-desktop；照片组件更换可用尺寸、放入通知中心 → photo-widget-on-mac。隐藏文件项目与此前隐藏组件使用不同设置组；尺寸与选图、配色是不同结果，不为措辞差异新建 URL。已发照片指南的索引读数在 discovered 与 unknown 间波动，仍无可确认收录，不将短期状态解释成流量结果。

## 2026-12-12 内容分工

五项补既有指南并同步英中：粘贴 PNG 成通用文件符号 → change-folder-icons-on-mac；桌面名称截断与实际文件夹重命名 → folder-icons-with-text；查看文件夹项目数量 → folder-color-system-on-mac；Moodsk 简短便签与 Stickies 窗口区别 → customize-mac-desktop。不同操作分别承接，不为同义词新增页。壁纸 Fit 具体菜单缺当前 Apple 资料支持、时区与批量编辑缺本轮完整发布核验，保留候选，不写成已验证步骤。

## 2026-12-13 内容分工

五项英中完整章节：下载目录规则与预览、整理记录恢复、应用启动小组件、天气城市配置 → customize-mac-desktop；多图布局与排序 → photo-widget-on-mac。设置与恢复分别对应移动任务、恢复任务，合入同一现有 URL；未新建同义词落地页。商店公开版 1.3.6（12 月 2 日）描述包含规则监听与这些小组件，操作源文件相关提交早于商店版本。无新增原生前台验收，不声称实时天气刷新或照片自动轮播。搜索结果包含 iOS 混淆的音乐更新、跑偏的监听退出、重复文件清理，未选为独立任务。

## 2026-12-14 内容分工

五项英中章节：同一编辑图标批量替换、图标 PNG 导出 → change-folder-icons-on-mac；短待办列表、光标移动轨迹启停、音乐控制 Automation 权限 → customize-mac-desktop。已回看 12 月 9–13 日章节，批量替换补具体多目标流程，权限排错不重复上一轮因 iOS 噪声未采用的泛音乐更新问题。公开版仍 1.3.6，核对源 UI 与 Apple 官方权限/组件/预览文档；无新增原生前台实测。时钟城市、倒计时、单文件隐藏留候选，不为每日数量硬拆页面。

## 2026-12-15 内容分工

五项英中章节：单个照片组件移除与重新放置、关闭 iPhone 来源组件 → photo-widget-on-mac；项目目录加入 Finder Favorites、名称排序时目录优先、默认搜索当前目录 → folder-color-system-on-mac。均围绕公开版 Mac 小组件及项目目录使用场景，说明系统操作而非宣称新增 Moodsk 功能。自由摆放图标与标签搜索已有完整内容，弃重；不同屏幕壁纸与侧栏图标异常未扩写未核实修复。公开商店仍1.3.6/macOS14+；Apple文档核对，不冒称本次原生实测。

## 2026-12-16 内容分工

英中补五项：普通文件夹换图权限、外置磁盘图标对照测试 → change-folder-icons-on-mac；灰色占位与有标题无图分诊、iPhone来源提示检查 → photo-widget-on-mac；不同Space选择壁纸 → customize-mac-desktop。外置磁盘与权限各自回答不同排查条件，同入一页；组件来源区别于此前全局关闭开关，不承诺换源一定解决。公开版1.3.6；未做新原生前台测试，不能断言图像缓存、系统调度或磁盘格式根因。
