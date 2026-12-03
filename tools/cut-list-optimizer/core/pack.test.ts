import { describe, expect, it } from "vitest"
import { planCuts } from "./pack"
import type { Part, Stock } from "./pack"

const stock: Stock = { length: 100, width: 60, grain: "lengthwise", kerf: 3 }

function part(
  length: number,
  width: number,
  changes: Partial<Part> = {}
): Part {
  return {
    id: "P01",
    name: "Shelf",
    length,
    width,
    quantity: 1,
    grain: "either",
    ...changes,
  }
}

describe("planCuts", () => {
  it("fits parts next to each other only when there is room for the kerf", () => {
    const parts = [part(50, 60, { quantity: 2 })]
    expect(planCuts(stock, parts).sheets).toHaveLength(2)
    expect(planCuts({ ...stock, kerf: 0 }, parts).sheets).toHaveLength(1)

    const plan = planCuts(stock, [part(48, 60, { quantity: 2 })])
    expect(plan.sheets).toHaveLength(1)
    expect(plan.sheets[0]!.parts.map(({ x }) => x)).toEqual([0, 51])
    expect(plan.sheets[0]!.offcuts).toEqual([])
    expect(plan.materialYield).toBeCloseTo(0.96)
  })

  it("does not reserve a kerf beyond a finished edge that matches the stock", () => {
    const plan = planCuts(stock, [part(100, 60)])
    expect(plan.sheets).toHaveLength(1)
    expect(plan.sheets[0]!.offcuts).toEqual([])
    expect(plan.materialYield).toBe(1)
  })

  it("rotates free parts and follows the requested grain axis for restricted parts", () => {
    const parts = [
      part(60, 100),
      part(60, 100, { id: "P02", grain: "lengthwise", quantity: 2 }),
      part(60, 100, { id: "P03", grain: "widthwise" }),
    ]
    const plan = planCuts(stock, parts)
    expect(
      plan.sheets.map(({ parts }) =>
        parts.map(({ length, width }) => [length, width])
      )
    ).toEqual([[[100, 60]], [[100, 60]]])
    expect(plan.unplaced.map(({ id, quantity }) => [id, quantity])).toEqual([
      ["P02", 2],
    ])
    expect([plan.placed, plan.requested]).toEqual([2, 4])

    const rotatedStock = planCuts(
      { ...stock, grain: "widthwise" },
      parts.slice(1)
    )
    expect(rotatedStock.placed).toBe(2)
    expect(rotatedStock.unplaced.map(({ id }) => id)).toEqual(["P03"])
  })

  it("keeps parts and reusable offcuts disjoint and within each sheet", () => {
    const plan = planCuts(stock, [
      part(38, 24, { quantity: 4 }),
      part(36, 22, { id: "P02", quantity: 4 }),
      part(23, 24, { id: "P03", quantity: 3 }),
      part(10, 10, { id: "P04", quantity: 5 }),
      part(101, 21, { id: "P05" }),
    ])
    expect(plan.placed).toBe(16)
    expect(plan.unplaced).toHaveLength(1)
    for (const sheet of plan.sheets) {
      const all = [...sheet.parts, ...sheet.offcuts]
      for (const [index, a] of all.entries()) {
        expect(a.x).toBeGreaterThanOrEqual(0)
        expect(a.y).toBeGreaterThanOrEqual(0)
        expect(a.x + a.length).toBeLessThanOrEqual(stock.length)
        expect(a.y + a.width).toBeLessThanOrEqual(stock.width)
        for (const b of all.slice(index + 1)) {
          expect(
            a.x + a.length <= b.x ||
              b.x + b.length <= a.x ||
              a.y + a.width <= b.y ||
              b.y + b.width <= a.y
          ).toBe(true)
        }
      }
    }
  })

  it("tries a consistent orientation before buying an extra sheet for repeated parts", () => {
    const fullSheet = { ...stock, length: 2440, width: 1220 }
    const plan = planCuts(fullSheet, [part(650, 600, { quantity: 6 })])
    expect(plan.placed).toBe(6)
    expect(plan.sheets).toHaveLength(1)
  })

  it("reports an empty layout when the parts are all oversized", () => {
    expect(planCuts(stock, [part(150, 90)])).toMatchObject({
      sheets: [],
      placed: 0,
      requested: 1,
      materialYield: 0,
    })
  })
})
