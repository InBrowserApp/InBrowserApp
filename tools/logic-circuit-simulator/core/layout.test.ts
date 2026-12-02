import { describe, expect, it } from "vitest"
import { simulate } from "./circuit"
import type { Circuit } from "./circuit"
import { examples } from "./examples"
import { layoutCircuit } from "./layout"

describe("layoutCircuit", () => {
  it("leaves the blank example empty", () => {
    const layout = layoutCircuit(examples.blank, simulate(examples.blank))

    expect(layout.positions.size).toBe(0)
    expect(layout.wires).toEqual([])
  })

  it("connects adjacent columns to the correct pins", () => {
    const layout = layoutCircuit(examples.half, simulate(examples.half))
    const input = layout.positions.get(1)!
    const xor = layout.positions.get(3)!
    const sum = layout.positions.get(5)!

    expect(input.x).toBeLessThan(xor.x)
    expect(xor.x).toBeLessThan(sum.x)
    expect(layout.wires).toHaveLength(6)
    expect(layout.wires[0]).toMatchObject({ key: "3-0", signal: 0 })
    expect(layout.wires[0]?.path).toMatch(/^M \d+ \d+ C /)
    expect(layout.wires[0]?.path.endsWith(`${xor.x} ${xor.y + 25}`)).toBe(true)
    expect(layout.wires[1]?.path.endsWith(`${xor.x} ${xor.y + 67}`)).toBe(true)
  })

  it("fits a half adder into a narrow board while keeping all pins visible", () => {
    const layout = layoutCircuit(examples.half, simulate(examples.half), true)

    expect(layout.width).toBeLessThanOrEqual(348)
    expect(layout.positions.get(1)?.x).toBeGreaterThan(12)
    expect(layout.positions.get(5)!.x + layout.partWidth).toBeLessThan(
      layout.width
    )
    expect(layout.wires).toHaveLength(6)
  })

  it("takes independent long wires through distinct tracks in each gap", () => {
    const circuit: Circuit = [
      { id: 1, part: "input", label: "A", pins: [], bit: 0 },
      { id: 2, part: "input", label: "B", pins: [], bit: 1 },
      { id: 3, part: "not", label: "NOT 1", pins: [1], bit: 0 },
      { id: 4, part: "not", label: "NOT 2", pins: [3], bit: 0 },
      { id: 5, part: "output", label: "Q1", pins: [1], bit: 0 },
      { id: 6, part: "output", label: "Q2", pins: [2], bit: 0 },
      { id: 7, part: "output", label: "Q3", pins: [1], bit: 0 },
      { id: 8, part: "output", label: "Q4", pins: [null], bit: 0 },
    ]
    const layout = layoutCircuit(circuit, simulate(circuit))
    const bypasses = layout.wires.filter(({ path }) => path.includes(" H "))
    // Each bypass path crosses the board from its first vertical leg to its second.
    const tracks = bypasses.map(({ path }) =>
      Array.from(path.matchAll(/H ([\d.]+) V/g), ([, x]) => Number(x))
    )

    expect(bypasses.map(({ key, signal }) => [key, signal])).toEqual([
      ["5-0", 0],
      ["6-0", 1],
      ["7-0", 0],
    ])
    expect(tracks[0]).not.toContain(tracks[1]?.[0])
    expect(tracks[0]).not.toContain(tracks[1]?.[1])
    expect(tracks[0]).toEqual(tracks[2])
    expect(bypasses[0]?.path.match(/V [\d.]+ H/)?.[0]).toBe(
      bypasses[2]?.path.match(/V [\d.]+ H/)?.[0]
    )
    const departure = tracks[0]![0]!
    const arrival = tracks[0]![1]!
    expect(departure).toBeGreaterThan(
      layout.positions.get(1)!.x + layout.partWidth
    )
    expect(departure).toBeLessThan(layout.positions.get(3)!.x)
    expect(arrival).toBeGreaterThan(
      layout.positions.get(4)!.x + layout.partWidth
    )
    expect(arrival).toBeLessThan(layout.positions.get(5)!.x)
  })
})
