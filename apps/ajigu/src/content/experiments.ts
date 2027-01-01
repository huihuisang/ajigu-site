export const exploreCopy = {
  en: {
    intro: "Small experiments you can try in your browser.",
    open: "Try it",
    play: "Play preview",
    pause: "Pause preview",
    tab: "Opens in a new tab",
  },
  "zh-Hans": {
    intro: "一些可以在浏览器里动手玩的实验。",
    open: "进入体验",
    play: "播放预览",
    pause: "暂停预览",
    tab: "在新标签页打开",
  },
  "zh-Hant": {
    intro: "一些可以在瀏覽器裡動手玩的實驗。",
    open: "進入體驗",
    play: "播放預覽",
    pause: "暫停預覽",
    tab: "在新分頁開啟",
  },
  ja: {
    intro: "ブラウザで遊べる小さな実験を集めました。",
    open: "体験する",
    play: "プレビューを再生",
    pause: "プレビューを一時停止",
    tab: "新しいタブで開きます",
  },
  ko: {
    intro: "브라우저에서 직접 해 볼 수 있는 작은 실험들입니다.",
    open: "체험하기",
    play: "미리보기 재생",
    pause: "미리보기 일시 정지",
    tab: "새 탭에서 열림",
  },
};

type Experiment = {
  href: `https://${string}`;
  date: string;
  poster: string;
  preview?: string;
  guide?: Record<
    keyof typeof exploreCopy,
    { heading: string; paragraphs: string[]; feedback: string }
  >;
  text: Record<keyof typeof exploreCopy, { title: string; description: string }>;
};

export const experiments: Experiment[] = [
  {
    href: "https://experiments.ajigu.com/fuzhou-rain/",
    date: "2026-12-11",
    poster: "/explore/fuzhou-rain.webp",
    preview: "/explore/fuzhou-rain.mp4",
    guide: {
      en: {
        heading: "Three ways to explore the alley",
        paragraphs: [
          "The preview is a short video. Choose “Try it” to open the interactive scene in a new tab. Leave the preview paused if you want to compare the original lighting with your changes.",
          "Start with all four lanterns off. Light one near the front of the alley and follow its reflection down to the edge of the frame. Switch it off and try the farthest lantern. Which one lights up more of the path?",
          "Keep one lantern lit and turn up the rain slowly. Watch the edges of its reflection on the stones. Then switch off the last lantern and use the flashlight to find a detail you missed in the warm light.",
        ],
        feedback: "Report a problem with this experiment",
      },
      "zh-Hans": {
        heading: "在三坊七巷试试这三种玩法",
        paragraphs: [
          "这里播放的是一段预览视频。点「进入体验」，就能在新标签页里亲手调整巷子里的光和雨。可以先暂停预览，方便稍后对比最初的画面。",
          "先把四盏灯笼都熄灭，单独点亮离你最近的一盏。顺着倒影往下看，光一直铺到了哪块石板？再换成巷子深处的一盏，看看哪盏灯照亮的路面更多。",
          "留一盏灯亮着，慢慢调大雨量，观察石板上倒影的边缘。最后把灯笼熄灭，换用手电筒照一照墙角，找找刚才在暖光里没留意到的细节。",
        ],
        feedback: "反馈这个实验遇到的问题",
      },
      "zh-Hant": {
        heading: "在三坊七巷試試這三種玩法",
        paragraphs: [
          "這裡播放的是一段預覽影片。點選「進入體驗」，就能在新分頁裡親手調整巷弄裡的光和雨。可以先暫停預覽，方便稍後對照最初的畫面。",
          "先把四盞燈籠都熄滅，單獨點亮離你最近的一盞。順著倒影往下看，光一直延伸到哪塊石板？再換成巷子深處的一盞，看看哪盞燈照亮的路面比較多。",
          "留一盞燈亮著，慢慢加大雨勢，觀察石板上倒影的邊緣。最後熄滅燈籠，改用手電筒照照牆角，找找剛才在暖光下沒注意到的細節。",
        ],
        feedback: "回報體驗時遇到的問題",
      },
      ja: {
        heading: "三坊七巷で試したい三つの遊び方",
        paragraphs: [
          "このページで再生できるのは短いプレビュー動画です。「体験する」を選ぶと、新しいタブで路地の明かりや雨の強さを変えられます。動画を一時停止しておくと、元の景色と見比べられます。",
          "まず四つの提灯をすべて消し、手前の一つだけをつけてみましょう。石畳に映った光はどこまで届くでしょうか。次は路地の奥の一つだけをつけて、道を照らす範囲を比べてみてください。",
          "一つだけつけたまま少しずつ雨を強くして、石畳に映る光の輪郭を眺めてみましょう。最後の提灯を消したら、懐中電灯で壁際を照らしてみてください。暖かい光の中で見落としていたものが見つかるかもしれません。",
        ],
        feedback: "体験中の不具合を報告する",
      },
      ko: {
        heading: "싼팡치샹 골목에서 해 볼 만한 세 가지",
        paragraphs: [
          "이 페이지에서 재생되는 미리보기는 짧은 영상이에요. 등롱을 직접 켜거나 빗줄기를 바꾸려면 ‘체험하기’를 선택하세요. 새 탭에 골목이 열립니다. 미리보기를 잠시 멈춰 두면 탭을 오가며 처음 풍경과 직접 바꾼 모습을 비교할 수 있어요.",
          "먼저 등롱 네 개를 모두 끈 다음 가장 가까운 등롱 하나만 켜 보세요. 바닥에 비친 빛을 눈으로 따라가 보세요. 어느 돌까지 빛이 닿나요? 이번에는 그 불을 끄고 골목 안쪽에 있는 등롱 하나만 켜 보세요. 어느 쪽이 길을 더 넓게 비추나요?",
          "등롱 하나를 켜 둔 채 비의 세기를 조금씩 높여 보세요. 젖은 돌길에 비친 빛의 가장자리가 어떻게 달라지는지 살펴보세요. 마지막으로 남은 등롱까지 끄고 손전등으로 담벼락 아래를 비춰 보세요. 따뜻한 불빛 속에서 미처 보지 못했던 작은 부분을 찾아보는 것도 재미있어요.",
        ],
        feedback: "체험 중 발생한 문제 알리기",
      },
    },
    text: {
      en: {
        title: "Rainy Night in Fuzhou",
        description:
          "Switch the four lanterns on and off and watch their reflections change on the wet stones. Turn up the rain or explore the alley with a flashlight.",
      },
      "zh-Hans": {
        title: "福州的雨夜",
        description:
          "点亮或熄灭三坊七巷里的四盏灯笼，看看石板路上的倒影。还可以调节雨量，打开手电筒照照巷子。",
      },
      "zh-Hant": {
        title: "福州的雨夜",
        description:
          "點亮或熄滅三坊七巷裡的四盞燈籠，看看石板路上的倒影。也可以調整雨量，打開手電筒照照巷子。",
      },
      ja: {
        title: "雨の夜の福州",
        description:
          "三坊七巷の四つの提灯をつけたり消したりして、石畳に映る光を眺めてみてください。雨の強さを変えたり、懐中電灯で路地を照らしたりできます。",
      },
      ko: {
        title: "비 내리는 푸저우의 밤",
        description:
          "싼팡치샹 골목의 등롱 네 개를 켜고 끄며 젖은 돌길에 비치는 빛을 살펴보세요. 빗줄기를 조절하거나 손전등으로 골목을 비춰 볼 수도 있어요.",
      },
    },
  },
];
