import { feature } from "topojson-client"
import atlas from "world-atlas/land-110m.json"
import type { FeatureCollection, MultiPolygon } from "geojson"

type Position = [longitude: number, latitude: number]
type Ring = Position[]

function unwrap(ring: Ring, reference: number): Ring {
  return ring.map(([longitude, latitude]) => {
    reference = longitude + 360 * Math.round((reference - longitude) / 360)
    return [reference, latitude]
  })
}

function clipSide(points: Ring, edge: number, direction: number): Ring {
  const result: Ring = []
  let previous = points.at(-1)!
  for (const current of points) {
    const inside = (current[0] - edge) * direction >= 0
    const previousInside = (previous[0] - edge) * direction >= 0
    if (inside !== previousInside) {
      const fraction = (edge - previous[0]) / (current[0] - previous[0])
      result.push([edge, previous[1] + fraction * (current[1] - previous[1])])
    }
    if (inside) result.push(current)
    previous = current
  }
  return result
}

function clipRing(ring: Ring, west: number, east: number): Ring | null {
  const inside = clipSide(clipSide(ring, west, 1), east, -1)
  if (!inside.some(([x]) => x > west && x < east)) return null
  const shift = west + 180
  const translated = inside.map(([x, y]): Position => [x - shift, y])
  translated.push(translated[0]!)
  return translated
}

function cutAtDateline([outer, ...holes]: Ring[]): Ring[][] {
  if (
    !outer!.some(
      ([x], index) => index > 0 && Math.abs(x - outer![index - 1]![0]) > 180
    )
  ) {
    return [[outer!, ...holes]]
  }

  const continuous = unwrap(outer!, outer![0]![0])
  const first = continuous[0]!
  const last = continuous.at(-1)!
  const boundary = continuous.slice(0, -1)
  if (Math.abs(last[0] - first[0]) >= 360) {
    // Close the Antarctic coastline along the pole.
    const pole = first[1] < 0 ? -90 : 90
    boundary.push(last, [last[0], pole], [first[0], pole])
  }
  const longitudes = boundary.map(([x]) => x)
  const west = Math.min(...longitudes)
  const east = Math.max(...longitudes)
  const cutHoles = holes.map((ring) =>
    unwrap(ring.slice(0, -1), (west + east) / 2)
  )
  const polygons: Ring[][] = []
  for (
    let world = Math.floor((west + 180) / 360);
    world <= Math.floor((east + 180) / 360);
    world++
  ) {
    const left = world * 360 - 180
    const right = left + 360
    const outline = clipRing(boundary, left, right)
    if (!outline) continue
    polygons.push([
      outline,
      ...cutHoles.flatMap((ring) => {
        const hole = clipRing(ring, left, right)
        return hole ? [hole] : []
      }),
    ])
  }
  return polygons
}

const land = feature(
  atlas as unknown as Parameters<typeof feature>[0],
  "land"
) as unknown as FeatureCollection<MultiPolygon>

export const worldLand: FeatureCollection<MultiPolygon> = {
  type: "FeatureCollection",
  features: land.features.map(({ geometry, ...entry }) => ({
    ...entry,
    geometry: {
      type: "MultiPolygon",
      coordinates: (geometry.coordinates as Ring[][]).flatMap(cutAtDateline),
    },
  })),
}
