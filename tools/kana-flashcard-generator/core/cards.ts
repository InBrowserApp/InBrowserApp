import { toKatakana, toRomaji } from "wanakana"

export const basicRows = {
  vowels: "あ い う え お",
  k: "か き く け こ",
  s: "さ し す せ そ",
  t: "た ち つ て と",
  n: "な に ぬ ね の",
  h: "は ひ ふ へ ほ",
  m: "ま み む め も",
  y: "や ゆ よ",
  r: "ら り る れ ろ",
  w: "わ を ん",
} as const

const basic = Object.values(basicRows).join(" ")
const voiced =
  "が ぎ ぐ げ ご ざ じ ず ぜ ぞ だ ぢ づ で ど ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ"
const combined = [
  "きゃ きゅ きょ",
  "しゃ しゅ しょ",
  "ちゃ ちゅ ちょ",
  "にゃ にゅ にょ",
  "ひゃ ひゅ ひょ",
  "みゃ みゅ みょ",
  "りゃ りゅ りょ",
  "ぎゃ ぎゅ ぎょ",
  "じゃ じゅ じょ",
  "びゃ びゅ びょ",
  "ぴゃ ぴゅ ぴょ",
].join(" ")
const sets = {
  basic,
  voiced,
  combined,
  all: `${basic} ${voiced} ${combined}`,
  ...basicRows,
}

export type KanaSet = keyof typeof sets
export type KanaScript = "hiragana" | "katakana"
export type Paper = "a4" | "letter"
export type Flashcard = { kana: string; romaji: string }

const cardsPerSheet = 12

export function inScript(kana: string, script: KanaScript) {
  return script === "katakana" ? toKatakana(kana) : kana
}

export function cardsFor(selection: KanaSet, script: KanaScript): Flashcard[] {
  return sets[selection].split(" ").map((kana) => ({
    kana: inScript(kana, script),
    // Use the modern pronunciation of を and ヲ on the cards.
    romaji: kana === "を" ? "o" : toRomaji(kana),
  }))
}

export function cardSheets(cards: Flashcard[]) {
  const sheets: Flashcard[][] = []
  for (let start = 0; start < cards.length; start += cardsPerSheet) {
    sheets.push(cards.slice(start, start + cardsPerSheet))
  }
  return sheets
}
