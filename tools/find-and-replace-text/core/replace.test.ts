import { expect, test } from "vitest"
import { preview } from "./replace"

test("matches without overlap or rescanning inserted text", () => {
  expect(preview("aaa", "aa", "X", true)).toEqual({ text: "Xa", count: 1 })
  expect(preview("Ä+💙ä+💙", "ä+💙", "Ä+💙!", false)).toEqual({
    text: "Ä+💙!Ä+💙!",
    count: 2,
  })
  const special = "A.*+?^$\x7b\x7d()|[]\\"
  expect(preview(special, special, "$'", false)).toEqual({
    text: "$'",
    count: 1,
  })
})

test("limits compilation and preview sizes independently", () => {
  const long = "A".repeat(5000)
  expect(preview(long, long, "", false)).toBe("long")
  expect(preview(long, long, "", true)).toEqual({ text: "", count: 1 })
  expect(preview("a".repeat(2000001), "a", "", true)).toBe("large")
})

test("bounds repeated near-matches while allowing uncased searches", () => {
  const source = "あ".repeat(500000)
  const query = "あ".repeat(4095)
  expect(preview(source, query + "b", "", false)).toBe("long")
  expect(preview(source, query, "", false)).toEqual({
    count: 122,
    text: "あ".repeat(410),
  })
  expect(preview(source, "ABC", "", false)).toEqual({ count: 0, text: source })
})
