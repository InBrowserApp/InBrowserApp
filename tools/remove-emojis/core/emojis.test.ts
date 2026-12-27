import { expect, it } from "vitest"
import { removeEmojis } from "./emojis"

it("removes complete joined, tagged, keycap and modified sequences", () => {
  const scotland = "🏴\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}"
  expect(removeEmojis("A👩🏽‍💻👨‍👩‍👧‍👦🏳️‍🌈☝🏻🇯🇵" + scotland + "1️⃣#⃣*️⃣B")).toBe("AB")
  expect(removeEmojis("a❤️‍🔥🏃‍♀️‍➡️b")).toBe("ab")
})
it("respects text presentation, punctuation and multilingual content", () => {
  const keep = "© ♥ ™ ☕︎ ↔ #42 * 0123456789 :-)\nहिन्दी می‌روم が العربية"
  expect(removeEmojis(keep + "©️♥️™️☕↔️")).toBe(keep)
})
it("adds one optional gap only between words, preserving surrounding whitespace", () => {
  expect(removeEmojis("☕Cafe\u0301👋🏾🇯🇵2026!☕A\t☕ \nB ☕ C☕", true)).toBe(
    "Cafe\u0301 2026!A\t \nB  C"
  )
  expect(removeEmojis("𐐀❤️𐐀 👨‍💻! 1️⃣", true)).toBe("𐐀 𐐀 ! ")
})

it("keeps explicitly text-style symbols and adds no space after them", () => {
  expect(removeEmojis("♥\uFE0E😀X", true)).toBe("♥\uFE0EX")
  expect(removeEmojis("A👩\u200D⚕\uFE0EB", true)).toBe("A⚕\uFE0EB")
})
