import { test, expect } from "vitest"
import { counts, speed } from "./rsp"
test("counts word-like segments, punctuation and combined characters separately", () => {
  expect(counts(["Cafe\u0301!  tea", "👩🏽‍💻"], "en")).toEqual({
    words: 2,
    characters: 9,
  })
  expect(counts(["书。"], "zh-CN")).toEqual({ words: 1, characters: 2 })
  expect(speed(180, 45000)).toBe(240)
})
test("each passage has a distinct title, four paragraphs and three answerable questions", async () => {
  const all = import.meta.glob<{
    default: typeof import("../messages/en.json")
  }>("../messages/*.json")
  expect(Object.keys(all).length).toBeGreaterThan(0)
  for (const load of Object.values(all)) {
    const { default: m } = await load()
    expect(new Set(m.passages.map((p) => p.title)).size).toBe(2)
    for (const p of m.passages) {
      expect(p.paragraphs).toHaveLength(4)
      expect(p.questions).toHaveLength(3)
      for (const q of p.questions) {
        expect(new Set(q.options).size).toBe(3)
        expect(q.options[q.correct]?.trim()).toBeTruthy()
      }
    }
  }
})
