import { describe, expect, it } from "vitest"

import { appendTimestamps, estimatePollingRate } from "./polling-rate"

function series(count: number, step: number, start = 0) {
  return Array.from({ length: count }, (_, index) => start + index * step)
}

describe("pointer sample collection", () => {
  it("uses the coalesced samples without counting their parent event twice", () => {
    const timestamps: number[] = []
    appendTimestamps(timestamps, {
      timeStamp: 6,
      getCoalescedEvents: () => [
        { timeStamp: 2 },
        { timeStamp: 4 },
        { timeStamp: 6 },
      ],
    })
    appendTimestamps(timestamps, { timeStamp: 8, getCoalescedEvents: () => [] })
    appendTimestamps(timestamps, { timeStamp: 10 })
    expect(timestamps).toEqual([2, 4, 6, 8, 10])
  })
})

describe("mouse polling estimate", () => {
  it("prefers raw updates and uses moves when raw samples are insufficient", () => {
    const raw = series(300, 1)
    const moves = series(40, 8)
    expect(estimatePollingRate(raw, moves)).toEqual({ source: "raw", hz: 1000 })
    expect(estimatePollingRate([0, 1], moves)).toEqual({
      source: "moves",
      hz: 125,
    })
  })

  it("excludes longer pauses between movement segments", () => {
    const points = [...series(40, 8), ...series(40, 8, 900)]
    expect(estimatePollingRate(points, [])).toEqual({ source: "raw", hz: 125 })
  })

  it("counts samples with a tied timestamp from a rounded clock", () => {
    const points = series(1001, 0.5).map(Math.floor)
    expect(estimatePollingRate(points, [])).toEqual({ source: "raw", hz: 2000 })
    expect(estimatePollingRate(series(50, 0), [])).toBeNull()
  })

  it("requires sufficient samples and does not count backward or idle intervals", () => {
    expect(estimatePollingRate([], [0, 100, 200, 300])).toBeNull()
    expect(estimatePollingRate([100, 20, 500, 490], [])).toBeNull()
  })
})
