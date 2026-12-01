import { expect, test } from "vitest"
import { measurePolygons } from "./measure"

const square = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
  [0, 0],
]
const hole = [
  [0.2, 0.2],
  [0.2, 0.8],
  [0.8, 0.8],
  [0.8, 0.2],
  [0.2, 0.2],
]
const squareArea = 12_308_778_361.469452
const squarePerimeter = 443_770.91724830196
const holeArea = 4_431_122_789.055365
const holePerimeter = 266_265.76231269346

function measureObject(geojson: unknown) {
  return measurePolygons(JSON.stringify(geojson))
}

test("measures a coordinate list with latitude first and closes the ring", () => {
  const measured = measurePolygons(" \n0, 0\n0 1\r\n1，1\n1; 0")
  expect(measured.area).toBeCloseTo(squareArea, 2)
  expect(measured.perimeter).toBeCloseTo(squarePerimeter, 4)
  expect(measured.features[0]?.geometry.coordinates[0]).toEqual(square)
})

test("subtracts hole area and includes both boundaries regardless of winding", () => {
  const measured = measureObject({
    type: "Polygon",
    coordinates: [[...square].reverse(), [...hole].reverse()],
  })
  expect(measured.area).toBeCloseTo(squareArea - holeArea, 2)
  expect(measured.perimeter).toBeCloseTo(squarePerimeter + holePerimeter, 4)
})

test("sums overlapping polygons and skips other geometries", () => {
  const measured = measureObject({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: {},
        geometry: {
          type: "MultiPolygon",
          coordinates: [[square, hole], [square]],
        },
      },
      {
        type: "Feature",
        properties: {},
        geometry: {
          type: "GeometryCollection",
          geometries: [
            { type: "Polygon", coordinates: [] },
            { type: "Point", coordinates: [1, 2] },
          ],
        },
      },
      { type: "Feature", properties: null, geometry: null },
    ],
  })
  expect(measured.features).toHaveLength(2)
  expect(measured.area).toBeCloseTo(squareArea * 2 - holeArea, 2)
  expect(measured.perimeter).toBeCloseTo(squarePerimeter * 2 + holePerimeter, 4)
})

test("uses short geodesics and short display segments across the antimeridian", () => {
  const measured = measureObject({
    type: "GeometryCollection",
    geometries: [
      {
        type: "Polygon",
        coordinates: [
          [
            [179, 0],
            [-179, 0],
            [-179, 1],
            [179, 1],
            [179, 0],
          ],
        ],
      },
    ],
  })
  expect(measured.area).toBeCloseTo(24_619_443_759.277206, 2)
  expect(measured.perimeter).toBeCloseTo(666_393.0547988801, 4)
  expect(measured.features[0]?.geometry.coordinates[0]).toEqual([
    [179, 0],
    [181, 0],
    [181, 1],
    [179, 1],
    [179, 0],
  ])
})

test("aligns a dateline hole with its own shell when measuring another polygon too", () => {
  const shell = [
    [179, -4],
    [-179, -4],
    [-179, 4],
    [179, 4],
    [179, -4],
  ]
  const inside = [
    [-179.4, -2],
    [179.4, -2],
    [179.4, 2],
    [-179.4, 2],
    [-179.4, -2],
  ]
  const measured = measureObject({
    type: "MultiPolygon",
    coordinates: [[square], [shell, inside]],
  })
  const rings = measured.features[1]!.geometry.coordinates
  expect(rings[0]?.map(([longitude]) => longitude)).toEqual([
    179, 181, 181, 179, 179,
  ])
  expect(rings[1]?.map(([longitude]) => longitude)).toEqual([
    180.6, 179.4, 179.4, 180.6, 180.6,
  ])
})

test("reports invalid coordinate input and missing or invalid polygons", () => {
  expect(() => measurePolygons("0\n0,1\n2,2")).toThrow(
    "Invalid coordinate pair"
  )
  expect(() => measurePolygons("X,0\n0,1\n2,2")).toThrow(
    "Invalid coordinate pair"
  )
  expect(() => measurePolygons("95,0\n0,1\n2,2")).toThrow(
    "Coordinate outside WGS 84"
  )
  expect(() => measurePolygons("0,-181\n0,1\n2,2")).toThrow(
    "Coordinate outside WGS 84"
  )
  expect(() => measurePolygons("0,0\n0,0\n0,1")).toThrow(
    "three distinct points"
  )
  expect(() => measureObject({ type: "Point", coordinates: [1, 2] })).toThrow(
    "No polygons"
  )
  expect(() =>
    measureObject({ type: "Polygon", coordinates: [hole, square] })
  ).toThrow("Holes exceed outer ring")
})
