# InfiniDesk 内容与站内搜索基线

2026-12-28（UTC+8）。基于用户提供的 AITDK 截图、公开页面、美国英语搜索样本和 seo.ajigu.com 连接的 Search Console。市场优先级来自截图，五语内容不复用美国搜索量做地区预测。本站沿用 MacSpacey 名称，旧数据保留 DeskDeck 原路径。

## 链接与候选词

[robots.txt](https://infinidesk.app/robots.txt) 指向[站点地图](https://infinidesk.app/sitemap.xml)。递归跟随 HTML 锚点后得到 12 个公开页面路径，裸域与 www 各一份均为 200，另有 /download。按出现位置统计 512 条链接，含两种主机、跨页导航和重复按钮。站内目标 272 条，页内交互 122 条（含脚本生成邮件入口的占位符），下载 38 条，外部 80 条，站外 URL 去重后 20 个。外部提及、Homebrew、视频和其他工具链接不能当成已核实的反向链接。静态盘点不覆盖孤立未链接页面、私有路径或脚本运行时全部请求。

共整理首页声明的 9 个关键词、正文归纳的 46 个候选词组。下表概括每个独立页面的意图，逐条来源、标题、链接、长尾和 Google 补全另交付工作簿。

| 来源 | 搜索方向 | 本站处理 |
| --- | --- | --- |
| [首页](https://infinidesk.app/) | Mac desktop organizer、按项目分桌面 | 指南目录承接工具和使用方法，保留产品页的实际演示 |
| [教程目录](https://infinidesk.app/tutorials) · [入门](https://infinidesk.app/tutorials/infinidesk-in-60-seconds-multiple-desktops-on-mac) | 项目文件与图标布局 | 保留 switch-spaces 和 moodsk-styles |
| [跟随 Spaces](https://infinidesk.app/tutorials/follow-spaces-mode-for-true-virtual-desktops-on-mac) · [快捷键](https://infinidesk.app/tutorials/hotkeys-for-fast-desktop-workspace-switching-on-mac) | 系统空间与桌面内容联动、快捷键 | 既有 mission-control 和 transitions 介绍产品，新增指南先讲系统操作 |
| [博客](https://infinidesk.app/blog) · [虚拟桌面](https://infinidesk.app/blog/virtual-desktops-mac-mission-control-vs-infinidesk) | 窗口换了，为什么文件相同 | switch-desktops-on-mac 解释共享文件夹，补充重新排序和应用跳转 |
| [屏幕共享](https://infinidesk.app/blog/hide-mac-desktop-screen-sharing) | 隐藏桌面项目、窗口共享 | hide-desktop-icons-on-mac 补充 Finder 验证、仅隐藏硬盘、恢复显示 |
| [工作和个人](https://infinidesk.app/blog/separate-work-personal-life-on-mac) | 用户、浏览器、专注模式和空间 | mac-work-personal-profiles 补充 Safari 密码共享边界和双登录验证 |
| [FAQ](https://infinidesk.app/faq) | 多屏、权限、云同步、备份、卸载 | 只使用已验证的自身行为，不沿用竞品兼容性或备份承诺 |
| [隐私](https://infinidesk.app/privacy-policy) · [条款](https://infinidesk.app/terms-of-service) | 品牌与购买后的支持 | 保持本站独立条款，不抢品牌词 |

## 证据与反例

- [Semrush 免费查询](https://www.semrush.com/free-tools/keyword-search-volume-checker/) 美国样本 how to hide desktop icons on mac，月量估计 140、全球 360、KD 21%，信息意图。样本首位为 [Apple 社区](https://discussions.apple.com/thread/255081884)，另有 AI 摘要。其余结果在验证失败后沿用旧值，已丢弃。API 额度不足，另一个公共批量工具需要人机验证，Google Trends 返回 429。
- 用户截图中 use mac profiles for work and personal 的 Volume 为 120、Traffic 为 280。infini desk 为 60、150。twin desk 为 3,640、0，搜索结果主要为[双人家具](https://www.sohomod.com/twin-desks)。截图未明确量级市场，不能与美国数据合计。11 月约 2,140 次访问也不等于自然点击。
- 20 个种子获取 Google 美国英文补全 153 条，去重 152 个。顺序只表示补全出现次序。覆盖 without deleting、desktop order、工作账户、Safari Cookie 等，不作为月量。106 个候选中没有独立量级证据的保留未知。
- [桌面顺序变化](https://apple.stackexchange.com/questions/114092/how-to-keep-multiple-desktops-static)、[应用跳转](https://apple.stackexchange.com/questions/470652/macos-immediately-switching-away-when-changing-space)、[磁盘图标](https://discussions.apple.com/thread/8107857) 在竞品公开正文中未见专项解答。对照 [Apple 桌面与程序坞设置](https://support.apple.com/guide/mac-help/mchlp1119/mac)、[多空间](https://support.apple.com/guide/mac-help/mh14112/mac)、[磁盘显示](https://support.apple.com/guide/mac-help/mchlp1039/mac)、[Safari 配置](https://support.apple.com/en-us/105100) 核实。工作与个人共用电脑、[不同空间显示相同文件](https://apple.stackexchange.com/questions/44922/osx-lion-spaces-desktop-files) 和[隐藏而不删除](https://discussions.apple.com/thread/255262427) 属于已有主题的细化。

## 观察方法

迁移前 /deskdeck/ 的 sitemap 30 个 URL，Google 检查时收录 4 个、已发现暂未收录 15 个、未知 11 个。收录页面为英文 mission-control、switch-spaces、transitions 和日语 transitions。五个产品页均未收录。2026-09-24 至 12-24 的路径级及查询加页面报告未返回行，不能推断无人搜索。新 /macspacey/ 路径抽查五语产品页、英文目录与四篇英文原教程，Google 暂均显示未知，此时不能评价迁移成效。

美国英语桌面端 Top 40 手动追踪已回读 12 词。服务器上游数据密钥缺失，排名、KD 和量级尚空，未运行扣费检查或计划任务。追踪器按域名匹配，检查结果时必须再核对目标路径，区分 Moodsk 等产品。发布后第 7 天复查新旧 URL 收录及 Google 选择的 canonical。第 28 天按语言、查询和页面分析自然展示、点击与点击率，剔除品牌词，旧路径和新路径配对，新文章单列。迁移和新版内容会同时影响读数，不做单因素因果推断。

## 逐项对照结果

512 个链接位置均记录来源、目标和采用判断。对 20 个去重站外 URL 核对 HTTP 响应、最终落点和可用标题。17 个返回 200，其中 4 个 YouTube 目标没有可辨识的具体视频标题。Medium、MIT 页面返回 403，Startup Fame 返回 429。这 7 项仅据锚点与上下文判断用途，不作视频或文章内容已核实的结论。产品页沿用自己的演示与联系入口，技术教程保留真实的菜单项；第三方报道、下载、许可与退费信息不移植。三篇文章和三篇教程逐篇匹配 12 处通用英文词组，包含 11 个不同词组，词形按不区分大小写和空白检查。原词、正文归纳、Google 补全和 AITDK 展示值分别记录。
