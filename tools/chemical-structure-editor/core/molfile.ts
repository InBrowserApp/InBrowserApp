import { Molecule } from "openchemlib"

import type { Graph } from "./graph"

export function toMolfile(graph: Graph) {
  const molecule = new Molecule(graph.atoms.length, graph.bonds.length)
  graph.atoms.forEach(({ element, x, y }) => {
    const index = molecule.addAtom(Molecule.getAtomicNoFromLabel(element))
    // OpenChemLib uses screen coordinates and reverses Y when writing a Molfile.
    molecule.setAtomX(index, x / 55)
    molecule.setAtomY(index, y / 55)
  })
  const bondTypes = {
    1: Molecule.cBondTypeSingle,
    2: Molecule.cBondTypeDouble,
    3: Molecule.cBondTypeTriple,
  }
  graph.bonds.forEach(({ from, to, order }) => {
    const index = molecule.addBond(from, to)
    molecule.setBondType(index, bondTypes[order])
  })
  return molecule.toMolfileV3()
}
