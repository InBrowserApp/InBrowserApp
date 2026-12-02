import { describe, expect, it } from "vitest"

import {
  addComponent,
  changeWire,
  removeComponent,
  simulate,
  toggleInput,
} from "./circuit"
import type { Circuit, Part, Signal } from "./circuit"
import { examples } from "./examples"

const states = [0, 1, null] as const

describe("simulate", () => {
  it.each([
    ["and", [0, 0, 0, 0, 1, null, 0, null, null]],
    ["nand", [1, 1, 1, 1, 0, null, 1, null, null]],
    ["or", [0, 1, null, 1, 1, 1, null, 1, null]],
    ["nor", [1, 0, null, 0, 0, 0, null, 0, null]],
    ["xor", [0, 1, null, 1, 0, null, null, null, null]],
    ["xnor", [1, 0, null, 0, 1, null, null, null, null]],
  ] as [Part, Signal[]][])(
    "evaluates every %s input pair, including open pins",
    (gate, expected) => {
      const base = addComponent(
        addComponent(addComponent(addComponent([], "input"), "input"), gate),
        "output"
      )
      const withOutput = changeWire(base, { id: 4, index: 0 }, 3)!
      const results = states.flatMap((a) =>
        states.map((b) => {
          let circuit = withOutput
          if (a !== null) circuit = changeWire(circuit, { id: 3, index: 0 }, 1)!
          if (b !== null) circuit = changeWire(circuit, { id: 3, index: 1 }, 2)!
          if (a === 1) circuit = toggleInput(circuit, 1)
          if (b === 1) circuit = toggleInput(circuit, 2)
          return simulate(circuit).get(4)?.signal
        })
      )
      expect(results).toEqual(expected)
    }
  )

  it("inverts a known input, propagates an open input, and clears wires for removals", () => {
    const circuit = addComponent(
      addComponent(addComponent([], "input"), "not"),
      "output"
    )
    const connected = changeWire(
      changeWire(circuit, { id: 2, index: 0 }, 1)!,
      { id: 3, index: 0 },
      2
    )!
    expect(simulate(connected).get(3)).toEqual({ signal: 1, depth: 2 })
    expect(simulate(toggleInput(connected, 1)).get(3)?.signal).toBe(0)
    expect(
      simulate(changeWire(connected, { id: 2, index: 0 }, null)!).get(3)?.signal
    ).toBeNull()
    const removed = removeComponent(connected, 2)
    expect(removed.map(({ id, pins }) => [id, pins])).toEqual([
      [1, []],
      [3, [null]],
    ])
    expect(simulate(connected).get(3)?.signal).toBe(1)
  })

  it.each([
    ["half", 2],
    ["full", 3],
  ] as const)("adds every combination in the %s adder", (type, count) => {
    for (let combination = 0; combination < 2 ** count; combination++) {
      let circuit: Circuit = examples[type]
      let total = 0
      for (let index = 0; index < count; index++) {
        const chosen = (combination >> index) & 1
        const input = circuit[index]!
        if (input.bit !== chosen) circuit = toggleInput(circuit, input.id)
        total += chosen
      }
      const values = simulate(circuit)
      const outputs = circuit.filter(({ part }) => part === "output")
      expect(outputs.map(({ id }) => values.get(id)?.signal)).toEqual([
        total % 2,
        Math.floor(total / 2),
      ])
    }
  })
})

describe("changeWire", () => {
  it("replaces a pin after walking reconvergent inputs, without introducing feedback", () => {
    let circuit = examples.full
    expect(changeWire(circuit, { id: 4, index: 0 }, 8)).toBeNull()
    expect(changeWire(circuit, { id: 4, index: 0 }, 4)).toBeNull()
    circuit = changeWire(circuit, { id: 9, index: 0 }, 8)!
    expect(circuit.find(({ id }) => id === 9)?.pins).toEqual([8])
    expect(examples.full.find(({ id }) => id === 9)?.pins).toEqual([6])
  })
})
