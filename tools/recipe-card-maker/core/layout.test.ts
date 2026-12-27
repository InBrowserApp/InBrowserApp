import { expect, test, vi, afterEach } from "vitest"
import { layout, wrap, blank } from "./layout"

afterEach(() => vi.restoreAllMocks())
test("preserves paragraphs, wraps whole words and splits long words on graphemes", () => {
  expect(wrap("a b cd\n\nabcdef", "en", (s) => s.length <= 4)).toEqual([
    "a b",
    "cd",
    "",
    "abcd",
    "ef",
  ])
  expect(wrap("e\u0301e\u0301e\u0301", "en", (s) => s.length <= 3)).toEqual([
    "e\u0301",
    "e\u0301",
    "e\u0301",
  ])
  expect(wrap("字", "zh-CN", (s) => !s)).toBeUndefined()
})
test("recognizes both column limits, continuation boundaries and excessively wide fields", () => {
  const ctx = {
    font: "",
    measureText: (s: string) => ({
      width: s.length * (ctx.font.includes("100px") ? 50 : 8),
    }),
  }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as CanvasRenderingContext2D
  )
  const make = (patch: Partial<typeof blank>, small = false) =>
    layout(
      { ...blank, ...patch },
      small ? "small" : "large",
      "en",
      "Servings",
      "Time"
    )
  expect(make({}).count).toBe(1)
  expect(make({ ingredients: "x\n".repeat(12) }).count).toBe(1)
  expect(make({ ingredients: "x\n".repeat(13) }).count).toBe(2)
  expect(make({ steps: "x\n".repeat(17) }, true).count).toBe(3)
  expect(make({ time: "1".repeat(45) }).error).toBe("long")
  expect(make({ steps: "x".repeat(10001) }).error).toBe("limit")
  expect(make({ ingredients: "a\n".repeat(481) }, true).error).toBe("overflow")
})

test("keeps fractional quantities together at line and card boundaries", () => {
  for (const amount of ["1/2", "1 1/2", "2 ½", "١⁄٢", "1 / 4"]) {
    const lines = wrap(
      "Cook.\n".repeat(11) +
        "Mix gently until smooth and then carefully add " +
        amount +
        " tsp of salt.",
      "en",
      (s) => s.length <= 49
    )
    expect(lines?.[11]).toBe("Mix gently until smooth and then carefully add")
    expect(lines?.[12]).toBe(amount + " tsp of salt.")
  }
})
