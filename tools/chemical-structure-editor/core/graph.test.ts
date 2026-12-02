import { describe, expect, test } from "vitest"

import {
  changeBondOrder,
  connect,
  constrain,
  emptyGraph,
  eraseAt,
  moveAtom,
  nearestAtom,
  nearestBond,
  placeAtom,
} from "./graph"
import { initHistory, updateHistory } from "./history"

const a = { x: 100, y: 100 }
const b = { x: 134, y: 100 }
const c = { x: 240, y: 100 }
const middle = { x: 117, y: 100 }

describe("the molecular graph", () => {
  test("places, relabels and moves atoms without breaking bonds", () => {
    const first = placeAtom(emptyGraph, a, "N")
    expect(placeAtom(first, a, "N")).toBe(first)
    const pair = connect(first, a, b, 3)
    const relabeled = placeAtom(pair, b, "O")
    expect(relabeled.atoms).toEqual([
      { ...a, element: "N" },
      { ...b, element: "O" },
    ])
    expect(relabeled.bonds).toEqual([{ from: 0, to: 1, order: 3 }])
    expect(moveAtom(relabeled, 1, b)).toBe(relabeled)
    expect(moveAtom(relabeled, 1, a)).toBe(relabeled)
    const moved = moveAtom(relabeled, 1, c)
    expect(moved.atoms[1]).toEqual({ ...c, element: "O" })
    expect(moved.bonds).toBe(relabeled.bonds)
    expect(constrain({ x: -40, y: 800 })).toEqual({ x: 24, y: 396 })
  })

  test("selects short bonds separately from atoms and updates existing bond order in either direction", () => {
    const pair = connect(emptyGraph, a, b, 1)
    expect(pair.atoms.map((atom) => atom.element)).toEqual(["C", "C"])
    expect(connect(pair, a, a, 1)).toBe(pair)
    expect(connect(pair, a, b, 1)).toBe(pair)
    expect(connect(pair, b, a, 2).bonds).toEqual([{ from: 0, to: 1, order: 2 }])
    expect(changeBondOrder(pair, 0, 3).bonds).toEqual([
      { from: 0, to: 1, order: 3 },
    ])
    expect(nearestBond(pair, middle, nearestAtom(pair, middle))).toBe(0)
    expect(eraseAt(pair, middle)).toEqual({ atoms: pair.atoms, bonds: [] })
    expect(eraseAt(pair, a)).toEqual({ atoms: [pair.atoms[1]], bonds: [] })
  })

  test("remaps remaining bonds after deleting an atom and ignores the empty canvas", () => {
    const pair = connect(emptyGraph, a, b, 1)
    const chain = connect(pair, b, c, 2)
    const labeled = placeAtom(chain, c, "Br")
    expect(eraseAt(labeled, c)).toEqual(pair)
    expect(eraseAt(chain, { x: 10, y: 300 })).toBe(chain)
    expect(eraseAt(chain, a)).toEqual({
      atoms: chain.atoms.slice(1),
      bonds: [{ from: 0, to: 1, order: 2 }],
    })
    expect(connect(placeAtom(emptyGraph, c, "Br"), b, c, 1).bonds).toEqual([
      { from: 1, to: 0, order: 1 },
    ])
  })

  test("keeps clear and example replacement undoable while dropping redo after a new edit", () => {
    const start = initHistory(emptyGraph)
    expect(updateHistory(start, { type: "undo" })).toBe(start)
    expect(updateHistory(start, { type: "redo" })).toBe(start)
    expect(updateHistory(start, { type: "save", graph: emptyGraph })).toBe(
      start
    )
    const pair = connect(emptyGraph, a, b, 1)
    const saved = updateHistory(start, { type: "save", graph: pair })
    const cleared = updateHistory(saved, { type: "save", graph: emptyGraph })
    const restored = updateHistory(cleared, { type: "undo" })
    expect(restored.current).toBe(pair)
    expect(updateHistory(restored, { type: "redo" })).toEqual(cleared)
    expect(
      updateHistory(restored, {
        type: "save",
        graph: changeBondOrder(pair, 0, 2),
      }).future
    ).toEqual([])
  })
})
