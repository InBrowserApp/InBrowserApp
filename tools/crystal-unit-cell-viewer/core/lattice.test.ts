import { expect, test } from "vitest"

import { buildLattice, structures } from "./lattice"

test("counts boundary contributions in each conventional cell", () => {
  const examples = [
    { shown: 8, particles: 1, coordination: 6, neighbors: 12 },
    { shown: 9, particles: 2, coordination: 8, neighbors: 8 },
    { shown: 14, particles: 4, coordination: 12, neighbors: 36 },
    { shown: 18, particles: 8, coordination: 4, neighbors: 16 },
    { shown: 27, particles: 8, coordination: 6, neighbors: 54 },
  ]
  structures.forEach((name, index) => {
    const lattice = buildLattice(name, 1)
    const { shown, particles, coordination, neighbors } = examples[index]!
    expect(lattice.atoms).toHaveLength(shown)
    expect(
      [...lattice.counts.values()].reduce((total, value) => total + value, 0)
    ).toBe(particles)
    expect(lattice.coordination).toBe(coordination)
    expect(lattice.neighbors).toHaveLength(neighbors)
    expect(lattice.lines).toHaveLength(12)
  })
  expect([...buildLattice("salt", 1).counts]).toEqual([
    ["chloride", 4],
    ["sodium", 4],
  ])
})

test("shares boundary sites in a repeated block and exposes full coordination around the center", () => {
  const repeatedCounts = [27, 35, 63, 95, 125]
  structures.forEach((name, index) => {
    const lattice = buildLattice(name, 2)
    const coordinates = lattice.atoms.map(({ position }) => position.join(","))
    const center = coordinates.indexOf("1,1,1")
    expect(coordinates).toHaveLength(repeatedCounts[index]!)
    expect(new Set(coordinates).size).toBe(coordinates.length)
    expect(lattice.lines).toHaveLength(27)
    expect(
      lattice.neighbors.filter((pair) => pair.includes(center))
    ).toHaveLength(lattice.coordination)
  })
})

test("connects sodium ions only to chloride ions", () => {
  const lattice = buildLattice("salt", 2)
  expect(
    lattice.neighbors.every(
      ([a, b]) => lattice.atoms[a]!.site !== lattice.atoms[b]!.site
    )
  ).toBe(true)
})
