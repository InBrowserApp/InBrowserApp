import { describe, expect, test } from "vitest"

import {
  applySkinTone,
  findExactEmoji,
  searchEmoji,
  type CatalogEmoji,
} from "./emoji"

const heart: CatalogEmoji = {
  glyph: "❤️",
  name: "cœur rouge",
  group: "smileys",
  keywords: ["aimer", "amour"],
}
const quiet: CatalogEmoji = {
  glyph: "🤫",
  name: "visage qui fait chut",
  group: "smileys",
  keywords: ["silence"],
}
const handshake: CatalogEmoji = {
  glyph: "🤝",
  name: "handshake",
  group: "people",
  keywords: ["hand"],
  variants: ["🫱🏻‍🫲🏽", "🤝🏻", "🤝🏽"],
}

describe("emoji matching", () => {
  test("matches glyphs with equivalent emoji and text presentation selectors", () => {
    expect(findExactEmoji([quiet, heart], "❤︎")).toEqual(heart)
    expect(findExactEmoji([heart], "💙")).toBeUndefined()
  })

  test("finds the precise glyph for a mixed-tone sequence", () => {
    expect(findExactEmoji([heart, handshake], "🫱🏻‍🫲🏽")).toEqual({
      glyph: "🫱🏻‍🫲🏽",
      name: "handshake",
    })
  })

  test("matches localized names and keywords, resolving exact names first", () => {
    const blackHeart: CatalogEmoji = {
      ...heart,
      name: "cœur noir",
      glyph: "🖤",
    }
    expect(searchEmoji([blackHeart, heart], " CŒUR   ROUGE ", "fr")).toEqual([
      heart,
    ])
    expect(searchEmoji([blackHeart, heart], "cœur rouge", "fr")).toEqual([
      heart,
    ])
    expect(searchEmoji([heart, quiet], "silence visage", "fr")).toEqual([quiet])
    expect(searchEmoji([heart, quiet], "manqué", "fr")).toEqual([])
  })

  test("applies one supported tone while preserving default and untoned glyphs", () => {
    expect(applySkinTone(handshake, 3)).toEqual({
      glyph: "🤝🏽",
      name: "handshake",
    })
    expect(applySkinTone(handshake, 2)).toEqual(handshake)
    expect(applySkinTone(handshake, 0)).toEqual(handshake)
    expect(applySkinTone(heart, 3)).toEqual(heart)
  })
})
