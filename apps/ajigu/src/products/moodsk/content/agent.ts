import { productPath } from "@ajigu/site-kit/urls";

export function moodskAgentPath(productLocaleRoute: string) {
  return productPath("moodsk", `${productLocaleRoute}agent/`);
}

export const agentCopy = {
  "en-GB": {
    link: "For Agents",
    title: "Moodsk CLI for Agents",
    copy: "Copy",
    copied: "Copied",
    permissions: "Local control",
    status: "CLI coming soon",

    intro:
      "Let a local agent find desktop themes, set wallpapers, change folder icons, and switch cursor effects on your Mac.",
    availability:
      "Coming in a future Moodsk release. The CLI installer and minimum supported app version will be listed here when available.",
    setup: "Connect your agent",
    steps: [
      "Install the compatible Moodsk app and the Moodsk CLI.",
      "Open Moodsk, go to More, and turn on Allow local Agent control. Keep Moodsk running.",
      "Add the Skill to your agent’s skill folder and run the status command to confirm the connection.",
    ],
    skill: "Download Agent Skill",
    commands: "Try a command",
    example:
      "Ask your agent to find an ocean theme, then apply its wallpaper using the exact theme ID from the results.",
    control:
      "Control is off by default. Turning it on lets programs in your Mac login session send commands. Folder icon changes require your confirmation. Paid themes still require access in Moodsk.",
  },
  "zh-Hans": {
    link: "接入 Agent",
    title: "Moodsk Agent CLI",
    copy: "复制",
    copied: "已复制",
    permissions: "本机控制权限",
    status: "CLI 开发中",

    intro: "让 Agent 帮你换壁纸、找主题，搭配文件夹图标和光标特效。",
    availability: "可先下载 Skill，待 CLI 发布后再连接。",
    setup: "接入步骤",
    steps: [
      "安装兼容版本的 Moodsk 和 Moodsk CLI。",
      "打开 Moodsk，在「更多」中开启「允许本机 Agent 控制」，并保持应用运行。",
      "将 Skill 放入 Agent 的技能目录，再运行状态命令确认连接。",
    ],
    skill: "下载 Agent Skill",
    commands: "命令示例",
    example: "让 Agent 搜索海洋主题，再用搜索结果中的主题 ID 应用主壁纸。",
    control:
      "控制默认关闭。开启后，当前 Mac 登录会话中的程序可以发送命令。修改文件夹图标需要你确认，付费主题仍按 Moodsk 的购买状态检查权限。",
  },
  ja: {
    link: "エージェント向け",
    title: "エージェント向け Moodsk CLI",
    copy: "コピー",
    copied: "コピー済み",
    permissions: "ローカル操作の許可",
    status: "CLI は提供予定",

    intro:
      "ローカルエージェントから Mac のデスクトップテーマを探し、壁紙、フォルダアイコン、ポインタのエフェクトを変更できます。",
    availability:
      "今後の Moodsk リリースで提供予定です。CLI インストーラと対応する最小アプリバージョンは、公開時にここに掲載します。",
    setup: "エージェントを接続する",
    steps: [
      "対応版の Moodsk と Moodsk CLI をインストールします。",
      "Moodsk の「その他」で「ローカルエージェントの操作を許可」をオンにし、アプリを起動したままにします。",
      "スキルをエージェントのスキルフォルダに追加し、ステータスコマンドで接続を確認します。",
    ],
    skill: "エージェントスキルをダウンロード",
    commands: "コマンドを試す",
    example:
      "海をテーマにしたデスクトップを探し、検索結果に表示されたテーマ ID で壁紙を適用するようエージェントに頼んでみましょう。",
    control:
      "操作の許可は初期状態でオフです。オンにすると、Mac のログインセッション内のプログラムがコマンドを送信できます。フォルダアイコンの変更には確認が必要です。有料テーマの利用条件は Moodsk と同じです。",
  },
  ko: {
    link: "에이전트용",
    title: "에이전트용 Moodsk CLI",
    copy: "복사",
    copied: "복사됨",
    permissions: "로컬 제어 권한",
    status: "CLI 출시 예정",

    intro:
      "로컬 에이전트로 Mac에서 데스크톱 테마를 찾고 배경화면, 폴더 아이콘, 커서 효과를 바꿀 수 있습니다.",
    availability:
      "향후 Moodsk 버전에서 지원할 예정입니다. CLI 설치 파일과 최소 지원 앱 버전은 출시 시 이 페이지에 안내합니다.",
    setup: "에이전트 연결하기",
    steps: [
      "호환되는 Moodsk 앱과 Moodsk CLI를 설치합니다.",
      "Moodsk의 더 보기에서 ‘로컬 에이전트 제어 허용’을 켜고 앱을 실행한 상태로 유지합니다.",
      "스킬을 에이전트의 스킬 폴더에 추가한 뒤 상태 명령으로 연결을 확인합니다.",
    ],
    skill: "에이전트 스킬 다운로드",
    commands: "명령 실행해 보기",
    example:
      "에이전트에게 바다 테마를 찾고 검색 결과의 테마 ID를 사용해 배경화면을 적용해 달라고 요청하세요.",
    control:
      "제어는 기본적으로 꺼져 있습니다. 켜면 Mac의 현재 로그인 세션에서 프로그램이 명령을 보낼 수 있습니다. 폴더 아이콘을 변경하려면 확인이 필요하며, 유료 테마에는 기존 Moodsk 이용 권한이 적용됩니다.",
  },
} as const;
