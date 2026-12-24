// Correct claims in the published rendering while retaining the frozen source documents.
const typeNoteGuideCorrections: Record<string, [string, string][]> = {
  "/typenote/guides/keyboard-sounds/": [
    ["with under 8ms delay—free and open source", "using a free, open-source app"],
    [
      "Every keystroke plays a note, with under 8 milliseconds of latency, in any app.",
      "Each keystroke can play the next note as you type.",
    ],
    [
      "No. Sound is generated locally with under 8ms latency—you will not notice it.",
      "Sound is generated on your Mac. Response varies by device and audio settings.",
    ],
    [" A smart mute keeps it quiet when you are on a call or playing media.", ""],
  ],
  "/typenote/guides/keyboard-sounds/zh-hans/": [
    ["如何以不到 8ms 延迟演奏 128 种音色", "如何演奏 128 种音色"],
    [
      "每次按键都会发音，延迟不到 8 毫秒，在任何 app 里都生效。",
      "输入时，每次按键可以按顺序播放下一个音符。",
    ],
    [
      "不会。声音本地生成、延迟不到 8 毫秒，你感觉不出来。",
      "声音在 Mac 上生成，响应会因设备和音频输出设置而异。",
    ],
    ["智能静音会在你开会或播放媒体时自动安静。", ""],
  ],
  "/typenote/guides/keyboard-sounds/ja/": [
    ["8ms 未満で128音色を奏でる", "128音色を奏でる"],
    [
      "どのアプリでも、8ms 未満のレイテンシで1キー1音鳴ります。",
      "入力するたびに、次の音符を順番に鳴らせます。",
    ],
    [
      "なりません。ローカル生成で8ms 未満。気にならないレベルです。",
      "音は Mac 上で生成されます。応答はデバイスや音声出力の設定によって異なります。",
    ],
    ["スマートミュートで通話やメディア再生中は自動で静かになります。", ""],
  ],
};
export function correctTypeNoteGuide(path: string, html: string): string {
  for (const [original, replacement] of typeNoteGuideCorrections[path] || []) {
    html = html.replaceAll(original, replacement);
  }
  return html;
}
