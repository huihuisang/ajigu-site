# ajigu Website

One Astro application serves the studio and all products at ajigu.com. It uses
React, TypeScript, Tailwind CSS and shared shadcn/ui components.

## Workspace

- `apps/ajigu/src/components`: studio and Nameplate pages.
- `apps/ajigu/src/products`: TypeNote, Moodsk, Go Sleep, DailyApod, TUTU and LogLift modules.
- `apps/ajigu/public/<product>`: frozen product assets and static source documents.
- `packages/ui`: shared tokens and shadcn/ui components.
- `packages/site-kit`: navigation, layouts, content models and URL mapping.

Product URLs are `/typenote/`, `/moodsk/`, `/gosleep/`, `/dailyapod/`, `/tutu/` and `/loglift/`.
Existing locale and guide paths follow each product prefix. TypeNote keeps its
`?lang=` language parameter. Nameplate URLs stay unchanged.

LogLift uses complete namespaced paths and the shared product landing template.
Its five localized detail pages link to the published 0.1.1 release. It has no
legacy domain or redirect output. The reusable onboarding workflow is in
`.agents/skills/ajigu-add-product/SKILL.md`.

The studio homepage pairs an arc of app icons with a selected product preview.
Visitors can select an icon, swipe or use the arrow keys. The product index
and language links also work without JavaScript. Each locale uses its own
product names and links from `apps/ajigu/src/content/home.json`.
Inputs, template licenses and export instructions are in `design/mockups`.
Native app icon provenance remains in `packages/site-kit/icons/sources.json`;
that manifest is excluded from public output.

## Design system

The current visual specification is `docs-ai/011-lumno-design-system/000-plan.md`.
It replaces the older Gallery White dimensions and surface rules. Product copy,
asset provenance, routes and interaction contracts remain authoritative.

`packages/ui/src/styles/tokens.css` owns the spacing scale, semantic layout,
surfaces, typography, radii, elevation and motion values. `global.css` maps these
roles to the existing shadcn API. Shared marketing layout lives in `site.css`;
the product gallery composes these roles in `apps/ajigu/src/styles/gallery.css`.
Use existing semantic tokens before adding a component-specific value.

Open Sans, EB Garamond and Cormorant Garamond ship as local WOFF2 assets. Their
OFL notices are in `packages/ui/licenses` and the build includes them under
`/licenses/`. CJK text uses locale-specific system fonts. Product artwork and
native demo surfaces retain their own identity.

Node 22.23.4 or later is required; CI uses Node 24. The package manager version is
pinned in `package.json`. Install with `pnpm install --frozen-lockfile`.

```sh
pnpm dev
pnpm check
pnpm test
pnpm build
pnpm preview
```

The development and preview servers bind to loopback on port 8770. All product
pages share this origin. `pnpm build` runs Astro once and collects the website in
`dist/ajigu`; the other five applications are retired.

The same command also generates five static compatibility outputs under
`dist/redirects/<product>`. They contain instant HTML redirects and retained public
assets for offline compatibility regression checks. These are not production
redirect services. Agent tasks use their registered
output directory. `STUDIO_OUTPUT_DIR` can select another root; preview and build
checks use the same setting.

Astro compiler staging uses the shared `node_modules/.cache/studio-build/`
directory on the source volume; this avoids cross-device rename failures.
Dependency, compiler and generated-type caches are excluded from version control.

### Local release checks

Run `pnpm release:setup` once in each colocated jj clone and after changing
the guard scripts. It installs a repository-local Git pre-push hook and a jj
Git wrapper that enables the hook for pushes. Existing custom hooks or wrappers
require manual integration. Ordinary pushes to other branches are unaffected.

For an authorized production release, fetch origin, review the committed local
`main` bookmark and its diff against `main@origin`, then run:

```sh
task-artifacts run TASK_ID -- pnpm release:main
```

The command also works as `pnpm release:main` without a task ID. It tests a
temporary archive of the local main commit with a frozen install and
`pnpm verify`. It only pushes that exact commit to origin/main on success.
Uncommitted files outside the bookmark are excluded. The temporary checkout
and its browser evidence are removed on exit. For debugging, run
`task-artifacts run TASK_ID -- pnpm verify` in the matching source checkout.
Running verification alone never pushes or unlocks a future push.

