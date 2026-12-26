import { it, expect } from "vitest"
import { checkout, initial, restore, scoreboard, outcome } from "./score"

it("distinguishes impossible visits from totals that cannot finish on a double", () => {
  expect(
    Array.from({ length: 181 }, (_, i) => i).filter(
      (i) => outcome(301, i) === "invalid"
    )
  ).toEqual([163, 166, 169, 172, 173, 175, 176, 178, 179])
  expect(checkout.size).toBe(162)
  expect(checkout.get(170)).toBe("T20 → T20 → 50")
  expect(checkout.get(50)).toBe("50")
  expect(checkout.get(40)).toBe("D20")
  expect(checkout.get(3)).toBe("S1 → D1")
  expect(outcome(301, 179)).toBe("invalid")
  expect(outcome(162, 162)).toBe("bust")
  expect(outcome(32, 31)).toBe("bust")
  expect(outcome(32, 33)).toBe("bust")
  expect(outcome(32, 32)).toBe("finish")
  expect(outcome(32, 0)).toBe("score")
})
it("alternates turns even after a bust or three misses", () => {
  const leg = { ...initial, turns: [180, null, 180, 0, 141] }
  expect(scoreboard(leg)).toMatchObject({ scores: [0, 501], winner: 0 })
  expect(restore(JSON.stringify(leg))).toEqual(leg)
})
it("rejects a damaged leg or turns after a win", () => {
  for (const raw of [
    null,
    "[",
    "{}",
    ...[[180, 121, 0], [180, 120], [179], [180, 122], ["90"]].map((turns) =>
      JSON.stringify({ ...initial, start: 301, solo: true, turns })
    ),
  ]) {
    expect(restore(raw)).toBe(initial)
  }
})
