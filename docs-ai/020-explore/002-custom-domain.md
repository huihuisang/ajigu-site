# 实验站独立域名

在[探索页](000-plan.md)的基础上，实验站继续使用 Ajigu-Studio/experiments 的 GitHub Pages。维护者已确认将公开地址改为 `https://experiments.ajigu.com/<slug>/`。官网保留现有五种语言的探索目录，实验站只去掉原网址的 `/experiments` 前缀。根路径沿用当前默认实验。

## 切换与验收

- AC-01 在实验仓库绑定子域名，Cloudflare 只给 `experiments` 添加指向 `ajigu-studio.github.io` 的 DNS-only CNAME。核对公共 DNS、Pages 证书和强制 HTTPS。主域名及原有跳转规则保持不变。
- AC-02 用旧链接访问并跟随重定向，确认抵达新地址。检查规范链接、分享图片和浏览器内的灯笼交互。新地址可用后再发布官网。
- AC-03 用 `pnpm verify` 检查五种语言的探索页。部署后逐一读取线上页面并从中文入口打开实验。检查结果以对应的 GitHub Actions 记录和线上回读为准。本次是已有静态页面的地址变更，采用自检。

## 回退

如需撤回，先将官网入口恢复到原 GitHub Pages 地址，撤除新增的 DNS 记录，再解除实验站的自定义域名绑定并恢复原分享地址。检查默认网址和官网入口。保留其他 DNS 记录及主站发布配置。
