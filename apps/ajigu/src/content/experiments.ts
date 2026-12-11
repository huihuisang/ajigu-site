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
  text: Record<keyof typeof exploreCopy, { title: string; description: string }>;
};

export const experiments: Experiment[] = [
  {
    href: "https://ajigu-studio.github.io/experiments/fuzhou-rain/",
    date: "2026-12-11",
    poster: "/explore/fuzhou-rain.webp",
    preview: "/explore/fuzhou-rain.mp4",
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
