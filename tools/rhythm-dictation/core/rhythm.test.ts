import { afterEach, expect, it, vi } from "vitest"
import { compareRhythms, hasHit, newRhythm, toggleHit } from "./rhythm"

afterEach(() => vi.restoreAllMocks())

it("generates playable, varied rhythms with an offbeat and no immediate repeat", () => {
  let previous = 0
  const random = vi.spyOn(Math, "random")
  const seen = new Set<number>()
  for (let index = 0; index < 300; index++) {
    random.mockReturnValue((index % 255) / 255)
    const target = newRhythm(previous)
    expect(target).not.toBe(previous)
    const hits = Array.from({ length: 8 }, (_, position) => position).filter(
      (position) => hasHit(target, position)
    )
    expect(hits.length).toBeGreaterThanOrEqual(3)
    expect(hits.length).toBeLessThanOrEqual(6)
    expect(hits.some((position) => position % 2 === 1)).toBe(true)
    seen.add(target)
    previous = target
  }
  expect(seen.size).toBeGreaterThan(100)
})

it("sets and clears individual positions and grades both positions of a beat", () => {
  const attempt = toggleHit(toggleHit(toggleHit(0, 0), 2), 7)
  const answer = toggleHit(toggleHit(attempt, 2), 4)
  expect(hasHit(attempt, 0)).toBe(true)
  expect(hasHit(answer, 2)).toBe(false)
  expect(compareRhythms(attempt, answer)).toEqual([true, false, false, true])
  expect(compareRhythms(answer, answer)).toEqual([true, true, true, true])
})
