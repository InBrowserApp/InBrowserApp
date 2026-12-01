// @vitest-environment node
import { describe, expect, it } from "vitest"
import { EmptyTopology, readSource, toGeoJson, toTopoJson } from "./convert"
import { example } from "./example"

describe("TopoJSON and GeoJSON conversion", () => {
  it("expands transformed and reversed arcs and exports all named objects", async () => {
    const source = readSource(example)
    if (source.kind !== "topology") throw new Error("Expected topology")
    expect(Object.keys(source.value.objects)).toEqual(["districts", "stations"])
    const result = toGeoJson(source.value, "bay-districts")
    expect(result.count).toBe(4)
    const output = JSON.parse(await result.output.text())
    expect(output.type).toBe("FeatureCollection")
    expect(output.features[0]).toMatchObject({
      id: "west",
      properties: { name: "West district" },
    })
    expect(output.features[1]).toMatchObject({
      id: "east",
      properties: { name: "East district" },
    })
    const edge = output.features[0].geometry.coordinates[0]
    expect(edge[0][0]).toBeCloseTo(-122.43)
    expect(edge[0][1]).toBeCloseTo(37.8)
    expect(edge[0]).toEqual(edge.at(-1))
    expect(output.features[1].geometry.coordinates[0].at(-1)).toEqual(
      output.features[1].geometry.coordinates[0][0]
    )
    const stations = toGeoJson(source.value, "bay-districts", 1)
    expect(stations.name).toBe("stations")
    expect(stations.count).toBe(2)
    expect(
      JSON.parse(await stations.output.text()).features[0].geometry
        .coordinates[0]
    ).toBeCloseTo(-122.44)
  })

  it("creates shared arcs for adjacent GeoJSON polygons and keeps properties and IDs", async () => {
    const existing = readSource(example)
    if (existing.kind !== "topology") throw new Error("Expected topology")
    const geojson = await toGeoJson(
      existing.value,
      "districts",
      0
    ).output.text()
    const input = readSource(geojson)
    if (input.kind !== "geojson") throw new Error("Expected GeoJSON")
    const result = toTopoJson(input.value, "districts")
    const topo = JSON.parse(await result.output.text())
    expect(topo.arcs).toHaveLength(3)
    expect(topo.transform).toBeUndefined()
    expect(topo.objects.features.geometries).toMatchObject([
      { id: "west", properties: { name: "West district" } },
      { id: "east", properties: { name: "East district" } },
    ])
    const restored = JSON.parse(
      await toGeoJson(topo, "districts").output.text()
    )
    expect(restored.features).toHaveLength(2)
    expect(restored.features.map(({ id }: { id: string }) => id)).toEqual([
      "west",
      "east",
    ])
  })

  it("converts planar coordinates without using a geographic map preview", async () => {
    const source = readSource(
      '{"type":"Point","coordinates":[500001.12345,4350002,77]}'
    )
    if (source.kind !== "geojson") throw new Error("Expected GeoJSON")
    const result = toTopoJson(source.value, "projected")
    expect(result.preview).toEqual([])
    const topo = JSON.parse(await result.output.text())
    expect(topo.objects.features.geometries[0].coordinates).toEqual([
      500001.12345, 4350002, 77,
    ])
  })

  it("reports empty and malformed topology, retaining valid named objects", () => {
    expect(() =>
      readSource('{"type":"Topology","arcs":[],"objects":{}}')
    ).toThrow(EmptyTopology)
    const source = readSource(
      '{"type":"Topology","arcs":[],"objects":{"broken":{"type":"Curve"},"keep":{"type":"Point","coordinates":[0,0]}}}'
    )
    if (source.kind !== "topology") throw new Error("Expected topology")
    expect(() => toGeoJson(source.value, "parts")).toThrow(
      "Unknown TopoJSON geometry type"
    )
    expect(toGeoJson(source.value, "parts", 1).count).toBe(1)
  })

  it("keeps separate arcs when overlapping XY paths have different Z values", async () => {
    const paths = [
      [
        [1, 2, 30],
        [4, 5, 31],
      ],
      [
        [1, 2, -21],
        [4, 5, -22],
      ],
      [
        [4, 5, 31],
        [1, 2, 30],
      ],
    ]
    const source = readSource(
      JSON.stringify({
        type: "FeatureCollection",
        features: paths.map((coordinates) => ({
          type: "Feature",
          properties: null,
          geometry: { type: "LineString", coordinates },
        })),
      })
    )
    if (source.kind !== "geojson") throw new Error("Expected GeoJSON")
    const topology = JSON.parse(
      await toTopoJson(source.value, "altitudes").output.text()
    )
    expect(topology.arcs).toHaveLength(2)
    const result = JSON.parse(
      await toGeoJson(topology, "altitudes").output.text()
    )
    expect(
      result.features.map(
        ({ geometry }: { geometry: { coordinates: number[][] } }) =>
          geometry.coordinates
      )
    ).toEqual(paths)
  })

  it("keeps a GeometryCollection feature's metadata and exports empty geometry as null", async () => {
    const source = readSource(
      JSON.stringify({
        type: "Feature",
        id: "set-1",
        properties: { name: "Compound geometry" },
        geometry: {
          type: "GeometryCollection",
          geometries: [
            { type: "Point", coordinates: [1, 2] },
            { type: "LineString", coordinates: [] },
          ],
        },
      })
    )
    if (source.kind !== "geojson") throw new Error("Expected GeoJSON")
    const topology = JSON.parse(
      await toTopoJson(source.value, "compound").output.text()
    )
    const result = JSON.parse(
      await toGeoJson(topology, "compound").output.text()
    )
    expect(result.features).toEqual([
      {
        type: "Feature",
        id: "set-1",
        properties: { name: "Compound geometry" },
        geometry: {
          type: "GeometryCollection",
          geometries: [{ type: "Point", coordinates: [1, 2] }],
        },
      },
    ])
    const empty = readSource('{"type":"LineString","coordinates":[]}')
    if (empty.kind !== "geojson") throw new Error("Expected GeoJSON")
    const emptyTopology = JSON.parse(
      await toTopoJson(empty.value, "empty").output.text()
    )
    expect(
      JSON.parse(await toGeoJson(emptyTopology, "empty").output.text())
        .features[0].geometry
    ).toBeNull()
  })

  it("checks arc references and continuity before decoding an object", () => {
    const source = readSource(
      JSON.stringify({
        type: "Topology",
        arcs: [
          [
            [0, 0],
            [1, 1],
          ],
          [
            [2, 2],
            [3, 3],
          ],
          [[0, 0]],
        ],
        objects: {
          fractional: { type: "LineString", arcs: [-1.25] },
          disconnected: { type: "LineString", arcs: [0, 1] },
          short: { type: "LineString", arcs: [2] },
          valid: { type: "LineString", arcs: [0] },
        },
      })
    )
    if (source.kind !== "topology") throw new Error("Expected topology")
    expect(() => toGeoJson(source.value, "invalid", 0)).toThrow(
      "Invalid TopoJSON arc reference"
    )
    expect(() => toGeoJson(source.value, "invalid", 1)).toThrow(
      "Disconnected TopoJSON path"
    )
    expect(() => toGeoJson(source.value, "invalid", 2)).toThrow(
      "Invalid TopoJSON arc"
    )
    expect(toGeoJson(source.value, "valid", 3).count).toBe(1)
  })

  it("decodes collapsed quantized rings and retains metadata of a named compound feature", async () => {
    const source = readSource(
      JSON.stringify({
        type: "Topology",
        transform: { scale: [10, 10], translate: [0, 0] },
        arcs: [
          [
            [0, 0],
            [0, 0],
          ],
        ],
        objects: {
          compound: {
            type: "GeometryCollection",
            id: "compound",
            properties: { name: "Compound feature" },
            geometries: [
              { type: "Polygon", arcs: [[0]] },
              { type: "Point", coordinates: [1, 1] },
            ],
          },
        },
      })
    )
    if (source.kind !== "topology") throw new Error("Expected topology")
    const result = JSON.parse(
      await toGeoJson(source.value, "compound").output.text()
    )
    expect(result.features).toEqual([
      {
        type: "Feature",
        id: "compound",
        properties: { name: "Compound feature" },
        geometry: {
          type: "GeometryCollection",
          geometries: [
            {
              type: "Polygon",
              coordinates: [
                [
                  [0, 0],
                  [0, 0],
                  [0, 0],
                  [0, 0],
                ],
              ],
            },
            { type: "Point", coordinates: [10, 10] },
          ],
        },
      },
    ])
  })
})
