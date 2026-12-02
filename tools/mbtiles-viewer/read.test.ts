// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { readFileSync } from "node:fs"
import initSqlJs, { type Database } from "sql.js"
import { gzipSync } from "fflate"
import { readDetails, readTile } from "@workspace/geospatial/mbtiles"

const sql = await initSqlJs()
let db: Database
const example = readFileSync(
  new URL(
    "../../packages/lib/geospatial/src/harbor-example.mbtiles",
    import.meta.url
  )
)

beforeEach(() => {
  db = new sql.Database()
  db.run(`
    CREATE TABLE metadata (name TEXT, value TEXT);
    CREATE TABLE images (id INTEGER PRIMARY KEY, tile_data BLOB);
    CREATE TABLE tile_map (zoom_level INTEGER, tile_column INTEGER, tile_row INTEGER, id INTEGER);
    CREATE VIEW tiles AS SELECT zoom_level, tile_column, tile_row, tile_data
      FROM tile_map JOIN images USING (id);
  `)
})

afterEach(() => db.close())

describe("MBTiles archives", () => {
  it("reads real GDAL vector metadata and inflates TMS tiles for an XYZ request", () => {
    const archive = new sql.Database(example)
    try {
      const details = readDetails(archive)
      expect(details).toMatchObject({
        name: "Harbor survey",
        format: "MVT",
        minZoom: 10,
        maxZoom: 14,
        bounds: [-122.489, 37.787, -122.279, 37.853],
        layers: ["piers", "survey_areas"],
      })
      const [z, x, row, data] = archive.exec(
        "SELECT zoom_level, tile_column, tile_row, tile_data FROM tiles LIMIT 1"
      )[0]!.values[0]!
      const bytes = new Uint8Array(
        readTile(
          archive,
          Number(z),
          Number(x),
          2 ** Number(z) - 1 - Number(row)
        )!
      )
      expect(Array.from((data as Uint8Array).slice(0, 2))).toEqual([0x1f, 0x8b])
      expect(bytes[0]).toBe(0x1a)
      expect(
        readTile(archive, Number(z), Number(x), Number(row))
      ).toBeUndefined()
    } finally {
      archive.close()
    }
  })

  it("detects a raster tileset through a normalized SQLite view and derives missing bounds", () => {
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10])
    db.run("INSERT INTO images VALUES (1, ?)", [png])
    db.run("INSERT INTO tile_map VALUES (1, 0, 0, 1)")
    db.run(
      "INSERT INTO metadata VALUES ('format', 'pbf'), ('bounds', '0,0,0,0'), ('center', '0,,1')"
    )
    expect(readDetails(db)).toEqual({
      format: "PNG",
      minZoom: 1,
      maxZoom: 1,
      bounds: [-180, expect.closeTo(-85.05113, 5), 0, 0],
      name: undefined,
      description: undefined,
      attribution: undefined,
      center: undefined,
      layers: [],
    })
    expect(new Uint8Array(readTile(db, 1, 0, 1)!)).toEqual(png)
    expect(readTile(db, 1, 0, 0)).toBeUndefined()
  })

  it("reports an empty archive and an unsupported tile format separately", () => {
    expect(() => readDetails(db)).toThrow("empty")
    db.run(
      "INSERT INTO images VALUES (1, x'474946383961'); INSERT INTO tile_map VALUES (0, 0, 0, 1);"
    )
    expect(() => readDetails(db)).toThrow("unsupported")
  })

  it("finds detail layers when the overview tile is empty and metadata omits a catalog", () => {
    const archive = new sql.Database(example)
    const detail = archive.exec("SELECT tile_data FROM tiles LIMIT 1")[0]!
      .values[0]![0]
    archive.close()
    db.run("INSERT INTO images VALUES (1, ?), (2, ?)", [
      gzipSync(new Uint8Array()),
      detail!,
    ])
    db.run("INSERT INTO tile_map VALUES (0, 0, 0, 1), (12, 2048, 2048, 2)")
    db.run("INSERT INTO metadata VALUES ('format', 'pbf')")
    expect(readDetails(db).layers).toContain("piers")
    expect(readDetails(db).layers).toContain("survey_areas")
  })
})
