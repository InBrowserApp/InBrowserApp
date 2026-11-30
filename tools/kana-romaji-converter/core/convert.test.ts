import { describe, expect, it } from "vitest"
import { convertKana } from "./convert"

describe("convertKana", () => {
  it("transliterates hiragana and katakana in the same text while retaining punctuation and lines", () => {
    expect(
      convertKana(
        "がっこうに いきます。\nコンピューターを つかいます。",
        "romaji"
      )
    ).toBe("gakkouni ikimasu。\nkonpyuutaawo tsukaimasu。")
    expect(convertKana("東京 (しんよう) and 🎌", "romaji")).toBe(
      "東京 (shin'you) and 🎌"
    )
  })

  it("converts half-width kana and decomposed dakuten without touching unrelated width", () => {
    expect(convertKana("ﾗｰﾒﾝ・ﾊﾟﾝ・は\u3099 ＡＢＣ", "romaji")).toBe(
      "raamen・pan・ba ＡＢＣ"
    )
  })

  it("converts romaji with doubled consonants and nasal boundaries to hiragana", () => {
    expect(
      convertKana("nihongo, matcha, kotchi, shin'you, kan’i", "hiragana")
    ).toBe("にほんご, まっちゃ, こっち, しんよう, かんい")
  })

  it("converts romaji to katakana with long vowels while preserving other scripts and emoji", () => {
    expect(convertKana("ra-men, ko-hi-, konpyu-ta- 🍜\n東京", "katakana")).toBe(
      "ラーメン, コーヒー, コンピューター 🍜\n東京"
    )
  })

  it("accepts macrons and leaves a separator hyphen after the syllabic n", () => {
    expect(
      convertKana("Tōkyō, kyo\u0304to, sūpā, kēki, oosaka", "hiragana")
    ).toBe("とうきょう, きょうと, すうぱあ, けえき, おおさか")
    expect(convertKana("rāmen, sūpā, kōhī, shin-Osaka", "katakana")).toBe(
      "ラーメン, スーパー, コーヒー, シン-オサカ"
    )
  })
})
