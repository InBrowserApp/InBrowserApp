import { expect, test } from "vitest"
import { preview } from "./replace"

test("matches without overlap or rescanning inserted text", () => {
  expect(preview("aaa", "aa", "X", true)).toEqual({ text: "Xa", count: 1 })
  expect(preview("Ä+💙ä+💙", "ä+💙", "Ä+💙!", false)).toEqual({
    text: "Ä+💙!Ä+💙!",
    count: 2,
  })
  const special = ".*+?^$\x7b\x7d()|[]\\"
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
