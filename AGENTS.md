# ajigu Website Agent Guide

## Project Scope

This pnpm workspace owns the ajigu website and its listed applications. Use [README.md](README.md) for the workspace and publication boundaries.

## Required Constraints

- Keep source and publication boundaries in the README. Build the public artifact through the workspace scripts and deploy only with explicit authorization.
- Preserve locale routing, permanent redirects, public asset ownership, and third-party notices.
- Updating a product page also requires checking its entry cards, including the homepage gallery. Keep previews, summaries, and product facts aligned in every supported locale, and verify that the cards open the updated page.

## Verification

- For prose-only changes, check the document and any edited links. For code or content that feeds the site, run `pnpm check` or the affected `pnpm test` suite. Run `pnpm verify` for changes to shared build, routing, or output contracts.
- For visual or navigation changes, use the matching browser, layout, locale, or redirect check documented in the README.

## Read for This Task

- Adding a product → [ajigu-add-product](.agents/skills/ajigu-add-product/SKILL.md).
- Layout, shared components, or accessibility → [design QA](design-qa.md) and the design-system section of the README.
- Publishing or changing routes and assets → the source and publication section of the README and [third-party notices](THIRD_PARTY_NOTICES.md).

## Git 分支与推送 / Git branches and pushes

- 日常开发默认在 `dev`；开始前核对当前分支及远端状态。用 Jujutsu 时，使用 `dev` 书签及该项目既有的 JJ 同步流程。
- 日常改动通过项目要求的检查后，仅提交本任务范围内的文件，默认推送到项目自有远端的 `dev`，无需逐次确认；不推其他人的改动、不强推。
- `main`（尚用 `master` 的项目则为 `master`）是正式发布分支。到正式打包或发布时，才由用户决定是否将对应版本合入并推送；打包请求本身不等于推送、部署或发布授权。保留现有 CI、签名、发布和上游边界。
