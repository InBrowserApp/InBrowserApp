import {
  gpxChildren,
  gpxDistanceBetween as distance,
  readGpxPosition,
  type GpxPoint,
} from "@workspace/geospatial/gpx"
import { parseXml } from "@workspace/geospatial/xml"
import type { Feature } from "geojson"

export type Track = GpxPoint[][]

export function readTracks(text: string) {
  const root = parseXml(text, "gpx").documentElement
  return gpxChildren(root, "trk")
    .map((track) =>
      gpxChildren(track, "trkseg")
        .map((segment) =>
          gpxChildren(segment, "trkpt").map((element) => {
            const { lat, lon } = readGpxPosition(element)
            return { lat, lon }
          })
        )
        .filter((segment) => segment.length)
    )
    .filter((track) => track.some((segment) => segment.length > 1))
}

export function redact(track: Track, radius: number, extra?: GpxPoint) {
  const start = track[0]![0]!
  const end = track.at(-1)!.at(-1)!
  const centers = [start]
  if (distance(start, end) > 0) centers.push(end)
  if (extra) centers.push(extra)
  const segments: Track = []
  let hidden = 0
  let kept = 0
  for (const segment of track) {
    let run: GpxPoint[] = []
    function finish() {
      if (run.some((point) => distance(point, run[0]!) > 0)) {
        segments.push(run)
        kept += run.length
      } else hidden += run.length
      run = []
    }
    let previous: number[] = []
    for (const point of segment) {
      const distances = centers.map((center) => distance(point, center))
      if (distances.some((d) => d <= radius)) {
        finish()
        hidden++
        continue
      }
      const last = run.at(-1)
      if (last) {
        // A crossing requires at least (d1 - radius) + (d2 - radius)
        // metres of travel. Break uncertain edges instead of guessing a cut.
        const length = distance(last, point)
        if (
          distances.some(
            (d, i) => d + previous[i]! <= length + 2 * radius + 1e-6
          )
        )
          finish()
      }
      run.push(point)
      previous = distances
    }
    finish()
  }
  return { centers, segments, hidden, kept }
}

function near(lon: number, reference: number) {
  return lon + 360 * Math.round((reference - lon) / 360)
}

export function mapFeatures(
  track: Track,
  centers: GpxPoint[],
  radius: number
): Feature[] {
  if (!track.length) return []
  const anchor = track[0]![0]!.lon
  const lines = track.map((segment) => {
    let reference = anchor
    return segment.map(({ lon, lat }) => {
      reference = near(lon, reference)
      return [reference, lat]
    })
  })
  const features: Feature[] = [
    {
      type: "Feature",
      properties: null,
      geometry: { type: "MultiLineString", coordinates: lines },
    },
  ]
  const radians = Math.PI / 180
  const angle = radius / 6371008.8
  for (const center of centers) {
    const lat = center.lat * radians
    const ring = Array.from({ length: 72 }, (_, i) => {
      const bearing = i * 5 * radians
      const y = Math.asin(
        Math.sin(lat) * Math.cos(angle) +
          Math.cos(lat) * Math.sin(angle) * Math.cos(bearing)
      )
      const x = Math.atan2(
        Math.sin(bearing) * Math.sin(angle) * Math.cos(lat),
        Math.cos(angle) - Math.sin(lat) * Math.sin(y)
      )
      return [near(center.lon, anchor) + x / radians, y / radians]
    })
    ring.push(ring[0]!)
    features.push({
      type: "Feature",
      properties: null,
      geometry: { type: "Polygon", coordinates: [ring] },
    })
  }
  return features
}
