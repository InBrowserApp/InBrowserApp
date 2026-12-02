import { encodePMTiles } from "@loaders.gl/tiles/pmtiles/api"
import {
  MBTilesError,
  rasterFormat,
  readDetails,
  readMetadata,
} from "@workspace/geospatial/mbtiles"
import { tileBounds } from "@workspace/geospatial/tile-archive"
import { gzipSync } from "fflate"
import type { Database } from "sql.js"
import type {
  TileArchiveDetails,
  TileCenter,
} from "@workspace/geospatial/tile-archive"

export const maximumInputBytes = 128 * 1024 * 1024
const maximumTiles = 100_000
const supported = {
  MVT: "mvt",
  PNG: "png",
  JPEG: "jpeg",
  WebP: "webp",
  AVIF: "avif",
} as const
export type Conversion = Pick<
  TileArchiveDetails,
  "format" | "minZoom" | "maxZoom"
> & {
  output: ArrayBuffer
  tiles: number
}
export class ArchiveLimitError extends Error {}

function embeddedMetadata(json?: string): Record<string, unknown> {
  if (!json) return {}
  try {
    const value: unknown = JSON.parse(json)
    return value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : {}
  } catch {
    return {}
  }
}

export async function convertMBTiles(db: Database): Promise<Conversion> {
  const [count] = db.exec("SELECT COUNT(*) FROM tiles")[0]?.values[0] ?? []
  if (typeof count !== "number") throw new MBTilesError("invalid")
  if (!count) throw new MBTilesError("empty")
  if (count > maximumTiles) throw new ArchiveLimitError()

  const metadata = readMetadata(db)
  const { format, minZoom, maxZoom, layers, center } = readDetails(db, metadata)
  if (format === "MLT" || maxZoom > 26) throw new MBTilesError("unsupported")
  const raster = format !== "MVT"
  const { json, ...plain } = Object.fromEntries(metadata)
  const headers = { ...embeddedMetadata(json), ...plain }
  if (raster) delete headers.vector_layers
  else if (
    !Array.isArray(headers.vector_layers) ||
    !headers.vector_layers.length
  ) {
    headers.vector_layers = layers.map((id) => ({ id, fields: {} }))
  }

  const bounds = tileBounds(
    plain.bounds
      ?.split(",")
      .map((value) => (value.trim() ? Number(value) : NaN)) ?? []
  )
  const initial: TileCenter | undefined = center && [
    center[0],
    center[1],
    Math.min(maxZoom, Math.max(minZoom, Math.round(center[2]))),
  ]
  function* tiles() {
    const query = db.prepare(
      "SELECT zoom_level, tile_column, tile_row, tile_data FROM tiles"
    )
    try {
      while (query.step()) {
        const [z, x, tmsY, data] = query.get()
        if (
          typeof z !== "number" ||
          typeof x !== "number" ||
          typeof tmsY !== "number" ||
          !Number.isInteger(tmsY) ||
          !(data instanceof Uint8Array)
        ) {
          throw new MBTilesError("invalid")
        }
        const image = rasterFormat(data)
        if (raster ? image !== format : image !== undefined)
          throw new MBTilesError("unsupported")
        const compressed = data[0] === 0x1f && data[1] === 0x8b
        yield {
          z,
          x,
          y: 2 ** z - 1 - tmsY,
          data: raster || compressed ? data : gzipSync(data, { level: 3 }),
        }
      }
    } finally {
      query.free()
    }
  }
  try {
    const output = await encodePMTiles(tiles(), {
      tileType: supported[format],
      tileCompression: raster ? "none" : "gzip",
      internalCompression: "gzip",
      metadata: headers,
      bounds,
      center: initial,
      maxTiles: maximumTiles,
    })
    return { output, format, minZoom, maxZoom, tiles: count }
  } catch (error) {
    if (error instanceof RangeError && error.message.includes("limit exceeded"))
      throw new ArchiveLimitError()
    throw error
  }
}
