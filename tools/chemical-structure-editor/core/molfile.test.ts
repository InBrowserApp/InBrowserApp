import { Molecule } from "openchemlib"
import { expect, test } from "vitest"

import { examples } from "./examples"
import { changeBondOrder, type Graph } from "./graph"
import { toMolfile } from "./molfile"

test("writes the selected elements, bond orders and 2D coordinates to a readable Molfile", () => {
  const graph: Graph = changeBondOrder(
    changeBondOrder(examples.ethanol, 0, 2),
    1,
    3
  )
  const molfile = toMolfile(graph)
  expect(molfile).toContain("V3000")
  expect(molfile).toMatch(/M  V30 1 2 1 2/)
  expect(molfile).toMatch(/M  V30 2 3 2 3/)
  const molecule = Molecule.fromMolfile(molfile)
  expect(molecule.getAllAtoms()).toBe(4)
  expect(Array.from({ length: 4 }, (_, i) => molecule.getAtomLabel(i))).toEqual(
    ["C", "C", "O", "H"]
  )
  expect(molecule.getAllBonds()).toBe(3)
  expect(molecule.getAtomY(0)).toBeGreaterThan(molecule.getAtomY(1))
})
