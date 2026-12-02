import { expect, test } from "vitest"
import { makePlan, readEntrants } from "./plan"
import type { Entrant, Format } from "./plan"

const names = (count: number) =>
  Array.from({ length: count }, (_, index) => `Team ${index + 1}`)
const timing = { length: 30, gap: 5, areas: 2 }
const settings = {
  start: null,
  matchLength: timing.length,
  changeover: timing.gap,
  areas: timing.areas,
}

test("reads participant names and preserves line order, duplicates, and punctuation", () => {
  expect(readEntrants("  North, East\r\n\rSouth\n\n  North, East\n")).toEqual([
    "North, East",
    "South",
    "North, East",
  ])
})

test("advances the highest seeds with byes and references actual matches", () => {
  const entrant = (seed: number) => ({ name: `Team ${seed}`, seed })
  const plan = makePlan(names(6), "elimination", settings)
  expect(plan.rounds.map((round) => round.pairings)).toEqual([
    [
      { number: null, first: entrant(1), second: null },
      { number: 1, first: entrant(4), second: entrant(5) },
      { number: null, first: entrant(2), second: null },
      { number: 2, first: entrant(3), second: entrant(6) },
    ],
    [
      { number: 3, first: entrant(1), second: { winnerOf: 1 } },
      { number: 4, first: entrant(2), second: { winnerOf: 2 } },
    ],
    [{ number: 5, first: { winnerOf: 3 }, second: { winnerOf: 4 } }],
  ])
  expect(
    plan.rounds.map((round) => round.matches.map((match) => match.startMinute))
  ).toEqual([[0, 0], [35, 35], [70]])
})

test("creates a balanced bracket for every supported entrant count", () => {
  for (let count = 2; count <= 32; count++) {
    const plan = makePlan(names(count), "elimination", settings)
    const size = 2 ** Math.ceil(Math.log2(count))
    expect(plan.rounds).toHaveLength(Math.log2(size))
    expect(plan.rounds.flatMap((round) => round.matches)).toHaveLength(
      count - 1
    )
    const byes = plan.rounds[0]!.pairings.flatMap((pairing) =>
      pairing.number === null ? [(pairing.first as Entrant).seed] : []
    ).sort((left, right) => left - right)
    expect(byes).toEqual(
      Array.from({ length: size - count }, (_, index) => index + 1)
    )
  }
})

test("pairs every two entrants once, with one bye each in odd-sized events", () => {
  for (let count = 2; count <= 32; count++) {
    const plan = makePlan(names(count), "roundRobin", settings)
    const matchPairs = new Set<string>()
    const resting = []
    const odd = count % 2 === 1
    expect(plan.rounds).toHaveLength(odd ? count : count - 1)

    for (const round of plan.rounds) {
      const playing = new Set<number>()
      for (const game of round.matches) {
        const first = (game.first as Entrant).seed
        const second = (game.second as Entrant).seed
        playing.add(first)
        playing.add(second)
        matchPairs.add([first, second].sort().join("-"))
      }
      expect(playing.size).toBe(2 * round.matches.length)
      expect(round.matches).toHaveLength(Math.floor(count / 2))
      if (round.resting) {
        expect(playing.has(round.resting.seed)).toBe(false)
        resting.push(round.resting.seed)
      }
    }
    expect(matchPairs.size).toBe((count * (count - 1)) / 2)
    expect(resting.sort((left, right) => left - right)).toEqual(
      odd ? Array.from({ length: count }, (_, index) => index + 1) : []
    )
  }
})

test.each<Format>(["elimination", "roundRobin"])(
  "uses parallel areas within %s rounds and leaves a changeover before the next round",
  (format) => {
    const plan = makePlan(names(8), format, settings)
    const [first, second] = plan.rounds
    expect(
      first!.matches.map(({ area, startMinute, endMinute }) => [
        area,
        startMinute,
        endMinute,
      ])
    ).toEqual([
      [1, 0, 30],
      [2, 0, 30],
      [1, 35, 65],
      [2, 35, 65],
    ])
    expect(second!.matches[0]!.startMinute).toBe(70)
  }
)
