import { expect, it, vi } from "vitest"
import { simplify } from "./simplify"
import { example } from "../example"

const line = {
  type: "LineString",
  coordinates: [
    [0, 0, 30],
    [1, 0.1, 35],
    [2, 0, 40],
  ],
}
const resultLine = {
  type: "LineString",
  coordinates: [
    [0, 0],
    [2, 0],
  ],
}
const point = { type: "Point", coordinates: [10, 20, 5] }
const outline = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 0],
]
const polygon = { type: "Polygon", coordinates: [outline] }
const multiLine = { type: "MultiLineString", coordinates: [line.coordinates] }
const multiPolygon = { type: "MultiPolygon", coordinates: [[outline]] }

it("preserves the source document, IDs, FID attributes, and geometry collections", async () => {
  const data = {
    type: "FeatureCollection",
    bbox: [0, 0, 10, 20],
    owner: "地図",
    features: [
      {
        type: "Feature",
        id: "trail",
        properties: { name: "Mountain", FID: "keep-me", extra: { date: 2000 } },
        geometry: {
          type: "GeometryCollection",
          bbox: [0, 0, 10, 20],
          geometries: [point, { ...line, bbox: [0, 0, 2, 1] }],
        },
      },
      { type: "Feature", id: 0, properties: null, geometry: null },
      {
        type: "Feature",
        id: 2,
        properties: { category: "camera" },
        geometry: point,
        bbox: [10, 20, 10, 20],
      },
      { type: "Feature", id: 8, properties: {}, geometry: polygon },
      { type: "Feature", id: 9, properties: {}, geometry: multiLine },
      { type: "Feature", id: 10, properties: {}, geometry: multiPolygon },
    ],
  }
  const process = vi.fn(async (text: string, percentage: number) => {
    expect(percentage).toBe(35)
    const staged = JSON.parse(text)
    expect(staged.features).toHaveLength(4)
    expect(staged.features.map(({ id }: { id: number }) => id)).toEqual([
      0, 1, 2, 3,
    ])
    expect(staged.features[0]?.properties).toBeNull()
    return JSON.stringify({
      type: "FeatureCollection",
      features: [
        { type: "Feature", id: "wrong-id", properties: null, geometry: line },
        { type: "Feature", id: 1, properties: null, geometry: null },
        { type: "Feature", id: 2, properties: null, geometry: point },
        { type: "Feature", id: 0, properties: null, geometry: resultLine },
      ],
    })
  })
  const result = await simplify(JSON.stringify(data, null, 2), 35, process)
  const output = JSON.parse(result.file)
  expect(output.owner).toBe("地図")
  expect(output.bbox).toBeUndefined()
  expect(output.features[0]).toEqual({
    type: "Feature",
    id: "trail",
    properties: data.features[0]?.properties,
    geometry: { type: "GeometryCollection", geometries: [point, resultLine] },
  })
  expect(output.features.slice(1)).toEqual(data.features.slice(1))
  expect(result.original.vertices - result.simplified.vertices).toBe(1)
  expect(result.simplified.bytes).toBe(
    new TextEncoder().encode(result.file).length
  )
  expect(result.simplified.bytes).toBeLessThan(result.original.bytes)
})

it("keeps bare geometries and skips work for point-only inputs, empty paths, and 100 percent", async () => {
  const process = vi.fn(async () => "")
  for (const [bare, percentage] of [
    [point, 1],
    [line, 100],
    [{ type: "LineString", coordinates: [] }, 30],
  ] as const) {
    const output = await simplify(JSON.stringify(bare), percentage, process)
    expect(JSON.parse(output.file)).toEqual(bare)
    expect(output.original.vertices).toBe(output.simplified.vertices)
  }
  const whole = await simplify(example, 100, process)
  expect(whole.original.vertices).toBeGreaterThan(20)
  expect(process).not.toHaveBeenCalled()
})

it("retains the top-level Feature shape and rejects malformed or projected data", async () => {
  const input = JSON.stringify({
    type: "Feature",
    properties: { region: "A" },
    geometry: line,
  })
  const process = async () =>
    JSON.stringify({
      type: "Feature",
      id: 0,
      geometry: resultLine,
      properties: null,
    })
  const output = await simplify(input, 12, process)
  expect(JSON.parse(output.file)).toEqual({
    type: "Feature",
    properties: { region: "A" },
    geometry: resultLine,
  })
  await expect(simplify("broken", 12, process)).rejects.toThrow(SyntaxError)
  await expect(
    simplify('{"type":"Point","coordinates":[400,100]}', 12, process)
  ).rejects.toThrow("invalidCoordinates")
})

it("keeps single-part multi-geometry wrappers when the engine returns a single shape", async () => {
  const geometry = {
    type: "GeometryCollection",
    geometries: [multiLine, multiPolygon],
  }
  const process = async () =>
    JSON.stringify({
      type: "FeatureCollection",
      features: [
        { type: "Feature", id: 0, properties: null, geometry: resultLine },
        { type: "Feature", id: 1, properties: null, geometry: polygon },
      ],
    })
  const output = await simplify(JSON.stringify(geometry), 35, process)
  expect(JSON.parse(output.file)).toEqual({
    type: "GeometryCollection",
    geometries: [
      { type: "MultiLineString", coordinates: [resultLine.coordinates] },
      multiPolygon,
    ],
  })
})
