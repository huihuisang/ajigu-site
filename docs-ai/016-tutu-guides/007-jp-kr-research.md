# TUTU 日本与韩国关键词调研

核查日期 2026-12-03（北京时间）。

## 页面方案

沿用八个现有主题与目录顺序。目录采用 `/tutu/guides/{locale}/`，文章采用 `/tutu/guides/{slug}/{locale}/`。日、韩产品页及帮助页直接通向本语言目录。原英文和简体中文继续使用各自现有模板及路径，并互链四种语言。产品页承接品牌和工具意图，教程回答具体操作。

- AC-01 实测 Semrush 免费样本，补查两地关键词月量，保存来源、查询条件、缺失值与竞争样本。
- AC-02 本地接入 16 篇教程，核对本地用语、操作步骤、演示、常见问题、关联主题和商店入口。
- AC-03 构建并在浏览器验证四语言目录、互惠 hreflang、canonical、sitemap、媒体和主要布局。
- AC-04 交付后续产品可执行的免费调研 SOP。

## 结果

[关键词数据 CSV](008-jp-kr-keywords.csv) 有 67 个独立候选词和 84 条来源记录，覆盖两地各八个主题。同一词的不同来源各占一行。Naver 单设备显示 <10 时保留原显示，合计区间按两设备的整数上下界推导。Semrush 的 K 是报告显示精度。

| 市场 / 搜索引擎 | 查询 | 月均量或近 30 天 | KD / CPC |
| --- | --- | ---: | --- |
| JP Google · Semrush | iPhone 写真 モザイク | 3.6K | 41 / USD 0.29 |
| JP Google · aramakijake.jp | iPhone 写真 モザイク | 1,280 | — |
| JP Yahoo! JAPAN · aramakijake.jp | iPhone 写真 モザイク | 320 | — |
| JP Google · Semrush | iPhone 写真 切り抜き | 4.4K | 33 / USD 0.52 |
| JP Google · aramakijake.jp | iPhone 写真 消しゴム | 2,880 | — |
| JP Google · aramakijake.jp | iPhone 写真 背景 消す | 168 | — |
| JP Google · aramakijake.jp | iPhone 写真 ウォーターマーク | 16 | — |
| KR Google · Semrush | 아이폰 사진 모자이크 | 260 | 24 / — |
| KR Naver · Ddaktool | 아이폰 사진 모자이크 | 1,300（PC 170 + 移动 1,130） | — |
| KR Naver · Ddaktool | 아이폰 사진 누끼 따기 | 490（50 + 440） | — |
| KR Naver · Ddaktool | 아이폰 사진 사람 지우기 | 140（10 + 130） | — |
| KR Naver · Ddaktool | 아이폰 사진 워터마크 넣기 | 140（10 + 130） | — |
| KR Naver · Ddaktool | 아이폰 사진 스티커 만들기 | 110–119（<10 + 110） | — |

