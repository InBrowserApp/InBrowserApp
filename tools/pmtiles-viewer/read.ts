import {
  Compression,
  FileSource,
  PMTiles,
  TileType,
  tileIdToZxy,
  type Header,
} from "pmtiles"
import {
  isVectorTile,
  tileBounds,
  tileCenter,
  vectorLayerIds,
  type TileArchive,
  type TileFormat,
  type TileOpenError,
} from "@workspace/geospatial/tile-archive"

const formats = new Map<TileType, TileFormat>([
  [TileType.Mvt, "MVT"],
  [TileType.Mlt, "MLT"],
  [TileType.Png, "PNG"],
  [TileType.Jpeg, "JPEG"],
  [TileType.Webp, "WebP"],
  [TileType.Avif, "AVIF"],
])

class UnsupportedCompression extends Error {}

function supported(compression: Compression) {
  return (
    compression === Compression.None ||
    compression === Compression.Unknown ||
    compression === Compression.Gzip
  )
}

class V3FileSource extends FileSource {
  override async getBytes(offset: number, length: number) {
    const range = await super.getBytes(offset, length)
    if (offset === 0) {
      const header = new Uint8Array(range.data)
      const magic = new TextDecoder().decode(header.subarray(0, 7))
      if (header.length < 127 || magic !== "PMTiles" || header[7] !== 3)
        throw new Error("Expected a PMTiles v3 header")
      if (!supported(header[97]!)) throw new UnsupportedCompression()
    }
    return range
  }
}

function sectionsFit(header: Header, size: number) {
  const sections = [
    [header.rootDirectoryOffset, header.rootDirectoryLength],
    [header.jsonMetadataOffset, header.jsonMetadataLength],
    [header.leafDirectoryOffset, header.leafDirectoryLength ?? 0],
    [header.tileDataOffset, header.tileDataLength ?? 0],
  ] as const
  return sections.every(([offset, length]) => offset + length <= size)
}

async function edgeTileId(
  archive: PMTiles,
  header: Header,
  fromEnd: boolean,
  signal?: AbortSignal
) {
  let offset = header.rootDirectoryOffset
  let length = header.rootDirectoryLength
  // Match the PMTiles reader's directory-depth limit when following leaf pointers.
  for (let depth = 0; depth <= 3; depth++) {
    signal?.throwIfAborted()
    const directory = await archive.cache.getDirectory(
      archive.source,
      offset,
      length,
      header,
      signal
    )
    const entry = fromEnd ? directory.at(-1) : directory[0]
    if (!entry) return undefined
    if (entry.runLength) return entry.tileId
    offset = header.leafDirectoryOffset + entry.offset
    length = entry.length
  }
  return undefined
}

async function probeMltLayers(
  archive: PMTiles,
  header: Header,
  signal?: AbortSignal
) {
  const ids = await Promise.all([
    edgeTileId(archive, header, false, signal),
    edgeTileId(archive, header, true, signal),
  ])
  const { decodeTile } = await import("@maplibre/mlt")
  const names = new Set<string>()
  for (const id of new Set(ids)) {
    if (id === undefined) continue
    const [z, x, y] = tileIdToZxy(id)
    const tile = await archive.getZxy(z, x, y, signal)
    if (!tile) continue
    for (const layer of decodeTile(new Uint8Array(tile.data)))
      names.add(layer.name)
  }
  return [...names]
}

export async function openPMTiles(
  file: File,
  signal?: AbortSignal
): Promise<TileArchive | TileOpenError> {
  const archive = new PMTiles(new V3FileSource(file))
  try {
    const header = await archive.getHeader()
    signal?.throwIfAborted()
    const format = formats.get(header.tileType)
    if (!format || !supported(header.tileCompression)) return "unsupported"
    if (
      !sectionsFit(header, file.size) ||
      header.minZoom > header.maxZoom ||
      header.maxZoom > 26
    )
      return "invalid"
    if (!header.tileDataLength) return "empty"
    const metadata = await archive.getMetadata()
    signal?.throwIfAborted()
    if (!metadata || typeof metadata !== "object" || Array.isArray(metadata))
      return "invalid"
    const fields = metadata as Record<string, unknown>
    const layers = isVectorTile(format) ? vectorLayerIds(metadata) : []
    if (format === "MLT" && !layers.length)
      layers.push(...(await probeMltLayers(archive, header, signal)))
    if (isVectorTile(format) && !layers.length) return "empty"

    return {
      details: {
        name: typeof fields.name === "string" ? fields.name : undefined,
        description:
          typeof fields.description === "string"
            ? fields.description
            : undefined,
        attribution:
          typeof fields.attribution === "string"
            ? fields.attribution
            : undefined,
        format,
        minZoom: header.minZoom,
        maxZoom: header.maxZoom,
        bounds: tileBounds([
          header.minLon,
          header.minLat,
          header.maxLon,
          header.maxLat,
        ]),
        center: tileCenter([
          header.centerLon,
          header.centerLat,
          header.centerZoom,
        ]),
        layers,
      },
      async readTile(z, x, y, signal) {
        return (await archive.getZxy(z, x, y, signal))?.data
      },
    }
  } catch (error) {
    return error instanceof UnsupportedCompression ? "unsupported" : "invalid"
  }
}
