import { expect, it } from "vitest"
import { buildTable, exportPoints, guessColumns, projectTable } from "./table"
import { example } from "../example"

it("matches latitude, longitude and labels in familiar headings", () => {
  expect(guessColumns(["Place", "緯度", "経度", "名前"])).toEqual({
    latitude: 1,
    longitude: 2,
    label: 3,
  })
  expect(guessColumns(["LAT (degrees)", " Lng_deg "])).toEqual({
    latitude: 0,
    longitude: 1,
    label: -1,
  })
  expect(guessColumns(["X", "Y"])).toEqual({
    latitude: -1,
    longitude: -1,
    label: -1,
  })
  expect(projectTable(example, 1, 2).features).toHaveLength(6)
})

it("makes headings unique without replacing explicit names", () => {
  expect(buildTable("empty", [])).toEqual({
    name: "empty",
    headers: [],
    rows: [],
  })
  const table = buildTable("test", [
    [null, "Name", "Name", "Name (2)", "column_1"],
    ["a", "b", "c", "d", "e", true],
  ])
  expect(table.headers).toEqual([
    "column_1 (2)",
    "Name",
    "Name (3)",
    "Name (2)",
    "column_1",
    "column_6",
  ])
})

it("projects decimal degrees in longitude, latitude order and keeps source attributes", () => {
  const table = buildTable("test", [
    ["lat", "lon", "name", "__proto__", "number"],
    ["45,5", 180, "Edge", "source value", 0],
    [-90, "-.125", "Bottom", "", false],
    ["+1e1", "4.", "Other"],
    [null, 12],
    ["90.1", 0],
    [true, 1],
    ["0x10", 1],
    ["12", "180.01"],
    ["32", null],
    ["34"],
    ["5", " "],
  ])
  const result = projectTable(table, 0, 1)
  expect(result.skipped).toBe(8)
  expect(result.features.map(({ geometry }) => geometry.coordinates)).toEqual([
    [180, 45.5],
    [-0.125, -90],
    [4, 10],
  ])
  const collection = exportPoints(table, result)
  expect(collection.type).toBe("FeatureCollection")
  expect(collection.features[0]?.properties).toMatchObject({
    lat: "45,5",
    lon: 180,
    name: "Edge",
    number: 0,
  })
  expect(
    Object.getOwnPropertyDescriptor(
      collection.features[0]?.properties,
      "__proto__"
    )?.value
  ).toBe("source value")
  expect(collection.features[1]?.properties?.number).toBe(false)
  expect(collection.features[2]?.properties?.number).toBeNull()
})
