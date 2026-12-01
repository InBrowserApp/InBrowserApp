import { describe, expect, it } from "vitest"
import { resolveCrs } from "@workspace/geospatial/crs"
import { projectFile } from "./projection"

const radians = Math.PI / 180
const point = { type: "Point", coordinates: [2.2945, 48.8584, 33, 9] }
const latitude = point.coordinates[1]!
const x = 6378137 * point.coordinates[0]! * radians
const y = 6378137 * Math.log(Math.tan(Math.PI / 4 + (latitude * radians) / 2))

describe("batch GeoJSON projection", () => {
  it("projects longitude/latitude to Web Mercator and preserves feature attributes and extra coordinates", () => {
    const source = {
      type: "Feature",
      id: "landmark",
      properties: { name: "Eiffel Tower", city: "Paris" },
      bbox: [2.2945, 48.8584, 2.2945, 48.8584],
      geometry: point,
    }
    const result = projectFile(
      "location.json",
      JSON.stringify(source),
      "",
      resolveCrs("3857")
    )
    expect(result).toHaveProperty("name", "location-epsg-3857.geojson")
    if (!("text" in result)) throw new Error("Expected a projected file")
    const data = JSON.parse(result.text)
    expect(data).toMatchObject({
      id: "landmark",
      properties: source.properties,
      crs: { type: "name", properties: { name: "EPSG:3857" } },
    })
    expect(data.bbox).toBeUndefined()
    expect(data.geometry.coordinates[0]).toBeCloseTo(x, 5)
    expect(data.geometry.coordinates[1]).toBeCloseTo(y, 5)
    expect(data.geometry.coordinates.slice(2)).toEqual([33, 9])
  })

  it("looks up file CRS by OGC URN and removes it from WGS 84 output", () => {
    const collection = {
      type: "FeatureCollection",
      crs: {
        type: "name",
        properties: { name: "urn:ogc:def:crs:EPSG:6.6:3857" },
      },
      features: [
        { type: "Feature", properties: null, geometry: null },
        {
          type: "Feature",
          properties: {},
          geometry: {
            type: "GeometryCollection",
            geometries: [{ type: "Point", coordinates: [x, y] }],
          },
        },
      ],
    }
    const result = projectFile(
      "in.geojson",
      JSON.stringify(collection),
      "",
      resolveCrs("OGC:CRS84")
    )
    if (!("text" in result)) throw new Error("Expected a projected file")
    const data = JSON.parse(result.text)
    expect(data.crs).toBeUndefined()
    expect(data.features[0].geometry).toBeNull()
    const p = data.features[1].geometry.geometries[0].coordinates
    expect(p[0]).toBeCloseTo(2.2945, 8)
    expect(p[1]).toBeCloseTo(48.8584, 8)
  })

  it("accepts a catalog label or custom PROJ string", () => {
    expect(resolveCrs("EPSG:4490 — CGCS2000").name).toBe("EPSG:4490")
    expect(resolveCrs("https://www.opengis.net/def/crs/EPSG/0/2154").name).toBe(
      "EPSG:2154"
    )
    const custom = "+proj=utm +zone=31 +datum=WGS84 +units=m"
    const result = projectFile(
      "location.json",
      JSON.stringify(point),
      "EPSG:4326",
      resolveCrs(custom)
    )
    expect(result).toHaveProperty("name", "location-reprojected.geojson")
    if (!("text" in result)) throw new Error("Expected a projected file")
    expect(JSON.parse(result.text).crs.properties.name).toBe(custom)
  })

  it("differentiates file, source CRS, and coordinate failures", () => {
    const target = resolveCrs("EPSG:3857")
    expect(projectFile("bad.json", "bad", "", target)).toHaveProperty(
      "error",
      "invalidFile"
    )
    expect(
      projectFile(
        "bad.json",
        JSON.stringify({
          ...point,
          crs: {
            type: "link",
            properties: { href: "https://example.org/crs" },
          },
        }),
        "",
        target
      )
    ).toHaveProperty("error", "sourceError")
    expect(
      projectFile(
        "bad.json",
        JSON.stringify({ ...point, coordinates: [1000, 1000] }),
        "",
        target
      )
    ).toHaveProperty("error", "conversionError")
    expect(
      projectFile("bad.json", JSON.stringify(point), "EPSG:0", target)
    ).toHaveProperty("error", "sourceError")
  })
})

it("handles Web Mercator endpoints and rejects coordinates outside the world extent", () => {
  const extent = 20_037_508.342789244
  const source = JSON.stringify({
    type: "Point",
    coordinates: [extent, extent],
    crs: { type: "EPSG", properties: { code: 3857 } },
  })
  const output = projectFile(
    "boundary.geojson",
    source,
    "",
    resolveCrs("http://www.opengis.net/def/crs/OGC/1.3/CRS84")
  )
  if (!("text" in output)) throw new Error("Expected a projected file")
  const boundary = JSON.parse(output.text)
  expect(boundary.coordinates[0]).toBe(180)
  expect(boundary.coordinates[1]).toBeCloseTo(85.0511287798066, 8)
  expect(boundary.crs).toBeUndefined()

  expect(resolveCrs("urn:ogc:def:crs:EPSG::900913").name).toBe("EPSG:3857")
  expect(
    projectFile(
      "bad.geojson",
      '{"type":"Point","coordinates":[40000000,40000000]}',
      "ESRI:102100",
      resolveCrs("4326")
    )
  ).toHaveProperty("error", "conversionError")
  expect(
    projectFile(
      "bad.geojson",
      '{"type":"Point","coordinates":[0,89]}',
      "",
      resolveCrs("3857")
    )
  ).toHaveProperty("error", "conversionError")
})

it("validates custom geographic bounds and produces right-hand polygon rings in WGS 84", () => {
  const target = resolveCrs("4326")
  expect(() => resolveCrs("+proj=geocent +datum=WGS84")).toThrow(
    "A horizontal CRS is required"
  )
  expect(
    projectFile(
      "bad.geojson",
      '{"type":"Point","coordinates":[190,20]}',
      "+proj=longlat +datum=WGS84",
      target
    )
  ).toHaveProperty("error", "conversionError")

  const original =
    '{"type":"Polygon","coordinates":[[[0,0],[0,3],[3,0],[0,0]]]}'
  const output = projectFile("ring.json", original, "", target)
  if (!("text" in output)) throw new Error("Expected a projected file")
  expect(JSON.parse(output.text).coordinates).toEqual([
    [
      [0, 0],
      [3, 0],
      [0, 3],
      [0, 0],
    ],
  ])
})

it("rejects geographic WKT with angular units other than degrees", () => {
  const grad =
    'GEOGCS["NTF (Paris)",DATUM["Nouvelle_Triangulation_Francaise_Paris",SPHEROID["Clarke 1880 (IGN)",6378249.2,293.4660212936269]],PRIMEM["Paris",2.5969213],UNIT["grad",0.01570796326794897]]'
  expect(() => resolveCrs(grad)).toThrow("Geographic CRS must use degrees")
})