`pnpm verify:core` checks peers, formatting, types, unit tests, the build and
its output. Local `pnpm verify` also runs `pnpm verify:browser` for browser,
layout, visual, header, contact, locale, store and redirect checks.
Browser suites run in up to three workers. An ordinary `pnpm verify` runs
all eight. For releases, the verifier compares the committed candidate with
the exact origin/main commit using a NUL-delimited diff. Changes limited to works order,
gallery mockups or text in contact, Moodsk and TUTU story translations run
JSON formatting checks, unit tests, a production build, output validation and
mobile and desktop checks on affected routes. On macOS the last successful
release check can be reused for 24 hours for the same base, candidate and
toolchain fingerprint. Direct `pnpm verify` does not use this cache.

Other changes run the core pipeline. Changes confined to known homepage, contact or
product files run the union of their browser checks. Product checks include
the homepage, and changes to product pages.json also check languages and
redirects. New, removed, renamed, shared and unrecognized files, including
test and build scripts, trigger all suites. The push hook rejects a changed
remote base or candidate. To time the same checks without pushing, run
`bash scripts/release/verify.sh BASE_SHA CANDIDATE_SHA` with two full commit
IDs in the colocated repository. The first must be an ancestor of the second.

GitHub Actions runs only the frozen install and `pnpm verify:core` before
uploading the verified artifact for Pages. The local guard prevents accidental
pushes in configured clones. It cannot enforce policy on other clones, GitHub
web edits, or deliberate hook bypasses.

After a successful production deployment, the independent IndexNow job verifies
the live revision and compares canonical sitemap pages with the latest
`indexnow-state` artifact from main. Without a checkpoint it downloads the
previous successful production build. Missing baselines stop notification
instead of submitting the entire site. Text, metadata, structured data, links
and alt text count as content. CSS and icon asset changes alone do not.

The job checks the public root key before sending added, changed and removed
URLs to Bing. It retries transient failures three times. Only an empty diff
or HTTP 200/202 advances the checkpoint. Check the job summary and logs for
the result and URL list. An accepted batch does not imply indexing.
Notification failures do not block Pages. Retry the job while that revision
is live, or let the next deployment compare against the last checkpoint.

Browser checks use Playwright with installed Chrome locally and installed
Playwright Chromium in CI. They cover all six products and their language routes,
static compatibility pages, responsive layouts, product demos, sound opt-in,
storage failures and the original PNG export.
Layout checks cover every localized product detail page, including LogLift, at six viewport widths.
They measure module and heading alignment, shared spacing, expanded chapters and
no-script fallbacks. Local release verification runs them after browser checks.
Use `pnpm format:check` to check the new workspace code style.
Visual-system checks cover five homepage languages at eight widths. They verify
rendered font families, original headline text, grid geometry, nested media,
navigation bounds, local font requests and TypeNote key feedback.

## Source and publication boundaries

Edit the new marketing sources in `apps/` and `packages/`. The root landing HTML
and `studio/` are the previous static reference, used by legacy regression tests.
The root `nameplate/` and `assets/` remain the original editor and asset sources;
the workspace build includes them without applying its new layout or CSS.
Do not edit generated output or maintain the old product checkouts in parallel.

The main site publishes from the verified `ajigu-com` CI artifact through
`.github/workflows/deploy-studio.yml`. Its deployment job has Pages and OIDC
permissions; the reusable candidate workflow remains read-only.

The five legacy product domains use Cloudflare Single Redirects. Six ordered
rules preserve shared resource paths, product paths and query strings, and return
server-side HTTP 301 responses. The five DNS records are proxied CNAMEs to
ajigu.com. The existing www rule and all other DNS records stay unchanged.

The reviewed rule source is `scripts/legacy-redirect-rules.mjs`. No cross-repository
publisher is used. CI only publishes the main website artifact; local HTML
compatibility outputs remain available for offline migration regression checks.

Repository backups, restore checks, edge checks and the guarded retirement flow
are documented in `docs-ai/008-legacy-domain-retirement`. Persistent backups remain
outside task cleanup and include Git bundles and issue/PR JSON. Original GitHub
identities, URLs, stars and issue numbers cannot be restored exactly. Platform
credentials, Actions logs/caches and account-level Projects are not included.

```sh
task-artifacts run TASK_ID -- node scripts/check-edge-redirects.mjs EVIDENCE_JSON
```

## Languages

- `/` — English (default)
- `/zh-hans/` — 简体中文
- `/ja/` — 日本語
- `/zh-hant/` — 繁體中文
- `/ko/` — 한국어

Each studio language has a `contact/` page under its homepage path. The page shows
the existing support email, GitHub profile and public feedback link. Language
switching keeps the contact page open. Run `pnpm test:contact` after building to
check navigation, metadata and responsive layouts with and without JavaScript.

