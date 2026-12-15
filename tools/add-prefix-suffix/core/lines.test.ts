import { expect, test } from "vitest"
import { wrapLines } from "./lines"

test("preserves line endings, indentation, duplicate and whitespace-only rows", () => {
  const text = "\r\n  a \r\t\n  a \u2028雪🌱\u2029"
  expect(wrapLines(text, "[", "]", true)).toBe(
    "\r\n[  a ]\r\t\n[  a ]\u2028[雪🌱]\u2029"
  )
  expect(wrapLines("\n\n ", "<", ">", false)).toBe("<>\n<>\n< >")
  expect(wrapLines("\n", "<", ">", false)).toBe("<>\n")
})

test("treats replacement syntax literally and supports either side", () => {
  expect(wrapLines("a\nb", "$&", "\\n", true)).toBe("$&a\\n\n$&b\\n")
  expect(wrapLines("a", "- ", "", true)).toBe("- a")
  expect(wrapLines("a", "", ".txt", true)).toBe("a.txt")
  expect(wrapLines("a", "", "", true)).toBe("a")
  expect(wrapLines(" \n\t", "[", "]", true)).toBe(" \n\t")
  expect(wrapLines("", "[", "]", false)).toBe("")
})

test("rejects oversized results before joining and counts only changed rows", () => {
  expect(wrapLines("a".repeat(2000001), "", "", true)).toBeNull()
  const prefix = "b".repeat(1000000)
  expect(wrapLines("a\n\n", prefix, "", false)).toBeNull()
  expect(wrapLines("a\n\n", prefix, "", true)?.length).toBe(1000003)
})
