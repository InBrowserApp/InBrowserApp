import { expect, test } from "vitest"

import { loadEmojiCatalog } from "./catalog"
import { GROUPS, searchEmoji } from "./core/emoji"

test("shelves the Unicode emoji catalog into the nine browsable groups", async () => {
  const catalog = await loadEmojiCatalog("en")
  expect(catalog.length).toBeGreaterThan(1900)
  expect(new Set(catalog.map((entry) => entry.group))).toEqual(new Set(GROUPS))
  expect(catalog.some((entry) => entry.glyph === "🏻")).toBe(false)
  expect(catalog.some((entry) => entry.glyph === "🇦")).toBe(false)
})

test.each([
  ["de", "Herz"],
  ["es", "corazón"],
  ["fr", "cœur"],
  ["hi", "दिल"],
  ["it", "cuore"],
  ["ja", "ハート"],
  ["ko", "하트"],
  ["ms", "hati"],
  ["nl", "hart"],
  ["no", "hjerte"],
  ["pl", "serce"],
  ["pt", "coração"],
  ["ru", "сердце"],
  ["sv", "hjärta"],
  ["th", "หัวใจ"],
  ["vi", "trái tim"],
  ["zh-CN", "红心"],
  ["zh-TW", "愛心"],
  ["ar", "قلب"],
  ["he", "לב"],
  ["id", "hati"],
  ["tr", "kalp"],
])(
  "finds the red heart with a localized keyword on the %s site",
  async (language, query) => {
    const catalog = await loadEmojiCatalog(language)
    expect(searchEmoji(catalog, query, language)).toContainEqual(
      expect.objectContaining({ glyph: "❤️" })
    )
  }
)

test("uses derived CLDR names for composite emoji", async () => {
  const catalog = await loadEmojiCatalog("ar")
  expect(searchEmoji(catalog, "اليابان", "ar")).toContainEqual(
    expect.objectContaining({ glyph: "🇯🇵" })
  )
})
