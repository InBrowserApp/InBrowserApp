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
  "name",
  "latitude",
  "longitude",
  "type",
  "altitude",
  "placemark",
  "part",
  "ring",
  "vertex",
  "folder",
  "time",
] as const satisfies readonly (keyof PointRow)[]
