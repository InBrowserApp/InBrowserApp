// @vitest-environment node
import { readFileSync } from "node:fs"
import { expect, test } from "vitest"
import initSqlJs from "sql.js"
import { Compression, PMTiles, TileType } from "pmtiles"
import { gunzipSync } from "fflate"
import { convertMBTiles } from "./convert"

const SQL = await initSqlJs()
const example = readFileSync(
  new URL(
    "../../packages/lib/geospatial/src/harbor-example.mbtiles",
    import.meta.url
  )
)

function reader(output: ArrayBuffer) {
  return new PMTiles({
    getKey: () => "output.pmtiles",
    async getBytes(offset, length) {
      return { data: output.slice(offset, offset + length) }
    },
  })
}

test("preserves every harbor tile, its TMS position, and the original vector layer catalog", async () => {
  const archive = new SQL.Database(example)
  try {
    const rows = archive.exec(
      "SELECT zoom_level, tile_column, tile_row, tile_data FROM tiles"
    )[0]!.values
    const { output, tiles } = await convertMBTiles(archive)
    const result = reader(output)
    expect(tiles).toBe(rows.length)
    expect(await result.getHeader()).toMatchObject({
      specVersion: 3,
      tileType: TileType.Mvt,
      tileCompression: Compression.Gzip,
      minZoom: 10,
      maxZoom: 14,
      minLon: -122.489,
      maxLat: 37.853,
    })
    expect(await result.getMetadata()).toMatchObject({
      name: "Harbor survey",
      vector_layers: [
        expect.objectContaining({ id: "piers" }),
        expect.objectContaining({ id: "survey_areas" }),
      ],
    })
    for (const [zoom, column, tmsRow, payload] of rows) {
      const z = Number(zoom)
      const tile = await result.getZxy(
        z,
        Number(column),
        2 ** z - 1 - Number(tmsRow)
      )
      expect(new Uint8Array(tile!.data)).toEqual(
        gunzipSync(payload as Uint8Array)
      )
    }
  } finally {
    archive.close()
  }
})

test("encodes an identified raster tile without changing its bytes and rejects a mixed raster archive", async () => {
  const archive = new SQL.Database()
  try {
    archive.run(
      "CREATE TABLE metadata(name TEXT, value TEXT); CREATE TABLE tiles(zoom_level INTEGER, tile_column INTEGER, tile_row INTEGER, tile_data BLOB)"
    )
    archive.run(
      "INSERT INTO metadata VALUES ('attribution', 'Harbor research'), ('format', 'pbf')"
    )
    const png = new Uint8Array(
      Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jMmQAAAAASUVORK5CYII=",
        "base64"
      )
    )
    archive.run("INSERT INTO tiles VALUES(1, 1, 0, ?)", [png])
    const { output } = await convertMBTiles(archive)
    const result = reader(output)
    expect(await result.getHeader()).toMatchObject({
      tileType: TileType.Png,
      tileCompression: Compression.None,
    })
    expect(await result.getMetadata()).toMatchObject({
      attribution: "Harbor research",
      format: "png",
    })
    expect(new Uint8Array((await result.getZxy(1, 1, 1))!.data)).toEqual(png)
    archive.run("INSERT INTO tiles VALUES(1, 0, 0, x'ffd8ff')")
    await expect(convertMBTiles(archive)).rejects.toThrow("unsupported")
  } finally {
    archive.close()
  }
})

test("keeps minimal layer catalogs and rejects unsupported declared vector formats", async () => {
  const archive = new SQL.Database(example)
  try {
    archive.run("UPDATE metadata SET value = ? WHERE name = 'json'", [
      JSON.stringify({
        vector_layers: [{ id: "piers", description: "Harbor piers" }],
      }),
    ])
    const result = reader((await convertMBTiles(archive)).output)
    expect(await result.getMetadata()).toMatchObject({
      vector_layers: [{ id: "piers", description: "Harbor piers", fields: {} }],
    })
    archive.run("UPDATE metadata SET value = ? WHERE name = 'json'", [
      JSON.stringify({ vector_layers: [null] }),
    ])
    const sampled = reader((await convertMBTiles(archive)).output)
    expect(await sampled.getMetadata()).toMatchObject({
      vector_layers: expect.arrayContaining([
        { id: "piers", fields: {} },
        { id: "survey_areas", fields: {} },
      ]),
    })
    archive.run("UPDATE metadata SET value = 'mlt' WHERE name = 'format'")
    await expect(convertMBTiles(archive)).rejects.toThrow("unsupported")
  } finally {
    archive.close()
  }
})
