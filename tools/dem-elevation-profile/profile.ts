import { resolveCrs } from "@workspace/geospatial/crs"
import { greatCircleDistance } from "@workspace/geospatial/distance"
import type { inspectRaster, northUpGrid } from "@workspace/geospatial/geotiff"

type Image = Awaited<ReturnType<typeof inspectRaster>>["image"]
type Grid = NonNullable<ReturnType<typeof northUpGrid>>
export type Pixel = readonly [column: number, row: number]
export type Transect = readonly [start: Pixel, end: Pixel]
export type ProfileSample = { distance: number; elevation: number | null }

export function distanceFactor(keys: ReturnType<Image["getGeoKeys"]>) {
  if (!keys) return undefined
  if (keys.GTModelTypeGeoKey === 1 || keys.ProjectedCSTypeGeoKey) {
    switch (keys.ProjLinearUnitsGeoKey) {
      case 9001:
        return 1
      case 9002:
        return 0.3048
      case 9003:
        return 1200 / 3937
      case 32767: {
        const size = keys.ProjLinearUnitSizeGeoKey
        return size && size > 0 && Number.isFinite(size) ? size : undefined
      }
      case undefined: {
        const crs = embeddedCrs(keys.ProjectedCSTypeGeoKey)
        if (crs && !crs.geographic) {
          const definition = crs.definition as typeof crs.definition & {
            to_meter?: number
          }
          return definition.to_meter ?? 1
        }
      }
    }
    return undefined
  }
  if (
    (keys.GTModelTypeGeoKey === undefined || keys.GTModelTypeGeoKey === 2) &&
    keys.GeographicTypeGeoKey &&
    (keys.GeogAngularUnitsGeoKey === 9102 ||
      (keys.GeogAngularUnitsGeoKey === undefined &&
        embeddedCrs(keys.GeographicTypeGeoKey)?.geographic))
  ) {
    return null
  }
}

function embeddedCrs(code: number | undefined) {
  if (!code) return undefined
  try {
    return resolveCrs(`EPSG:${code}`)
  } catch {
    return undefined
  }
}

export async function sampleLine(
  image: Image,
  grid: Grid,
  factor: number | null,
  [start, end]: Transect,
  {
    noData,
    scale,
    offset,
    mask,
  }: { noData: number | null; scale: number; offset: number; mask?: Image },
  signal: AbortSignal
): Promise<ProfileSample[]> {
  const dc = end[0] - start[0]
  const dr = end[1] - start[1]
  const intervals = Math.min(2048, Math.max(Math.abs(dc), Math.abs(dr)))
  const tileWidth = image.getTileWidth()
  const tileHeight = image.getTileHeight()
  const position = (col: number, row: number) => ({
    lon: grid.west + (col + 0.5) * grid.pixelWidth,
    lat: grid.north - (row + 0.5) * grid.pixelHeight,
  })
  const projectedLength = Math.hypot(
    dc * grid.pixelWidth,
    dr * grid.pixelHeight
  )
  let previous = position(...start)
  let length = 0
  const samples = Array.from({ length: intervals + 1 }, (_, index) => {
    const progress = intervals ? index / intervals : 0
    const x = start[0] + dc * progress
    const y = start[1] + dr * progress
    const current = position(x, y)
    length =
      factor === null
        ? length + greatCircleDistance(previous, current)
        : factor * projectedLength * progress
    previous = current
    return {
      col: Math.round(x),
      row: Math.round(y),
      distance: length,
      elevation: null as number | null,
    }
  })

  for (let first = 0; first < samples.length;) {
    const start = samples[first]!
    const tileX = Math.floor(start.col / tileWidth)
    const tileY = Math.floor(start.row / tileHeight)
    let last = first
    while (last + 1 < samples.length) {
      const next = samples[last + 1]!
      if (
        Math.floor(next.col / tileWidth) !== tileX ||
        Math.floor(next.row / tileHeight) !== tileY ||
        (Math.abs(start.col - next.col) + 1) *
          (Math.abs(start.row - next.row) + 1) >
          256 * 1024
      )
        break
      last++
    }

    const end = samples[last]!
    const left = Math.min(start.col, end.col)
    const top = Math.min(start.row, end.row)
    const right = Math.max(start.col, end.col) + 1
    const bottom = Math.max(start.row, end.row) + 1
    const width = right - left
    const options = {
      window: [left, top, right, bottom] as [number, number, number, number],
      samples: [0],
      interleave: true as const,
      signal,
    }
    const data = await image.readRasters(options)
    const validity = await mask?.readRasters({ ...options, samples: [0] })
    const missing =
      data instanceof Float32Array && noData !== null
        ? Math.fround(noData)
        : noData
    for (let index = first; index <= last; index++) {
      const sample = samples[index]!
      const indexInWindow = (sample.row - top) * width + sample.col - left
      const value = data[indexInWindow]!
      if (
        validity?.[indexInWindow] !== 0 &&
        Number.isFinite(value) &&
        value !== missing
      ) {
        const elevation = value * scale + offset
        if (Number.isFinite(elevation)) sample.elevation = elevation
      }
    }
    first = last + 1
  }
  return samples.map(({ distance, elevation }) => ({ distance, elevation }))
}