## Explore

The studio navigation links to `explore/` under each language root. Publish the
standalone experiment in [Ajigu-Studio/experiments](https://github.com/Ajigu-Studio/experiments)
first. Verify its public HTTPS link before adding a dated entry with five
translations to `apps/ajigu/src/content/experiments.ts`. Put a landscape poster
and an optional silent MP4 in `apps/ajigu/public/explore/`. Newer entries appear
first. The gallery loads videos on demand and opens the full experience in a
new tab. Run `pnpm verify` to check every locale, asset and destination.

## Nameplate Studio

- `/nameplate/` — English
- `/nameplate/zh-hans/` — Simplified Chinese

The URL sets the editor language. A language switch keeps the current design and updates the URL, metadata, and help text. Old `?lang=` links redirect to the matching route. Traditional Chinese uses the supported Chinese editor; Japanese and Korean use the English editor.

The English HTML is the shared editor template. Text and metadata live in `nameplate/app.js`. After changes to either file, generate both static pages:

```sh
node scripts/build-nameplate.mjs
node scripts/build-nameplate.mjs --check
node --test scripts/seo.test.mjs
node --test scripts/templates.test.mjs
node --test scripts/images.test.mjs
```

The generator updates English fallback text and creates the Chinese page. Do not edit `nameplate/zh-hans/index.html` directly. Keep the guide consistent with the actual editor and export behavior.

The template catalog includes Blank, Classic, Navy & Gold, Coral Pop, and Forest. Additional panel backgrounds live in `nameplate/assets/templates/`. They load before the catalog is shown. The source designs came from `../nameplate-studio`, but its old deployment script must not be used: it removes the published directory and overwrites the locale and SEO integration. Sync changes selectively and run all regression tests.

## Images

Display images and template thumbnails use WebP. Original PNG files remain as conversion inputs and for existing external URLs. Favicons, Apple touch icons, and social preview metadata keep PNG for compatibility. PNG downloads from the editor remain unchanged.

After adding or replacing a PNG asset, install Google's `cwebp` encoder and rebuild:

```sh
node scripts/build-images.mjs
node scripts/build-nameplate.mjs
node --test scripts/*.test.mjs
```

The image generator keeps source dimensions and metadata. Icons use lossless compression; print backgrounds use quality 92 and sharp YUV conversion. `assets/image-sizes.json` records the byte counts. The three template backgrounds fall from 6,449,872 to 662,974 bytes.

Keep the logo and first product row eager. Later product icons use native lazy loading and asynchronous decoding. Declare image dimensions to reserve layout space. All five template previews are visible in the editor, so their backgrounds must load before thumbnail generation; do not add lazy loading to those required images.

## Marketing content

Edit studio content in `apps/ajigu/src/content/`, shared copy in
`packages/site-kit/src/copy.json`, and TypeNote content in
`apps/ajigu/src/products/typenote/content/`. Product interactions are React components;
marketing layout and metadata are shared workspace modules.

All eight product pages share `ProductStory`, `ProductStoryLayout.astro` and
the guide card components in `packages/site-kit`. The route-based adapters use
`ProductLanding.astro` or provide product media and copy to the same story slots.
TypeNote renders the shared story from its query-based language island. The
product navigation carries the primary action, and language links live in the
product footer.

Guide directories and article routes are registered in
`apps/ajigu/src/content/product-guides.ts`. Archived articles under
`apps/ajigu/public/<product>` supply their original copy and media to
`GuideArticleLayout.astro`. Editorial guides and generated workflows use the
same layout. All articles end with related guide cards and the product action.
Use `pnpm test:guides` to verify entry points, card grids and article layouts.

The import baseline in each product module’s `compatibility.json` records original URLs and file hashes,
including documented metadata repairs. Update it only for reviewed changes.
The old product repositories remain intact as historical deployment targets;
only compatibility publication uses the guarded redirect process above.

### 产品详情页的政策与条款

共享产品页脚统一展示隐私政策与服务条款。新增产品时，必须核实产品的实际数据处理方式，并在 `ProductStoryFooter.tsx` 的 `productPrivacy` 配置中填写该产品有效的隐私政策地址，或在产品的 `footerLinks` 中提供对应链接。优先沿用产品现有政策；不同产品不可照搬涉及照片、键盘输入、支付或账号的承诺。通用条款入口不能替代应用商店条款或开源许可证；产品有专属条款时在 `footerLinks` 中明确配置，并核对所有语言页面的链接。
