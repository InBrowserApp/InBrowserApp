import { expect, it } from "vitest"
import { removeAccents } from "./accents"

it("treats canonical spellings alike, including stacked Vietnamese accents", () => {
  const sample = "Crème brûlée, São Paulo, Hà Nội, Ắ ự ǘ, İ, año!"
  for (const s of [sample, sample.normalize("NFD")])
    expect(removeAccents(s)).toBe(
      "Creme brulee, Sao Paulo, Ha Noi, A u u, I, ano!"
    )
})
it("leaves other scripts, emoji, compatibility letters and layout untouched", () => {
  const text =
    "\u0301\tΆλφα, Ёж, हाँ, عَرَبِيّ, שָׁלוֹם, が, カ\u3099, 한글\r\n1️⃣ ❤️ 👨🏽‍💻 A\uFE0F K ﬁ ①"
  for (const extra of [false, true])
    expect(removeAccents(text, extra)).toBe(text)
})
it("only expands selected letters on request, after removing accents", () => {
  const letters = "æÆ œŒ ßẞ þÞ øØ łŁ đĐ ðÐ ħĦ ı"
  expect(removeAccents(letters)).toBe(letters)
  expect(removeAccents(letters, true)).toBe(
    "aeAE oeOE ssSS thTH oO lL dD dD hH i"
  )
  expect(removeAccents("Ǽ ǿ Łódź Straße", true)).toBe("AE o Lodz Strasse")
})

it("strips long runs of combining accents but preserves unrelated marks", () => {
  expect(
    removeAccents("A" + "\u0301\u0327".repeat(25000) + "\uFE0F\u20DD")
  ).toBe("A\uFE0F\u20DD")
  expect(removeAccents("K\u0301 ø\u0301", true)).toBe("K o")
})
