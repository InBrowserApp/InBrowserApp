import { expect, it } from "vitest"
import {
  convertDimension,
  lowestModes,
  pressureSlice,
  readDimensions,
  type Coordinates,
} from "./modes"

it("ranks modes independently and retains degenerate modes", () => {
  const room = lowestModes([6, 4, 2.7])
  expect(room).toHaveLength(24)
  expect(room[0]).toEqual({
    indices: [1, 0, 0],
    frequency: 343 / 12,
    type: "axial",
  })
  expect(
    room.find(({ indices }) => indices.join(",") === "0,1,0")?.frequency
  ).toBeCloseTo(42.875)
  expect(
    room.find(({ indices }) => indices.join(",") === "0,0,1")?.frequency
  ).toBeCloseTo(63.5185, 4)
  expect(room.find(({ indices }) => indices.join(",") === "1,1,0")?.type).toBe(
    "tangential"
  )
  expect(room.find(({ indices }) => indices.join(",") === "1,1,1")?.type).toBe(
    "oblique"
  )
  const cube = lowestModes([5, 5, 5]).slice(0, 3)
  expect(cube.map(({ frequency }) => frequency)).toEqual([
    34.300000000000004, 34.300000000000004, 34.300000000000004,
  ])
  expect(new Set(cube.map(({ indices }) => indices.join(","))).size).toBe(3)
})

it.each<Coordinates>([
  [4, 4, 4],
  [6, 4, 2.7],
  [3.6, 7.2, 2.4],
  [21, 0.7, 3],
  [2, 6, 40],
])(
  "agrees with exhaustive mode ranking for %j × %j × %j",
  (length, width, height) => {
    const exhaustive: { indices: number[]; frequency: number }[] = []
    for (let x = 0; x <= 24; x++)
      for (let y = 0; y <= 24; y++)
        for (let z = 0; z <= 24; z++) {
          if (x + y + z === 0) continue
          exhaustive.push({
            indices: [x, y, z],
            frequency:
              (343 / 2) * Math.hypot(x / length, y / width, z / height),
          })
        }
    const first = exhaustive
      .sort((a, b) => a.frequency - b.frequency)
      .slice(0, 24)
    expect(
      lowestModes([length, width, height]).map(({ indices, frequency }) => ({
        indices,
        frequency,
      }))
    ).toEqual(first)
  }
)

it("parses positive localized room sizes and preserves the physical scale across units", () => {
  expect(readDimensions(["6", "4", "2.7"], "m", "en")).toEqual([6, 4, 2.7])
  expect(readDimensions(["10", "10", "10"], "ft", "en")).toEqual([
    3.048, 3.048, 3.048,
  ])
  expect(readDimensions(["6", "4", "2,7"], "m", "de")).toEqual([6, 4, 2.7])
  expect(readDimensions(["٦", "٤", "٢٫٧"], "m", "ar")).toEqual([6, 4, 2.7])
  expect(readDimensions(["6", "", "2.7"], "m", "en")).toBeUndefined()
  expect(readDimensions(["6", "4", ""], "m", "en")).toBeUndefined()
  expect(readDimensions(["", "4", "2.7"], "m", "en")).toBeUndefined()
  expect(readDimensions(["6", "-4", "Infinity"], "m", "en")).toBeUndefined()
  expect(convertDimension(10, "ft")).toBeCloseTo(32.8084, 4)
  expect(convertDimension(10, "m")).toBe(3.048)
})

it("shows pressure magnitude, nodes through the room center, and changing slice pressure", () => {
  const { amplitudes: horizontal, nodal } = pressureSlice(
    [1, 0, 0],
    "top",
    0.5,
    3
  )
  expect(nodal).toBe(false)
  expect(
    horizontal.filter((_, index) => index % 3 === 0 || index % 3 === 2)
  ).toEqual(Array(6).fill(1))
  expect(
    horizontal.filter((_, index) => index % 3 === 1).every((p) => p < 1e-12)
  ).toBe(true)
  const center = pressureSlice([0, 0, 1], "top", 0.5, 3)
  expect(center.nodal).toBe(true)
  expect(center.amplitudes.every((p) => p < 1e-12)).toBe(true)
  expect(pressureSlice([0, 0, 1], "top", 1, 3).amplitudes).toEqual(
    Array(9).fill(1)
  )
  expect(pressureSlice([0, 0, 1], "front", 0.25, 3).amplitudes[4]).toBeCloseTo(
    0
  )
  expect(pressureSlice([0, 1, 0], "side", 0.25, 3).amplitudes[4]).toBeCloseTo(0)
  expect(pressureSlice([1, 1, 1], "side", 0.333, 3).amplitudes[0]).toBeCloseTo(
    0.5009
  )
})
