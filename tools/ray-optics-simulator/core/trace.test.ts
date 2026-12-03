import { describe, expect, test } from "vitest"

import {
  addPart,
  examples,
  height,
  isLens,
  movePart,
  width,
  type Kind,
  type Part,
} from "./scene"
import { at, direction, traceScene } from "./trace"

function component(kind: Kind, overrides: Partial<Part> = {}): Part {
  return { ...addPart([], kind), ...overrides }
}

function closePoint(point: { x: number; y: number }, x: number, y: number) {
  expect(point.x).toBeCloseTo(x)
  expect(point.y).toBeCloseTo(y)
}

describe("ray sources and the board", () => {
  test("supports cardinal and oblique directions", () => {
    const origin = { x: 120, y: 120 }
    for (const [angle, x, y] of [
      [0, width, 120],
      [90, 120, 0],
      [-90, 120, height],
      [180, 0, 120],
      [45, 240, 0],
    ] as const) {
      const { paths } = traceScene([component("ray", { ...origin, angle })])
      expect(paths).toHaveLength(1)
      expect(paths[0]!.from).toMatchObject(origin)
      closePoint(paths[0]!.to, x, y)
    }
    expect(traceScene([component("ray", { x: 0, angle: 180 })]).paths).toEqual(
      []
    )
  })

  test("a point source creates a directional fan from one position", () => {
    const point = component("point")
    const { paths } = traceScene([point])
    expect(paths).toHaveLength(9)
    expect(paths.every(({ from }) => from === point)).toBe(true)
    closePoint(paths[4]!.to, width, point.y)
    expect(paths[0]!.to.y).toBeCloseTo(height)
    expect(paths.at(-1)?.to.y).toBeCloseTo(0)
  })
})

describe("reflection, lenses, and screens", () => {
  test("reflects a ray at an equal angle from the surface normal", () => {
    const source = examples.reflect[0]!
    const mirror = examples.reflect[1]!
    const { paths, guides, reflections } = traceScene(examples.reflect)
    expect(paths).toHaveLength(2)
    expect(guides).toHaveLength(1)
    expect(guides[0]!.kind).toBe("normal")
    expect(reflections[0]!.angle).toBeCloseTo(55)
    const reflected = paths[1]!
    closePoint(paths[0]!.from, source.x, source.y)
    closePoint(reflected.from, paths[0]!.to.x, paths[0]!.to.y)
    closePoint(reflected.to, reflected.from.x, height)
    const normalEndpoint = at(reflected.from, direction(mirror.angle), 64)
    closePoint(guides[0]!.to, normalEndpoint.x, normalEndpoint.y)
  })

  test("traces all reflected beam rays without repeating angle labels for the beam", () => {
    const { paths, guides, reflections } = traceScene([
      component("beam"),
      component("mirror", { angle: 0 }),
    ])
    expect(paths).toHaveLength(10)
    expect(guides).toHaveLength(5)
    expect(reflections).toEqual([])
  })

  test("hits the nearest in-range surface and stops on a screen", () => {
    const { paths } = traceScene([
      component("ray"),
      component("mirror", { x: 500 }),
      component("screen", { x: 350 }),
      component("mirror", { x: 100, angle: 0 }),
      component("mirror", { x: 220, angle: 90 }),
      component("mirror", { x: 250, y: 60, size: 80, angle: 0 }),
    ])
    expect(paths).toHaveLength(1)
    closePoint(paths[0]!.to, 350, 210)
  })

  test("converges parallel rays at the far focal plane and then hits a screen", () => {
    const beam = examples.focus[0]!
    const lens = examples.focus[1]!
    const screen = examples.focus[2]!
    const { paths, guides } = traceScene(examples.focus)
    expect(paths).toHaveLength(10)
    expect(guides).toEqual([])
    const focusX = lens.x + lens.focalLength
    for (let index = 0; index < paths.length; index += 2) {
      const { from, to } = paths[index + 1]!
      expect(paths[index]!.from.x).toBe(beam.x)
      closePoint(paths[index]!.to, lens.x, paths[index]!.from.y)
      closePoint(from, lens.x, paths[index]!.to.y)
      expect(to.x).toBeCloseTo(screen.x)
      const atFocus =
        from.y + ((to.y - from.y) * (focusX - from.x)) / (to.x - from.x)
      expect(atFocus).toBeCloseTo(lens.y)
    }
  })

  test("diverges a parallel beam whose backward extensions share a virtual focus", () => {
    const lens = examples.spread[1]!
    const { paths, guides } = traceScene(examples.spread)
    expect(paths).toHaveLength(10)
    expect(guides).toHaveLength(5)
    for (const guide of guides) {
      expect(guide.kind).toBe("extension")
      closePoint(guide.to, lens.x - lens.focalLength, lens.y)
    }
  })

  test("works in reverse through a rotated lens", () => {
    const { paths } = traceScene([
      component("beam", { x: 415, y: 70, angle: -90, size: 44 }),
      component("converging", { x: 415, y: 160, angle: 90, focalLength: 90 }),
    ])
    for (const { from, to } of paths.filter((_, index) => index % 2)) {
      const atFocus =
        from.x + ((to.x - from.x) * (250 - from.y)) / (to.y - from.y)
      expect(atFocus).toBeCloseTo(415)
    }
  })

  test("recollimates a beam after the second lens at the sum of focal lengths", () => {
    const { paths } = traceScene(examples.relay)
    expect(paths).toHaveLength(15)
    for (const { from, to } of paths.filter((_, index) => index % 3 === 2)) {
      expect(from.y).toBeCloseTo(to.y)
    }
  })

  test("preserves a finite tracing budget between facing mirrors", () => {
    const { paths, guides } = traceScene([
      component("ray", { x: 400 }),
      component("mirror", { x: 220, angle: 0 }),
      component("mirror", { x: 580, angle: 0 }),
    ])
    expect(paths).toHaveLength(32)
    expect(guides).toHaveLength(32)
    expect(paths.slice(0, 4).map(({ to }) => to.x)).toEqual([
      580, 220, 580, 220,
    ])
  })
})

describe("component placement", () => {
  test("assigns a unique id and an open spot without moving existing components", () => {
    const source = addPart([], "ray")
    const next = addPart([source], "beam")
    expect(source).toMatchObject({ x: 140, y: 210, id: 1 })
    expect(next).toMatchObject({ x: 170, y: 210, id: 2 })
    expect(isLens("ray")).toBe(false)
    expect(isLens("converging")).toBe(true)
    expect(isLens("diverging")).toBe(true)
  })

  test("still allows placement when all default positions are occupied", () => {
    const parts: Part[] = []
    for (let x = 20; x <= 260; x += 30) {
      for (let y = 90; y <= 330; y += 30) {
        parts.push(component("ray", { x, y, id: parts.length + 1 }))
      }
    }
    expect(addPart(parts, "ray")).toMatchObject({ x: 140, y: 210, id: 82 })
  })

  test("moves by rounded diagram units and keeps the center within the board", () => {
    const source = component("ray")
    expect(movePart(source, source)).toBe(source)
    expect(movePart(source, { x: 120.7, y: 230.4 })).toMatchObject({
      x: 121,
      y: 230,
    })
    expect(movePart(source, { x: -20, y: height + 20 })).toMatchObject({
      x: 20,
      y: height - 20,
    })
    expect(movePart(source, { x: width + 20, y: -20 })).toMatchObject({
      x: width - 20,
      y: 20,
    })
  })
})
