import { expect, test } from "vitest"
import { advance, formatTime, remaining, start } from "./clock"

test("awards increment only to the player who moved", () => {
  const first = start(3, 2, 0)
  expect(advance(first, "black", 2000)).toBe(first)
  const second = advance(first, "white", 5000)
  expect(second).toMatchObject({
    white: 177000,
    black: 180000,
    active: "black",
  })
  expect(advance(second, "white", 5001)).toBe(second)
  expect(advance(second, "black", 6000)).toMatchObject({
    white: 177000,
    black: 181000,
    active: "white",
  })
})

test("preserves the active turn through a pause", () => {
  const game = advance(start(5, 0, 1000), "pause", 3500)
  expect(remaining(game, 60000)).toBe(297500)
  expect(advance(game, "white", 60000)).toBe(game)
  const resumed = advance(game, "resume", 61000)
  expect(remaining(resumed, 61500)).toBe(297000)
  expect(advance(resumed, "tick", 62000)).toBe(resumed)
})

test("a late tap cannot revive a flag fall between updates", () => {
  const game = start(1, 5, 100)
  for (const time of [60100, 80000]) {
    const expired = advance(game, "white", time)
    expect(expired).toMatchObject({ white: 0, black: 60000, since: null })
    expect(advance(expired, "resume", time + 1).white).toBe(0)
    expect(advance(game, "tick", time)).toEqual(expired)
  }
  expect(formatTime(1)).toBe("0:01")
  expect(formatTime(0)).toBe("0:00")
  expect(formatTime(177000)).toBe("2:57")
})
