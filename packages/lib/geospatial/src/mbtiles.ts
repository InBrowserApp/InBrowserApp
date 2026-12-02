import { VectorTile } from "@mapbox/vector-tile"
import { gunzipSync } from "fflate"
import { PbfReader } from "pbf"
import {
  tileBounds,
  tileCenter,
  vectorLayerIds,
  type TileArchiveDetails,
  type TileBounds,
  type TileFormat,
  type TileOpenError,
} from "./tile-archive"
import type { Database } from "sql.js"

export class MBTilesError extends Error {
  constructor(readonly kind: TileOpenError) {
    super(kind)
  }
}

function numberList(value: string | undefined) {
  return (
    value?.split(",").map((part) => (part.trim() ? Number(part) : NaN)) ?? []
  )
}

export function metadataBounds(metadata: ReadonlyMap<string, string>) {
  return tileBounds(numberList(metadata.get("bounds")))
}

export function isMvtFormat(format?: string) {
  return [
    "pbf",
    "mvt",
    "application/vnd.mapbox-vector-tile",
    "application/x-protobuf",
  ].includes(format?.trim().toLowerCase() ?? "")
}

function lowestZoomBounds(db: Database, zoom: number): TileBounds | undefined {
  const [left, right, bottom, top] =
    db.exec(
      "SELECT MIN(tile_column), MAX(tile_column), MIN(tile_row), MAX(tile_row) FROM tiles WHERE zoom_level = ?",
      [zoom]
    )[0]?.values[0] ?? []
  if ([left, right, bottom, top].some((value) => typeof value !== "number"))
    return
  const span = 2 ** zoom
  const lon = (value: number) => (value / span) * 360 - 180
  const lat = (value: number) =>
    (Math.atan(Math.sinh(Math.PI * ((2 * value) / span - 1))) * 180) / Math.PI
  return tileBounds([
    lon(Number(left)),
    lat(Number(bottom)),
    lon(Number(right) + 1),
    lat(Number(top) + 1),
  ])
}

function uncompressTile(data: Uint8Array) {
  return data[0] === 0x1f && data[1] === 0x8b ? gunzipSync(data) : data
}

function vectorLayersOf(data: Uint8Array) {
  try {
    return Object.keys(
      new VectorTile(new PbfReader(uncompressTile(data))).layers
    )
  } catch {
    return []
  }
}

export function rasterFormat(
  data: Uint8Array
): Exclude<TileFormat, "MVT" | "MLT"> | undefined {
  if (
    data[0] === 0x89 &&
    data[1] === 0x50 &&
    data[2] === 0x4e &&
    data[3] === 0x47
  )
    return "PNG"
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return "JPEG"
  const fourcc = (offset: number) =>
    String.fromCharCode(...data.subarray(offset, offset + 4))
  if (fourcc(0) === "RIFF" && fourcc(8) === "WEBP") return "WebP"
  if (fourcc(4) !== "ftyp") return undefined
  const size = new DataView(data.buffer, data.byteOffset).getUint32(0)
  const avifBrand = (offset: number) =>
    ["avif", "avis"].includes(fourcc(offset))
  if (avifBrand(8)) return "AVIF"
  for (
    let offset = 16;
    offset + 4 <= Math.min(size, data.length);
    offset += 4
  ) {
    if (avifBrand(offset)) return "AVIF"
  }
  return undefined
}

function metadataLayers(value?: string) {
  if (!value) return []
  try {
    return vectorLayerIds(JSON.parse(value))
  } catch {
    return []
  }
}

function sampledLayers(db: Database, minZoom: number, maxZoom: number) {
  const names = new Set<string>()
  // A standard MVT archive has a layer catalog. Probe overview and detail
  // tiles for older archives that omit it.
  for (const zoom of new Set([minZoom, maxZoom])) {
    const tiles =
      db.exec("SELECT tile_data FROM tiles WHERE zoom_level = ? LIMIT 16", [
        zoom,
      ])[0]?.values ?? []
    for (const [data] of tiles) {
      if (data instanceof Uint8Array)
        for (const name of vectorLayersOf(data)) names.add(name)
    }
  }
  return [...names]
}

export function readMetadata(db: Database) {
  const rows = db.exec("SELECT name, value FROM metadata")[0]?.values ?? []
  const metadata = new Map<string, string>()
  for (const [name, value] of rows) {
    if (typeof name === "string" && typeof value === "string")
      metadata.set(name, value)
  }
  return metadata
}

export function readDetails(db: Database, metadata = readMetadata(db)) {
  const first = db.exec(
    "SELECT tile_data FROM tiles ORDER BY zoom_level LIMIT 1"
  )[0]?.values[0]?.[0]
  if (first === undefined) throw new MBTilesError("empty")
  if (!(first instanceof Uint8Array)) throw new MBTilesError("invalid")
  const [minZoom, maxZoom] = db.exec(
    "SELECT MIN(zoom_level), MAX(zoom_level) FROM tiles"
  )[0]!.values[0]!
  if (
    typeof minZoom !== "number" ||
    typeof maxZoom !== "number" ||
    !Number.isInteger(minZoom) ||
    !Number.isInteger(maxZoom) ||
    minZoom < 0 ||
    maxZoom > 30
  )
    throw new MBTilesError("invalid")

  const raster = rasterFormat(first)
  const declaredVector = isMvtFormat(metadata.get("format"))
  const catalog = raster ? [] : metadataLayers(metadata.get("json"))
  const layers =
    raster || catalog.length ? catalog : sampledLayers(db, minZoom, maxZoom)
  const format = raster ?? (declaredVector || layers.length ? "MVT" : undefined)
  if (!format) throw new MBTilesError("unsupported")
  if (format === "MVT" && !layers.length) throw new MBTilesError("empty")

  return {
    name: metadata.get("name"),
    description: metadata.get("description"),
    attribution: metadata.get("attribution"),
    format,
    minZoom,
    maxZoom,
    bounds: metadataBounds(metadata) ?? lowestZoomBounds(db, minZoom),
    center: tileCenter(numberList(metadata.get("center"))),
    layers,
  } satisfies TileArchiveDetails
}

export function readTile(db: Database, zoom: number, x: number, y: number) {
  const data = db.exec(
    "SELECT tile_data FROM tiles WHERE zoom_level = ? AND tile_column = ? AND tile_row = ? LIMIT 1",
    [zoom, x, 2 ** zoom - 1 - y]
  )[0]?.values[0]?.[0]
  return data instanceof Uint8Array
    ? Uint8Array.from(uncompressTile(data)).buffer
    : undefined
}
