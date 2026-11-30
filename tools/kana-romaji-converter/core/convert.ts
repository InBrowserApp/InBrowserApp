import { toHiragana, toKatakana, toRomaji } from "wanakana"

export type Conversion = "romaji" | "hiragana" | "katakana"

const kana =
  /[\p{Script=Hiragana}\p{Script=Katakana}\u3099\u309a\uff66-\uff9fー]+/gu
const romaji = /[a-z](?:[a-z]|(?<=n)['’](?=[aeiouy])|-(?!-))*/gi
const options = {
  customKanaMapping: {
    tcha: "っちゃ",
    tchi: "っち",
    tchu: "っちゅ",
    tche: "っちぇ",
    tcho: "っちょ",
  },
}

export function convertKana(input: string, conversion: Conversion) {
  if (conversion === "romaji") {
    return input.replace(kana, (text) => toRomaji(text.normalize("NFKC")))
  }

  const convert = conversion === "hiragana" ? toHiragana : toKatakana
  return input.replace(romaji, (text) =>
    convert(text.replaceAll("’", "'"), options)
  )
}