Semrush 是 Google 过去 12 个月的滚动估计；aramakijake.jp 结果页未披露覆盖月份和估计口径。日本打码同词两份 Google 估计相差约 2.8 倍，原值各自保留。韩国 Naver 为近 30 天的 Search Ads API 设备估计。日、韩 Google 的消除路人词在 Semrush 界面显示 N/A，记录为未确认。日本其余缺量主题采用定性判断。韩国 Naver 的 30 条匹配记录覆盖全部主题。历史美国数据单独保存在 [英语研究](001-research.md)。 [Semrush](https://www.semrush.com/free-tools/keyword-search-volume-checker/)、[aramakijake.jp](https://aramakijake.jp/)、[Ddaktool Naver](https://ddaktool.com/en/naver-keyword)

### 免费工具实测

| 工具 | 地区、入口与额度 | 本次结果 |
| --- | --- | --- |
| [Semrush 免费查询](https://www.semrush.com/free-tools/keyword-search-volume-checker/) | 加载后显示 5/5。关闭推广弹层，选 Japan / South Korea，输入当地语言。在注册弹窗选 **See results of the Free Tool**。 | 无账号。确认三份月量、KD、意图及 Google 前十条结果。两条路人词未确认。查询后余额为 0/5。 |
| [Semrush 免费账户](https://www.semrush.com/blog/what-can-i-do-with-a-free-account-from-semrush/) | 官方称核心工具共用每日 10 个报告。 | 本次采用免登录网页。账户入口、API 和 MCP 权限未实测。 |
| [SOKUFU](https://sokufu.com/en/tools/related-keywords/) | 免登录。界面注明最多 300 个建议，前 100 个可取日本 Google 12 月均量。 | 打码种子未返回 Google 建议，查询量环节不可用。 |
| [Ddaktool Google](https://ddaktool.com/en/google-keyword) | 免登录。固定 South Korea / Korean / Google，单次最多 10 词。请求期 2025-12 至 2026-11。 | 样本返回上游 TWO_STEP_VERIFICATION_NOT_ENROLLED，未返回 Google 月量或词建议。 |
| [Ddaktool Naver](https://ddaktool.com/en/naver-keyword) | 免登录。每次最多 5 词，自动去空格。界面标注全站 2 秒间隔、每分钟 20 次、单并发。 | 六批各五词成功。中途收到限流，额度恢复后完成。 |
| [SearchBlueprint](https://searchblueprint.io/free-tools/keyword-checker) | 表单可选日本、韩国，标称每批 100 词。 | 日本样本提交后，工具提示只对付费客户开放。 |
| [AISEO](https://aiseo.ai/tools/keyword-volume-checker) | 日本可选，界面标称免账号 3 次/日、20 词/次。 | 日本 20 词提交后人机校验失败。 |
| [aramakijake.jp](https://aramakijake.jp/) | 免登录逐词查询，未见明确日配额。 | 四组估计值、三个明确无数据结果。后续有加载超时并出现浏览器拦截，停止该入口。 |
| [Google Trends](https://trends.google.com/) | 两地均填过去 12 个月、网页搜索及三个当地词。 | 图表均报错，未取得数列，也未继续作五年比较。 |
| [Naver DataLab](https://datalab.naver.com/keyword/trendSearch.naver) | 免登录。韩国综合搜索、全设备、全年龄性别、日频。 | 表单运行成功，保存官方表格。 |
| [Ahrefs](https://ahrefs.com/keyword-generator) / [ラッコキーワード](https://rakkokeyword.com/) | 打开候选页面，后者试填日本打码词。 | 未取得可归档月量。已有免费数据源后，Google Keyword Planner 和 XunL 未提交。 |

### 趋势和竞争

在 Naver DataLab 同组比较 `아이폰 사진 모자이크`、`아이폰 사진 누끼 따기`、`아이폰 사진 사람 지우기`，2025-12-02 到 2026-12-02，共 366 个日点。日指数均值分别为 54.27、16.23、4.64。峰值为 100（2026-01-09）、35.56（2026-09-23）、33.33（2026-04-05）。一个年度样本不足以判断重复季节性。日点的 0 是该工具的指数。 [Naver DataLab 对比页](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_fe4d28c3ad37ed63c82b4ad5c618d231)

- 日本打码，Semrush 前十条有 App Store 6、Yahoo! 知恵袋 2、视频 1、note 文章 1。实时 Google 前五条有 App Store 2、教程 2、Canva 工具 1，并有 AI 概览。教程回答局部打码和系统遮挡，配图展示发送前怎么检查。 [Google JP 样本](https://www.google.co.jp/search?hl=ja&gl=jp&q=iPhone+%E5%86%99%E7%9C%9F+%E3%83%A2%E3%82%B6%E3%82%A4%E3%82%AF)
- 韩国打码，Semrush Google 前十条有博客或教程 5、视频 4、App Store 1。Naver 实时结果有 AI Briefing、教程、工具与视频。以 `모자이크` 为主词，覆盖 `블러 처리`、脸与截图。 [Naver 样本](https://search.naver.com/search.naver?query=%EC%95%84%EC%9D%B4%ED%8F%B0+%EC%82%AC%EC%A7%84+%EB%AA%A8%EC%9E%90%EC%9D%B4%ED%81%AC)
- 日本消除路人，实时 Google 前五条有 App Store 3、Clean Up 教程 1、工具对比 1。韩国路人和打码的实时 Google 检查遇验证码，韩国打码仍有 Semrush 的十条结果。教程突出影子、反射和直线边缘处理。 [Google JP 样本](https://www.google.co.jp/search?hl=ja&gl=jp&q=iPhone+%E5%86%99%E7%9C%9F+%E4%BA%BA%E3%82%92%E6%B6%88%E3%81%99)
- 日本切图，Semrush 前十条为教程或编辑文章 5、问答 1、Apple 支持 1、App Store 1、视频 2。实时 Google 前五条有 Apple 支持、三个教程和一条问答。韩国 `누끼 따기` 实时 Google 前五条为 Naver Blog、两篇 Tistory 和两篇站点教程。正文覆盖透明背景、边缘检查与导出后回读。 [Apple 日本照片切图说明](https://support.apple.com/ja-jp/102460)、[Google KR 样本](https://www.google.co.kr/search?hl=ko&gl=kr&q=%EC%95%84%EC%9D%B4%ED%8F%B0+%EC%82%AC%EC%A7%84+%EB%88%84%EB%81%BC+%EB%94%B0%EA%B8%B0)

Semrush 为其数据库排序。实时结果使用 Google 的语言和地区参数，设备、网络位置、时间和个性化都可能改变结果。其余主题使用当地语言网页样本判断意图，未声明固定排名或 KD。Google 相关搜索的七个实见长尾也单独入表，如「クリーンアップ ない」「写真切り抜き できない」「누끼 안됨」。检索建议用于补充问题，月量留空。

### 两地页面优先级

P1 优先观察，P2 为具体操作入口，P3 为品牌帮助。依赖新版 TUTU 的内容注明开发版，系统步骤按已核实能力撰写。表格的优先级是页面策略推断。目录顺序沿用现有任务流程。

| 主题 | 日本 | 韩国 | 页面回答 |
| --- | --- | --- | --- |
| 入门 | P3 TUTU 使い方，品牌帮助，宽泛的通用编辑词量待核 | P3 TUTU 사용법，通用使用长尾 Naver 两设备均 <10 | 第一次编辑、选择初始模式、重看应用内引导。 [JP 商店](https://apps.apple.com/jp/app/tutu-ai-object-remover/id6480340301)、[KR 商店](https://apps.apple.com/kr/app/tutu-ai-object-remover/id6480340301) |
| 物体消除 | P1 iPhone 写真 人を消す，系统与应用工具混合，消しゴム 有次词量 | P1 아이폰 사진 사람 지우기，Naver 140，博客有多品牌方案 | 按物体形状选框或刷，处理影子、电线及反射。 [JP Appliv](https://app-liv.jp/articles/145344/)、[KR FramePrompt](https://frameprompt.kr/guide/ai-remove-object) |
| 文字消除 | P1 iPhone 写真 文字を消す，工具缺量，结果出现网页编辑器 | P1 아이폰 사진 글자 지우기，Naver 10–19，需区分 OCR 和消除 | 单词选择、笔画或矩形及手动补选。 [JP 文字消除工具](https://aiphotoeditor.im/ja/remove-text-from-image/)、[KR Apple OCR](https://support.apple.com/ko-kr/120004) |
| 隐私打码 | P1 iPhone 写真 モザイク，Google 3.6K，商店和教程密集 | P1 아이폰 사진 모자이크，Google 260、Naver 1,300，博客与视频密集 | 模糊、像素化和不透明遮挡，含可用的系统方法。 [JP 截图教程](https://zetastitch.com/ja/use/redact/)、[KR Naver 样本](https://search.naver.com/search.naver?query=%EC%95%84%EC%9D%B4%ED%8F%B0+%EC%82%AC%EC%A7%84+%EB%AA%A8%EC%9E%90%EC%9D%B4%ED%81%AC) |
| 文字水印 | P2 iPhone 写真 透かし 入れ方，次词 ウォーターマーク Google 16 | P2 아이폰 사진 워터마크 넣기，Naver 140，有工具结果 | 署名与满屏重复各适合什么，按缩略图调节。 [JP MetaCam](https://metacam.pics/ja/blog/watermark-photos-iphone/)、[KR 水印工具](https://fotolumoria.com/ko/tools/watermark/) |
| 截图标注 | P2 iPhone スクショ 矢印，圈选和标准工具意图，量待核 | P2 아이폰 스크린샷 화살표，Naver 0–18，估计量低但操作明确 | 箭头指目标，圆圈划范围，编号解释顺序。 [JP 截图标记样本](https://poraggio.com/2026/12/01/iphone-screenshots-markup/)、[KR Apple 截图说明](https://support.apple.com/ko-kr/guide/iphone/iphc872c0115/27/ios/27) |
| 主体分离 | P2 iPhone 写真 切り抜き，Google 4.4K，系统意图强 | P2 아이폰 사진 누끼 따기，Naver 490，博客与原生教程较多 | 抠出单独对象、保留透明度和边缘，接到贴图教程。 [JP Apple 指南](https://support.apple.com/ja-jp/102460)、[KR 操作样本](https://extrememanual.net/43091) |
| 照片贴图 | P2 iPhone 写真 ステッカー 作り方，Apple 教程可见，量待核 | P2 아이폰 사진 스티커 만들기，Naver 110–119 | 系统贴纸、消息复用和在另一张照片上排版。 [JP Apple 指南](https://support.apple.com/ja-jp/guide/iphone/iph9b4106303/26/ios/26)、[KR Apple 指南](https://support.apple.com/ko-kr/guide/iphone/iph9b4106303/27/ios/27) |

### 发布口径与证据

Apple Lookup 查询 JP、KR 均回传 1.0.5、iOS 17.0 起，文字消除发行说明为当地语言。商店说明允许免费试编辑，保存到照片图库需要 Premium。隐私打码、水印、标注、抠图、贴图和新版启动设置按开发界面说明。应用截图标题使用各自语言，部分短片和应用画面为简体中文。 [JP Lookup](https://itunes.apple.com/lookup?id=6480340301&country=jp)、[KR Lookup](https://itunes.apple.com/lookup?id=6480340301&country=kr)

CSV 的 `evidence_file` 对应本机目录 `~/.local/share/tutu-jp-kr-seo-evidence-2026-12-03/`。原始证据含浏览器结果存档、工具报错、商店查询及 Naver 官方 XLSX。教程测试截图和命令输出位于任务产物 `d12473bd4f5d4763b69a39dfa6bf5bf0`。复用流程见 [免费 SEO 调研 SOP](009-free-seo-research-sop.md)。

## 实施与验收

- AC-01 通过。免登录实测 Semrush 及两个市场的备选工具。数据 CSV 保留月量、区间、缺失值、SERP 与趋势来源。Google Trends 两地图表未返回，Google 的部分长尾量和 KD 仍待补核。原始证据的 SHA-256 清单摘要为 `447c6926dd94e1b2a2cb050f46f70d49556eaf6924716932eee1aff7605fb6b7`。
- AC-02 通过。现有八个主题各增加日、韩两篇，目录及帮助页链接已接入。五篇既有专题沿用专题媒体，另外三篇使用已有引导、切图和贴图素材。现有英中存档文章也补上对应的语言互链。
- AC-03 通过。类型检查、构建产物、根 sitemap 145 URL、四语言 canonical 与 hreflang、26 篇编辑文章、18 段内嵌短片、272 项浏览器页面/视口检查及 211 项旧重定向通过。全量 `pnpm verify` 的单测为 76/77。父提交已有同一项品牌素材清单断言差异，清单额外包含四张头像，相关源码和测试未改。验证范围为本地构建与浏览器。
- AC-04 通过。SOP 及样例字段可用于其他产品。网站尚未发布，索引及自然搜索效果待发布后观测。
