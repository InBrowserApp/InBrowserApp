import { describe, expect, it } from "vitest"
import { basicRows, cardsFor, cardSheets, inScript } from "./cards"

describe("kana flashcards", () => {
  it("includes exactly the 46 basic kana in standard row order", () => {
    const cards = cardsFor("basic", "hiragana")
    expect(cards).toHaveLength(46)
    expect(cards.map(({ kana }) => kana).join(" ")).toBe(
      Object.values(basicRows).join(" ")
    )
    expect(cards.slice(-3)).toEqual([
      { kana: "わ", romaji: "wa" },
      { kana: "を", romaji: "o" },
      { kana: "ん", romaji: "n" },
    ])
  })

  it("converts a chosen row to katakana and keeps Hepburn-style readings", () => {
    expect(inScript(basicRows.s, "katakana")).toBe("サ シ ス セ ソ")
    expect(cardsFor("t", "katakana")).toEqual([
      { kana: "タ", romaji: "ta" },
      { kana: "チ", romaji: "chi" },
      { kana: "ツ", romaji: "tsu" },
      { kana: "テ", romaji: "te" },
      { kana: "ト", romaji: "to" },
    ])
    expect(cardsFor("w", "katakana")).toEqual([
      { kana: "ワ", romaji: "wa" },
      { kana: "ヲ", romaji: "o" },
      { kana: "ン", romaji: "n" },
    ])
  })

  it("includes voiced, semi-voiced, and common small-kana combinations", () => {
    const voiced = cardsFor("voiced", "katakana")
    expect(voiced).toHaveLength(25)
    expect(voiced).toContainEqual({ kana: "ヂ", romaji: "ji" })
    expect(voiced).toContainEqual({ kana: "パ", romaji: "pa" })
    const combinations = cardsFor("combined", "hiragana")
    expect(combinations).toHaveLength(33)
    expect(combinations).toContainEqual({ kana: "しょ", romaji: "sho" })
    expect(combinations).toContainEqual({ kana: "ちゅ", romaji: "chu" })
    expect(cardsFor("combined", "katakana")).toContainEqual({
      kana: "ギョ",
      romaji: "gyo",
    })
  })

  it("keeps order and prints a partial final sheet without a blank sheet", () => {
    const cards = cardsFor("all", "hiragana")
    expect(cards).toHaveLength(104)
    expect(new Set(cards.map(({ kana }) => kana)).size).toBe(cards.length)
    const sheets = cardSheets(cards)
    expect(sheets.map((sheet) => sheet.length)).toEqual([
      12, 12, 12, 12, 12, 12, 12, 12, 8,
    ])
    expect(sheets.flat()).toEqual(cards)
    expect(cardSheets(cards.slice(0, 12))).toEqual([cards.slice(0, 12)])
    expect(cardSheets([])).toEqual([])
  })
})
