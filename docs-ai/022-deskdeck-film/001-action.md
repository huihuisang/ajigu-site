# 从修图到提案

本版替换初版的写作示例。首页使用 DeskDeck 预览渲染器输出的客厅桌面。详情页提供 34.5 秒主片、四个功能片段、五套可切换的 Moodsk 样式和四篇教程。手机端使用 960 × 540 视频，以便展示完整的横向布局。

素材来自 DeskDeck 77f48628 的临时构建。以样例数据驱动 DesktopSpaceMenu、搜索和设置，采集原生视图。系统录屏没有输出可用帧，改为从 WallpaperTransitionView 的 Metal 纹理和 DesktopIconArrival 的呈现图层采集。动效段落与面板、桌面预览剪辑合成。Mission Control 编号和绑定是示例状态，左右滑动由剪辑示意。没有操作实际 Finder 桌面。音乐由本地合成，网页静音起播。

Moodsk 的 Design/DesktopThemes2026 提供 sunlit-apartment、pixel-yesteryear、windowside-botanical、ice-glass 和 after-hours-arcade 的壁纸、图标与位置。样式示例使用相同的 15 个项目。导入文件夹位置只处理位置。新建空间放在绑定之前，搜索首次回车为预览，第二次才请求切换。

测试宿主直接加载遇到启动问题。将 XCTest 运行器放入单独签名的临时 App 包，带上构建出的资源与原测试包后，DeskDeck 260 项测试通过。FinderIconKit 11 项和隔离桌面切换脚本通过。未做真实用户的多显示器、授权购买或跨应用端到端操作。
