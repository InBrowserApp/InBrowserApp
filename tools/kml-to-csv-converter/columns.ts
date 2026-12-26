export const pointTypes = ["point", "line", "outer", "inner", "track"] as const
export type PointType = (typeof pointTypes)[number]
export type PointRow = {
  name: string
  folder: string
  placemark: number
  part: number
  ring?: number
  type: PointType
  vertex: number
  latitude: number
  longitude: number
  altitude?: number
  time?: string
}
export const columns = [
  { key: "name", header: "name" },
  { key: "latitude", header: "latitude" },
  { key: "longitude", header: "longitude" },
  { key: "type", header: "type" },
  { key: "altitude", header: "altitude_m" },
  { key: "placemark", header: "placemark" },
  { key: "part", header: "part" },
  { key: "ring", header: "ring" },
  { key: "vertex", header: "vertex" },
  { key: "folder", header: "folder" },
  { key: "time", header: "time" },
] as const satisfies readonly { key: keyof PointRow; header: string }[]
