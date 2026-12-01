export type TileBounds = [
  west: number,
  south: number,
  east: number,
  north: number,
]
export type TileCenter = [longitude: number, latitude: number, zoom: number]
export type TileFormat = "MVT" | "MLT" | "PNG" | "JPEG" | "WebP" | "AVIF"

export type TileArchiveDetails = {
  name?: string
  description?: string
  attribution?: string
  format: TileFormat
  minZoom: number
  maxZoom: number
  bounds?: TileBounds
  center?: TileCenter
  layers: string[]
}

export type TileArchive = {
  details: TileArchiveDetails
  readTile: (
    z: number,
    x: number,
    y: number,
    signal: AbortSignal
  ) => Promise<ArrayBuffer | undefined>
  close?: () => void
}

export type TileOpenError = "invalid" | "empty" | "unsupported"

export function tileBounds(values: readonly number[]): TileBounds | undefined {
  const [west, south, east, north] = values
  if (values.length !== 4 || !values.every(Number.isFinite)) return
  if (west! < -180 || east! > 180 || south! < -90 || north! > 90) return
  if (west! >= east! || south! >= north!) return
  return [west!, south!, east!, north!]
}

export function tileCenter(values: readonly number[]): TileCenter | undefined {
  const [lon, lat, zoom] = values
  if (values.length !== 3 || !values.every(Number.isFinite)) return
  if (
    Math.abs(lon!) > 180 ||
    Math.abs(lat!) > 85.051129 ||
    zoom! < 0 ||
    zoom! > 30
  )
    return
  return [lon!, lat!, zoom!]
}

export function vectorLayerIds(metadata: unknown): string[] {
  if (
    !metadata ||
    typeof metadata !== "object" ||
    !("vector_layers" in metadata)
  )
    return []
  const layers = metadata.vector_layers
  if (!Array.isArray(layers)) return []
  const names = new Set<string>()
  for (const row of layers) {
    if (row && typeof row.id === "string" && row.id.trim()) names.add(row.id)
  }
  return [...names]
}

export function isVectorTile(format: TileFormat) {
  return format === "MVT" || format === "MLT"
}
