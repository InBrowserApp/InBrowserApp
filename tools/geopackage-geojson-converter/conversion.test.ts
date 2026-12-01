// @vitest-environment node
import { readFileSync } from "node:fs"
import initSqlJs from "sql.js"
import { describe, expect, it } from "vitest"
import { entriesOf } from "@workspace/geospatial/geopackage"
import { readLayer } from "./read"
import { writeGeoPackage } from "./write"

const SQL = await initSqlJs()

describe("GeoPackage and GeoJSON conversion", () => {
  it("exports a projected layer and an attributes-only table from an existing package", async () => {
    const source = new SQL.Database(
      readFileSync("packages/lib/geospatial/examples/bay-example.gpkg")
    )
    try {
      const [notes, , areas] = entriesOf(source)
      const converted = readLayer(source, areas!)
      expect(converted.name).toBe("survey_areas")
      const projected = JSON.parse(await converted.output.text())
      expect(projected.features[0].geometry.type).toBe("Polygon")
      expect(projected.features[0].geometry.coordinates[0][0][0]).toBeCloseTo(
        -122.489,
        4
      )
      expect(projected.features[0].geometry.coordinates[0][0][1]).toBeCloseTo(
        37.79,
        4
      )
      const table = JSON.parse(await readLayer(source, notes!).output.text())
      expect(table.features[0]).toMatchObject({
        geometry: null,
        properties: { name: "Bay survey" },
      })
      expect(() => readLayer(source, { ...areas!, projections: [] })).toThrow(
        "projection"
      )
    } finally {
      source.close()
    }
  })

  it("writes a GeoPackage that can be reopened with supported geometry and property types", async () => {
    const source = new SQL.Database()
    const input = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          id: "alpha",
          geometry: { type: "Point", coordinates: [12, 47, 250] },
          properties: {
            title: "North meadows",
            enabled: true,
            settings: { tags: ["wetland"] },
            fid: "source identifier",
            'title"source': "attribute",
          },
        },
        {
          type: "Feature",
          geometry: null,
          properties: { title: "Note", enabled: false },
        },
      ],
    }
    try {
      const output = writeGeoPackage(
        source,
        "field-notes",
        JSON.stringify(input)
      )
      expect(output.count).toBe(2)
      const archive = new SQL.Database(
        new Uint8Array(await output.output.arrayBuffer())
      )
      try {
        expect(archive.exec("PRAGMA application_id")[0]?.values[0]?.[0]).toBe(
          1196444487
        )
        expect(archive.exec("PRAGMA integrity_check")[0]?.values[0]?.[0]).toBe(
          "ok"
        )
        expect(archive.exec("PRAGMA foreign_key_check")).toEqual([])
        const type = archive.exec(
          "SELECT type FROM pragma_table_info('features') WHERE name = 'geom'"
        )[0]?.values
        expect(type).toEqual(
          archive.exec(
            "SELECT geometry_type_name FROM gpkg_geometry_columns"
          )[0]?.values
        )
        expect(type).toEqual([["POINT"]])
        const entry = entriesOf(archive)[0]!
        expect(entry).toMatchObject({
          type: "features",
          title: "field-notes",
          projections: expect.arrayContaining(["EPSG:4326"]),
        })
        const decoded = JSON.parse(
          await readLayer(archive, entry).output.text()
        )
        expect(decoded.features[0]).toMatchObject({
          geometry: { type: "Point", coordinates: [12, 47, 250] },
          properties: {
            title: "North meadows",
            enabled: true,
            settings: '{"tags":["wetland"]}',
            fid_2: "source identifier",
            'title"source': "attribute",
            geojson_id: "alpha",
          },
        })
        expect(decoded.features[1]).toMatchObject({
          geometry: null,
          properties: { title: "Note", enabled: false },
        })
      } finally {
        archive.close()
      }
    } finally {
      source.close()
    }
  })

  it("keeps complete output beyond the map preview and preserves exact SQLite values", async () => {
    const source = new SQL.Database()
    try {
      source.run(`
        CREATE TABLE samples (id INTEGER PRIMARY KEY, payload BLOB);
        WITH RECURSIVE ids(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM ids WHERE n < 302)
        INSERT INTO samples SELECT CASE WHEN n = 1 THEN 9007199254740993 ELSE n END, X'CAFE' FROM ids;
      `)
      const result = readLayer(source, {
        name: "samples",
        title: "Samples",
        type: "attributes",
      })
      expect(result.count).toBe(302)
      expect(result.preview).toHaveLength(0)
      const exported = JSON.parse(await result.output.text()).features
      expect(exported).toHaveLength(302)
      expect(exported.at(-1)).toMatchObject({
        id: "9007199254740993",
        geometry: null,
        properties: { id: "9007199254740993", payload: "yv4=" },
      })
    } finally {
      source.close()
    }
  })
})
