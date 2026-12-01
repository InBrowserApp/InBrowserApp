import { strFromU8, unzipSync } from "fflate"
import { expect, it } from "vitest"
import { asGeoJson, asZip, readGeoJson } from "./convert"
import { example } from "../example"

it("preserves WGS 84 features, attributes and the source geometry type", () => {
  const point = {
    type: "Feature",
    properties: { name: "河流", count: 0, notes: null },
    geometry: { type: "Point", coordinates: [114.33, 30.3, 20] },
  }
  const layer = readGeoJson("sample", JSON.stringify(point))
  expect(layer).toMatchObject({ name: "sample", placement: "exact" })
  expect(JSON.parse(asGeoJson(layer))).toEqual({
    type: "FeatureCollection",
    features: [point],
  })
  expect(readGeoJson("example", example).features).toHaveLength(2)
})

it("distinguishes invalid coordinates from empty or malformed GeoJSON", () => {
  expect(() =>
    readGeoJson("bad", '{"type":"Point","coordinates":[220,28]}')
  ).toThrow("invalidCoordinates")
  expect(() =>
    readGeoJson("bad", '{"type":"Point","coordinates":[50,101]}')
  ).toThrow("invalidCoordinates")
  expect(() =>
    readGeoJson(
      "empty",
      '{"type":"Feature","properties":{"name":"unknown"},"geometry":null}'
    )
  ).toThrow("No GeoJSON coordinates")
  expect(() =>
    readGeoJson("empty", '{"type":"FeatureCollection","features":[]}')
  ).toThrow("No GeoJSON coordinates")
  expect(() => readGeoJson("malformed", "")).toThrow(SyntaxError)
})

it("packages geometry, index and attribute bytes with UTF-8 text files", () => {
  const output = unzipSync(
    asZip({
      "layer.shp": Uint8Array.of(1, 2, 3),
      "layer.shx": Uint8Array.of(4, 5).buffer,
      "layer.dbf": Uint8Array.of(6, 7),
      "layer.cpg": "UTF-8",
      "layer.prj": 'GEOGCS["WGS84"]',
    })
  )
  expect(output["layer.shp"]).toEqual(Uint8Array.of(1, 2, 3))
  expect(output["layer.shx"]).toEqual(Uint8Array.of(4, 5))
  expect(output["layer.dbf"]).toEqual(Uint8Array.of(6, 7))
  expect(strFromU8(output["layer.cpg"]!)).toBe("UTF-8")
  expect(strFromU8(output["layer.prj"]!)).toBe('GEOGCS["WGS84"]')
})

it("accepts common legacy WGS 84 declarations and reports geometryless records", () => {
  const raw = {
    type: "FeatureCollection",
    crs: {
      type: "name",
      properties: { name: "urn:ogc:def:crs:OGC:1.3:CRS84" },
    },
    features: [
      {
        type: "Feature",
        properties: { name: "Valid" },
        geometry: { type: "Point", coordinates: [0, 0] },
      },
      { type: "Feature", properties: { name: "Missing" }, geometry: null },
      {
        type: "Feature",
        properties: { name: "Empty" },
        geometry: { type: "GeometryCollection", geometries: [] },
      },
    ],
  }
  const layer = readGeoJson("sample", JSON.stringify(raw))
  expect(layer.skipped).toBe(2)
  expect(layer.features).toEqual(raw.features.slice(0, 1))
  expect(() =>
    readGeoJson(
      "projected",
      JSON.stringify({ ...raw, crs: { properties: { name: "EPSG:3857" } } })
    )
  ).toThrow("invalidCoordinates")
  expect(() =>
    readGeoJson("unknown", JSON.stringify({ ...raw, crs: {} }))
  ).toThrow("invalidCoordinates")
})
