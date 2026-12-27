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
    layout({ ...blank, ...patch }, small, "en", "Servings", "Time")
  expect(make({}).count).toBe(1)
  expect(make({ ingredients: "x\n".repeat(12) }).count).toBe(1)
  expect(make({ ingredients: "x\n".repeat(13) }).count).toBe(2)
  expect(make({ steps: "x\n".repeat(17) }, true).count).toBe(3)
  expect(make({ time: "1".repeat(45) }).error).toBe("long")
  expect(make({ steps: "x".repeat(10001) }).error).toBe("limit")
  expect(make({ ingredients: "a\n".repeat(481) }, true).error).toBe("overflow")
})
