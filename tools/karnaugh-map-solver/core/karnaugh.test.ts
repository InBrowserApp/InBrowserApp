import { describe, expect, it } from "vitest"

import {
  blankTable,
  cellBits,
  exampleTable,
  mapAxes,
  minimize,
} from "./karnaugh"
import type { Cell, Form } from "./karnaugh"

function outputs(ones: number[], dontCares: number[] = [], count = 4): Cell[] {
  return Array.from({ length: count }, (_, index) =>
    ones.includes(index) ? "1" : dontCares.includes(index) ? "X" : "0"
  )
}

function costOfSmallTable(cells: Cell[], form: Form) {
  const wanted = form === "sop" ? "1" : "0"
  const legal = cells
    .map((value, index) => ({ value, index }))
    .filter(({ value }) => value === wanted || value === "X")

  // For two variables the only legal cubes are the whole map, a Gray-code
  // edge, or a singleton. Enumerate subsets of these possible groups.
  const groups = [
    [0, 1, 2, 3],
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [0],
    [1],
    [2],
    [3],
  ].filter((group) =>
    group.every((index) => legal.some((row) => row.index === index))
  )
  const required = legal.filter(({ value }) => value === wanted)
  let best = Infinity
  for (let subset = 0; subset < 1 << groups.length; subset++) {
    const selected = groups.filter((_, index) => subset & (1 << index))
    if (
      !required.every(({ index }) =>
        selected.some((group) => group.includes(index))
      )
    )
      continue
    const cost = selected.reduce(
      (sum, group) => sum + 10 + 2 - Math.log2(group.length),
      0
    )
    best = Math.min(best, cost)
  }
  return best
}

describe("Karnaugh maps", () => {
  it("assigns row and column bits in Gray-code order", () => {
    expect(mapAxes(2)).toEqual({
      rowBits: 1,
      columnBits: 1,
      rows: [0, 1],
      columns: [0, 1],
    })
    expect(mapAxes(3)).toEqual({
      rowBits: 1,
      columnBits: 2,
      rows: [0, 1],
      columns: [0, 1, 3, 2],
    })
    expect(mapAxes(4)).toEqual({
      rowBits: 2,
      columnBits: 2,
      rows: [0, 1, 3, 2],
      columns: [0, 1, 3, 2],
    })
    expect(cellBits(2, 4)).toBe("0010")
  })

  it("demonstrates wraparound groups and complementary algebraic forms", () => {
    const cells = exampleTable(4)
    const sop = minimize(4, cells, "sop")
    expect(sop.expression).toBe("B'D' + BD")
    expect(sop.groups.map(({ indexes }) => indexes)).toEqual([
      [0, 2, 8, 10],
      [5, 7, 13, 15],
    ])
    expect(minimize(4, cells, "pos").expression).toBe("(B + D')(B' + D)")
    expect(minimize(3, exampleTable(3), "pos").expression).toBe("C")
    expect(minimize(2, exampleTable(2), "sop").expression).toBe("A'B + AB'")
  })

  it("chooses an exact cover when a largest-first grouping adds a term", () => {
    const cells = outputs([0, 2, 4, 5], [], 16)
    expect(minimize(4, cells, "sop").expression).toBe("A'B'D' + A'BC'")
  })

  it("uses don't-cares when the defined rows permit a shorter term or constant", () => {
    expect(minimize(2, outputs([0], [1]), "sop").expression).toBe("A'")
    expect(minimize(2, outputs([0, 1, 2], [3]), "sop").expression).toBe("1")
    expect(minimize(2, outputs([], [0, 1]), "pos").expression).toBe("0")
    expect(minimize(2, blankTable(2), "sop")).toEqual({
      expression: "0",
      groups: [],
    })
    expect(minimize(2, outputs([0, 1, 2], [3]), "pos")).toEqual({
      expression: "1",
      groups: [],
    })
  })

  it("finds the fewest terms and literals for every two-variable truth table", () => {
    const values = ["0", "1", "X"] as const
    for (let encoded = 0; encoded < 81; encoded++) {
      const cells = Array.from(
        { length: 4 },
        (_, index) => values[Math.floor(encoded / 3 ** index) % 3]!
      )
      for (const form of ["sop", "pos"] as const) {
        const result = minimize(2, cells, form)
        const cost = result.groups.reduce(
          (sum, group) => sum + 10 + group.literals,
          0
        )
        expect(cost).toBe(costOfSmallTable(cells, form))
        cells.forEach((value, index) => {
          if (value === "X") return
          const grouped = result.groups.some(({ indexes }) =>
            indexes.includes(index)
          )
          expect((form === "sop" ? grouped : !grouped) ? "1" : "0").toBe(value)
        })
      }
    }
  })

  it("prioritizes literals when several four-variable covers have the same term count", () => {
    const cells = outputs([0, 9, 10, 12], [1, 11, 13, 15], 16)
    const result = minimize(4, cells, "sop")
    const groupCount = result.groups.length
    const literals = result.groups.reduce(
      (sum, group) => sum + group.literals,
      0
    )
    expect(groupCount).toBe(4)
    expect(literals).toBe(11)
  })
})
