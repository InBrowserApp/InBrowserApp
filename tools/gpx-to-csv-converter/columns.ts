export const pointTypes = ["trackpoint", "routepoint", "waypoint"] as const
export type PointType = (typeof pointTypes)[number]
export type PointGroup = {
  track?: number
  trackName?: string
  segment?: number
  route?: number
  routeName?: string
}

export type PointRow = PointGroup & {
  type: PointType
  latitude: number
  longitude: number
  elevation?: number
  time?: string
  name?: string
  pointIndex: number
}

export const columns = [
  { key: "type", header: "point_type" },
  { key: "latitude", header: "latitude" },
  { key: "longitude", header: "longitude" },
  { key: "elevation", header: "elevation_m" },
  { key: "time", header: "time" },
  { key: "name", header: "point_name" },
  { key: "track", header: "track" },
  { key: "trackName", header: "track_name" },
  { key: "segment", header: "segment" },
  { key: "route", header: "route" },
  { key: "routeName", header: "route_name" },
  { key: "pointIndex", header: "point_index" },
] as const satisfies readonly { key: keyof PointRow; header: string }[]
