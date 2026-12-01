import { describe, expect, it } from "vitest"
import {
  canFinishDrawing,
  drawingGeometry,
  geometryParts,
  midpoint,
  readCollection,
  writeCollection,
} from "./geometry"
import type { Geometry } from "geojson"

describe("GeoJSON geometry editing", () => {
  it("imports a geometry or feature and rejects projected data", () => {
    const feature = {
      type: "Feature",
      id: 1,
      properties: { label: "A" },
      geometry: { type: "Point", coordinates: [3, 4] },
    }
    const parsed = readCollection(JSON.stringify(feature))
    expect(parsed.features).toEqual([feature])
    expect(
      readCollection(JSON.stringify(feature.geometry)).features[0]?.geometry
    ).toEqual(feature.geometry)
    expect(() =>
      readCollection('{"type":"Point","coordinates":[999,0]}')
    ).toThrow("invalidCoordinates")
  })

  it("moves vertices in a geometry collection without losing Z or untouched rings", () => {
    const hole = [
      [1, 1, 4],
      [1, 2, 4],
      [2, 1, 4],
      [1, 1, 4],
    ]
    const geometry: Geometry = {
      type: "GeometryCollection",
      bbox: [0, 0, 4, 4],
      geometries: [
        { type: "Point", coordinates: [1, 2] },
        {
          type: "MultiPolygon",
          coordinates: [
            [
              [
                [0, 0],
                [4, 0],
                [4, 4],
                [0, 0],
              ],
              hole,
            ],
          ],
        },
      ],
    }
    const parts = geometryParts(geometry)
    expect(parts.map((part) => part.minimum)).toEqual([1, 3, 3])
    expect(
      parts[1]!.update([
        [0, 0],
        [6, 0],
        [5, 4],
      ])
    ).toEqual({
      ...geometry,
      bbox: undefined,
      geometries: [
        geometry.geometries[0],
        {
          type: "MultiPolygon",
          bbox: undefined,
          coordinates: [
            [
              [
                [0, 0],
                [6, 0],
                [5, 4],
                [0, 0],
              ],
              hole,
            ],
          ],
        },
      ],
    })
    expect(parts[2]?.points).toEqual(hole.slice(0, -1))
  })

  it("inserts a midpoint on the existing segment and preserves extra dimensions", () => {
    expect(midpoint([170, 0, 12], [-170, 10, 6])).toEqual([0, 5, 9])
    expect(midpoint([3, 4, 5], [7, 9])).toEqual([5, 6.5, 5])
  })

  it("exports exterior and interior rings with GeoJSON winding", () => {
    const value = readCollection(
      JSON.stringify({
        type: "Feature",
        id: 5,
        properties: { name: "park" },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [0, 0],
              [0, 4],
              [4, 0],
              [0, 0],
            ],
            [
              [1, 1],
              [2, 1],
              [1, 2],
              [1, 1],
            ],
          ],
        },
      })
    )
    expect(JSON.parse(writeCollection(value)).features[0]).toEqual({
      type: "Feature",
      id: 5,
      properties: { name: "park" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [0, 0],
            [4, 0],
            [0, 4],
            [0, 0],
          ],
          [
            [1, 1],
            [1, 2],
            [2, 1],
            [1, 1],
          ],
        ],
      },
    })
  })

  it("closes a drawing once and requires distinct noncollinear polygon vertices", () => {
    const vertices = [
      [1, 1],
      [2, 1],
      [1, 2],
    ]
    expect(canFinishDrawing("polygon", vertices)).toBe(true)
    expect(
      canFinishDrawing("polygon", [
        [1, 1],
        [2, 2],
        [3, 3],
      ])
    ).toBe(false)
    expect(
      canFinishDrawing("line", [
        [1, 1],
        [1, 1],
      ])
    ).toBe(false)
    const polygon = drawingGeometry("polygon", vertices)
    expect(polygon).toEqual({
      type: "Polygon",
      coordinates: [[...vertices, vertices[0]]],
    })
    expect(drawingGeometry("polygon", [...vertices, vertices[0]!])).toEqual(
      polygon
    )
    expect(
      drawingGeometry("line", [
        [1, 1],
        [2, 2],
      ])
    ).toEqual({
      type: "LineString",
      coordinates: [
        [1, 1],
        [2, 2],
      ],
    })
  })
})
