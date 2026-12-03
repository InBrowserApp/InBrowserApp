// @vitest-environment node

import { parseStl } from "@workspace/model-mesh/stl"
import { describe, expect, it } from "vitest"
import { createLithophaneStl } from "./mesh"
import { thicknessAt } from "./thickness"

describe("photo lithophane STL", () => {
  it("maps dark pixels to thicker material and interpolates between endpoints", () => {
    expect(thicknessAt(0, 0.8, 3)).toBe(3)
    expect(thicknessAt(255, 0.8, 3)).toBeCloseTo(0.8)
    expect(thicknessAt(128, 0.8, 3)).toBeCloseTo(1.8957)
  })

  it("exports a closed, outward-facing mesh at the requested dimensions", async () => {
    const grid = {
      columns: 3,
      rows: 2,
      brightness: Uint8Array.of(0, 128, 255, 255, 128, 0),
    }
    const blob = createLithophaneStl(grid, {
      width: 120,
      height: 90,
      minimum: 0.8,
      maximum: 3,
    })
    const data = await blob.arrayBuffer()
    const triangleCount = 22
    expect(new DataView(data).getUint32(80, true)).toBe(triangleCount)
    expect(data.byteLength).toBe(84 + triangleCount * 50)
    expect(blob.type).toBe("model/stl")

    const mesh = parseStl(data).geometry
    mesh.computeBoundingBox()
    expect(mesh.boundingBox?.min.toArray()).toEqual([0, 0, 0])
    expect(mesh.boundingBox?.max.toArray()).toEqual([120, 90, 3])
    const edges = new Map<string, number>()
    const positions = mesh.getAttribute("position")
    let volume = 0
    for (let i = 0; i < positions.count; i += 3) {
      const points = [i, i + 1, i + 2].map((p) => [
        positions.getX(p),
        positions.getY(p),
        positions.getZ(p),
      ])
      const [a, b, c] = points
      volume +=
        (a![0]! * (b![1]! * c![2]! - b![2]! * c![1]!) +
          a![1]! * (b![2]! * c![0]! - b![0]! * c![2]!) +
          a![2]! * (b![0]! * c![1]! - b![1]! * c![0]!)) /
        6
      for (let j = 0; j < 3; j++) {
        const from = points[j]!.join(",")
        const to = points[(j + 1) % 3]!.join(",")
        expect(from).not.toBe(to)
        const edge = `${from}/${to}`
        edges.set(edge, (edges.get(edge) ?? 0) + 1)
      }
    }
    for (const [edge, count] of edges) {
      const [from, to] = edge.split("/")
      expect(count).toBe(1)
      expect(edges.get(`${to}/${from}`)).toBe(1)
    }
    expect(volume).toBeGreaterThan(0)

    const vertices = [...Array(positions.count).keys()].map((i) => [
      positions.getX(i),
      positions.getY(i),
      positions.getZ(i),
    ])
    // Pixel (0, 0) appears at the top-left on the front, without a mirror flip.
    expect(vertices).toContainEqual([0, 90, 3])
    expect(vertices).toContainEqual([120, 0, 3])
    expect(vertices).toContainEqual([120, 90, Math.fround(0.8)])
  })
})
