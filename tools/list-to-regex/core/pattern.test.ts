import { it, expect } from "vitest"
import { generate, sample, modes } from "./pattern"

it("groups alternatives before anchoring and escapes literal punctuation", () => {
  const r = generate(sample, "exact", true)
  expect(r).toEqual({ pattern: "^(?:v1\\.2|C\\+\\+|A\\|B)$", count: 3 })
  const regex = new RegExp(r!.pattern, "u")
  for (const value of ["A", "B", "v1x2", "C", "v1.20", "XA|B"])
    expect(regex.test(value)).toBe(false)
})

it("matches literal searches even with control characters and overlapping words", () => {
  const items = [
    "cat",
    "catalog",
    "path/to?x=1",
    "^.*$",
    "[+]{2}",
    "(a|b)",
    "\\b",
    "A\tB",
    "\0x",
    "猫😺",
  ]
  const input = items.join("\n")
  expect(
    new RegExp(generate(input, "contains", true)!.pattern, "u").exec(
      "catalog"
    )![0]
  ).toBe("catalog")
  for (const mode of modes) {
    const regex = new RegExp(generate(input, mode, true)!.pattern, "u")
    for (const item of items) {
      expect(regex.test(item)).toBe(true)
      expect(regex.test("!" + item)).toBe(["contains", "ends"].includes(mode))
      expect(regex.test(item + "!")).toBe(["contains", "starts"].includes(mode))
    }
  }
})
it("trims before deduplication, preserves case and understands mixed line endings", () => {
  expect(generate(" a\r\na\ra\nA\u2028a\u2029", "exact", true)).toEqual({
    pattern: "^(?:a|A)$",
    count: 2,
  })
  expect(generate(" a \n a ", "starts", false)).toEqual({
    pattern: "^ a ",
    count: 1,
  })
  expect(generate(" \n\t", "contains", true)).toEqual({ pattern: "", count: 0 })
  expect(generate("a".repeat(100000), "ends", true)?.pattern.length).toBe(
    100001
  )
  expect(generate("a".repeat(100001), "ends", true)).toBeNull()
})
