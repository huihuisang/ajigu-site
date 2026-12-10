# 2026-12-10 iPhone 摆放、中断和隐私指示长尾研究

## 研究边界

默认美国英语，Google，2026-12-10 北京时间约 09:00。先阅读既有六篇指南与前三天研究，广泛搜集设备摆放、配件、权限指示、通话/音频中断、空间、全天连续录音、白噪音、手表、转写等任务。白噪音、锁屏、缺值、转写、手表和删除副本已有完整章节，不重复生产；全天/午睡专项缺乏当前公开版本证据，不写成能力。新五项都能由现有页面承接，不增加相近 URL。

正式站浏览器核实为 `https://ajigu.com/gosleep/`，旧域指南返回 301 指向当前相同路径。商店仍为 1.0.5，核对[公开商店](https://apps.apple.com/us/app/go-sleep-snore-recorder/id6799618137)和本机源码中的录音、路由/中断处理相关实现；源码只是开发状态，未将其恢复保证、阈值或附件选择方式承诺给公开版。原微信公众号方法链接本次仍无法访问，沿用 TUTU SOP，不声称重新核实原文。

## 免费样本和结果类型

Semrush 美国 `snore recorder`：月量估计 140、KD 36、Informational、CPC USD 1.87、全球 620；免登录余额由 3/5 降为 2/5，未注册试用、未调用付费 API。其数据库前十含商店、品牌官网、Reddit、视频和诊所比较页；AI Overview 存在是供应商标记，不是本机 Google 观察。近义词月量不相加，不把宽词量分给以下五个长尾。

实际 Google `snore recorder bluetooth phone calls`，参数 gl=us、hl=en，保存 10 个自然结果，出现 Android 比较页、商店、Amazon 电话录音器、SnoreLab、AutoSnore 支持等混合意图。一些结果明确 Missing bluetooth/calls，不能据此宣称精确长尾有量或排名空缺。没有观察到可引用的 PAA，不补造。浏览器环境/个性化不能保证纯美国排名；扩展显示的 AITDK 数据不作证据。更明确的任务证据来自实际 FAQ 提问和 Apple 官方步骤。

## 五个问题与页面分工

| 主词；相关表达 | 需求依据、缺口与具体交付 | 目标 URL/标题 |
| --- | --- | --- |
| where to place phone to record snoring；snore recorder phone case；phone under pillow recording | [SnoreLab FAQ](https://www.snorelab.com/faq-app)实际问手机壳，[Pillow 放置 FAQ](https://intercom.help/pillow_app/en/articles/3733546-will-pillow-work-under-my-pillow)实际问枕下放置。各应用传感器/位置建议不同，不移用固定厘米数。[Apple 麦克风排障](https://support.apple.com/en-us/101600)与[安全要求](https://support.apple.com/guide/iphone/important-safety-information-iph301fc905/ios)支持检查遮挡和充电通风。将原短设置章扩为完整步骤：遮挡检查、单变量可听性对照、充电、会话回退、无保证距离。 | `/gosleep/guides/record-sleep-talking-iphone/#step-2`，Position the iPhone without covering its microphone |
| snore recorder Bluetooth microphone；record sleep talking with AirPods；sleep recorder connected headphones | [NightSnore FAQ](https://nightsnore.com/faq)实际询问蓝牙/耳机；[Apple AirPods 设置](https://support.apple.com/en-us/108764)不能等同应用输入选择保证。记录附件状态，必要时只断开非必需配件做短会话对照；保留助听需求，播放输出不能证明录音输入，写清支持所需信息。 | 同页 `#step-7`，Check Bluetooth accessories without guessing the recording input |
| sleep recorder stops after phone call；snore recording interrupted；Do Not Disturb sleep recorder | NightSnore 和 SnoreLab FAQ 都处理来电；[Pillow 声音排障](https://intercom.help/pillow_app/en/articles/3733515-pillow-didn-t-record-any-sounds-during-sleep)涉及其他音频。不同应用规则不套用到 Go Sleep。按保存时间排查，核实会话状态，需要继续时主动开新会话，不能用静音/Focus 代替录音连续性保证。[Apple Focus](https://support.apple.com/en-us/105112)核实允许的联系人等设置边界。 | `/gosleep/guides/no-sleep-recordings/#step-6`，Check what happened around a call or audio interruption |
| sleep recorder storage full iPhone；sleep recordings taking space；delete app lose recordings | NightSnore FAQ 实际问空间，其他录音产品支持文档出现无法保存的存储路径问题，只证明任务类别，不复制 Android 操作。以 [Apple iPhone Storage](https://support.apple.com/en-us/108429)区分本机/云容量和卸载/删除；保留可用录音，处理不需要的内容后短测，不编造最低 MB 或恢复承诺。 | 同页 `#step-7`，Free iPhone storage without deleting useful recordings first |
| orange dot sleep recording iPhone；microphone indicator after recording；which app using microphone | [公开 iPhone 用户提问](https://www.reddit.com/r/iphone/comments/1xufyh2/iphone_microphone_indicator_constantly_on_but_no/)与声音应用隐私说明反映用户疑惑；以[Apple 硬件权限](https://support.apple.com/guide/iphone/control-access-to-hardware-features-iph168c4bbd5/ios)核实。网页工具无法读取时用 Ego 直接打开官方正文留证。区分使用、最近使用、保留片段和上传；按正常结束、Control Center 和权限核对，不建议隐藏指示灯。 | `/gosleep/guides/night-sounds/#orange-microphone-indicator`，What the orange microphone indicator does and does not tell you |

两篇生成页标题保持原任务，描述更新覆盖新操作问题；概览描述包含指示灯。每章开头直接答题，带可执行步骤、适用范围、失败回退、实例及相关内链。最终完整正文和 meta description 以 `guides.ts`、概览 HTML 为准，同 URL 章节共用其页面元数据，不造五个重复落地页。原 step-2 扩写而不改变锚点，另四章追加。未执行实际录音/通话/删除测试，没有将建议写成实测。

## GSC 基线与限制

GSC 为全国家、全设备的页面过滤汇总，不等同美国关键词样本。截至本轮可读的 12 月 7 日完整数据，11 月 24–30 日与 12 月 1–7 日各 1 曝光、0 点击，来自旧子域。唯一可见非品牌词 `snoring sounds in words` 在前窗口曝光 1、位置 86；后一窗口未回传查询明细，不能当作非品牌曝光为零。总样本和延迟不足以解释新内容的效果。

六篇检查五篇 PASS 且 canonical 一致；昨天新增报告页已收录，最近抓取 12 月 9 日 01:36:53 UTC。这是单站收录观察，不证明提交因果或排名提升。录梦话页 API 仍为 unknown，昨日浏览器显示 discovered，存在接口/时点差异，不能写成掉索引。其余旧页最近抓取还在 12 月 7–8 日，不声称已抓取本轮章节。

## 素材、验证与发布边界

沿用现有品牌素材，不新增第三方图片。待补拍：枕外通风/无遮挡摆放对照；附件连接及配件型号记录；中断前后会话时间；iPhone Storage 的卸载/删除区别；Control Center 的最近麦克风使用信息。只用测试数据，遮去来电人等私人信息。当前不需要伪造示例截图。

只改 Go Sleep 内容、对应修改日期和兼容哈希；三个实改页为 12 月 10 日，其他指南保留原日期。持续授权按 memory/gosleep-seo.md 执行，部署、线上核验和搜索引擎回执另记发布记录。原始研究/GSC/浏览器证据仅留本机独立证据目录。
