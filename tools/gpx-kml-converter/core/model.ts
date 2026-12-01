import type { GpxPoint } from "@workspace/geospatial/gpx"

export type Point = GpxPoint & { time?: string }
export type Segment = Point[]
export type Item = {
  kind: "waypoint" | "route" | "track"
  name: string
  segments: Segment[]
}

const decimal = new Intl.NumberFormat("en", {
  useGrouping: false,
  maximumFractionDigits: 20,
})

export const formatCoordinate = (value: number) => decimal.format(value)
