import { expect, test } from "vitest"

import { buildLattice } from "./lattice"
import {
  initialView,
  projectLattice,
  turn,
  viewHeight,
  viewWidth,
} from "./scene"

test("keeps the cell center fixed and puts distant points behind nearer points", () => {
  const lattice = buildLattice("body", 1)
  const original = projectLattice(lattice, initialView)
  const rotated = projectLattice(lattice, turn(initialView, 0.6, 0.2))
  const center = lattice.atoms.findIndex(({ site }) => site === "inner")
  const fixedCenter = { x: viewWidth / 2, y: viewHeight / 2, depth: 0 }
  expect(original.atoms.find(({ index }) => index === center)).toMatchObject(
    fixedCenter
  )
  expect(rotated.atoms.find(({ index }) => index === center)).toMatchObject(
    fixedCenter
  )
  expect(rotated.atoms.map(({ depth }) => depth)).toEqual(
    rotated.atoms.map(({ depth }) => depth).sort((a, b) => a - b)
  )
  expect(rotated.lines[0]?.[0]).not.toEqual(original.lines[0]?.[0])
  expect(rotated.neighbors).toHaveLength(8)
})

test("scales the projected distance and limits rotation at the poles", () => {
  const lattice = buildLattice("simple", 2)
  const level = { yaw: 0, pitch: 0, zoom: 100 }
  const small = projectLattice(lattice, level)
  const large = projectLattice(lattice, { ...level, zoom: 125 })
  const width = (points: typeof small.atoms) =>
    Math.max(...points.map(({ x }) => x)) -
    Math.min(...points.map(({ x }) => x))
  expect(width(large.atoms) / width(small.atoms)).toBeCloseTo(1.25, 10)
  expect(turn(level, 2 * Math.PI + 0.2, 2).yaw).toBeCloseTo(0.2, 10)
  expect(turn(level, 0, 2).pitch).toBe(Math.PI / 2)
  expect(turn(level, 0, -2).pitch).toBe(-Math.PI / 2)
})
