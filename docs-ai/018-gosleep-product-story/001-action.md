# 实施与验收

Go Sleep 复用 TUTU 的三屏首屏与 ProductFeatureTour。共享模板只增加可选 hero-art、feature-tour 插槽；夜间示例移到 workflow-media。八种语言继续使用既有内容，首页预览、摘要与产品链接核对后无需修改。手机端覆盖共享 560px 展示宽度，完整呈现三屏。

- AC-01：通过。ego-browser 检查中文桌面和手机截图，点击报告按钮后仅显示报告截图。示例数据提示、隐私说明与原 FAQ 保留。
- AC-02：通过。八种语言检查均有三张首屏图、三个功能按钮与正确商店地址；最终中英文在 320、390、1440px 均无横向溢出，图片加载完成。中文首页卡片链接为 /gosleep/zh-hans/，保留现有同源产品预览。
- AC-03：有验证限制。Astro check 无错误，构建与 check-build 通过；布局回归通过 234 个本地化布局、122 次内容展开、18 个无脚本布局。之后的手机宽度微调已重新构建并完成上述六个中英文视口检查。pnpm verify 的单测为 76/77：brand.test.mjs 原有吉祥物清单未包含新增的四张 avatar PNG，因此全量流程未通过；未修改该测试或素材。开发服务器另有原有 Moodsk public JS 导入错误，视觉验收改用构建产物预览完成。

本次采用自检，未独立审核。未推送或部署，保留已有其他任务的文案与验证文件。临时产物登记为 task-artifacts 96234e08deb24dd3b68906d41f0411f7；因未推送保留产物。最终移动端截图在本机 Codex visualizations 的本次任务目录 gosleep-mobile-final.png。
