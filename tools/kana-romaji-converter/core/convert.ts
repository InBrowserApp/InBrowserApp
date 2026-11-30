import { toHiragana, toKatakana, toRomaji } from "wanakana"

type Conversion = "romaji" | "hiragana" | "katakana"

const kana =
  /[\p{Script=Hiragana}\p{Script=Katakana}\u3099\u309a\uff66-\uff9fー]+/gu
const romaji =
  /[a-zāīūēō](?:[a-zāīūēō]|(?<=[aeiou])(?:\u0304|-(?!-))|(?<=n)['’](?=[aeiouyāīūēō]))*/gi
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
  return input.replace(romaji, (text) => {
    const spelling = text
      .toLowerCase()
      .normalize("NFD")
      .replaceAll("’", "'")
      .replace(/([aeiou])\u0304/g, (_, vowel: string) => {
        const ending =
          conversion === "katakana" ? "-" : vowel === "o" ? "u" : vowel
        return vowel + ending
      })
    return convert(spelling, options)
  })
}
