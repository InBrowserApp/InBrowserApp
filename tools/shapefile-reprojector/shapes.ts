type Coordinate = [number, number]
type Bounds = [number, number, number, number]
type Transform = (x: number, y: number) => Coordinate

const headerSize = 100
const points = new Set([1, 11, 21])
const multipoints = new Set([8, 18, 28])
const paths = new Set([3, 5, 13, 15, 23, 25, 31])
const elevated = new Set([11, 13, 15, 18, 31])
const measured = new Set([21, 23, 25, 28])

export class ShapefileError extends Error {
  constructor() {
    super("Invalid Shapefile")
  }
}

function emptyBounds(): Bounds {
  return [Infinity, Infinity, -Infinity, -Infinity]
}

function include(bounds: Bounds, x: number, y: number) {
  bounds[0] = Math.min(bounds[0], x)
  bounds[1] = Math.min(bounds[1], y)
  bounds[2] = Math.max(bounds[2], x)
  bounds[3] = Math.max(bounds[3], y)
}

function writeBounds(view: DataView, start: number, bounds: Bounds) {
  bounds.forEach((value, index) =>
    view.setFloat64(start + index * 8, Number.isFinite(value) ? value : 0, true)
  )
}

function range(view: DataView, type: number, start: number, end: number) {
  if (points.has(type)) return { count: 1, offset: start + 4 }
  if (multipoints.has(type) && end - start >= 40)
    return { count: view.getInt32(start + 36, true), offset: start + 40 }
  if (paths.has(type) && end - start >= 44) {
    const parts = view.getInt32(start + 36, true)
    const count = view.getInt32(start + 40, true)
    const offset = start + 44 + parts * (type === 31 ? 8 : 4)
    if (
      parts < 0 ||
      count < 0 ||
      (parts === 0) !== (count === 0) ||
      offset > end
    )
      throw new ShapefileError()
    let previous = -1
    for (let index = 0; index < parts; index++) {
      const first = view.getInt32(start + 44 + index * 4, true)
      if ((index === 0 && first !== 0) || first <= previous || first >= count) {
        throw new ShapefileError()
      }
      previous = first
    }
    return { count, offset }
  }
  throw new ShapefileError()
}

export function reprojectShapes(
  input: Uint8Array<ArrayBuffer>,
  transform: Transform
) {
  if (input.byteLength < headerSize) throw new ShapefileError()
  const shp = input.slice()
  const view = new DataView(shp.buffer)
  const fileSize = view.getInt32(24) * 2
  const shapeType = view.getInt32(32, true)
  if (
    view.getInt32(0) !== 9994 ||
    view.getInt32(28, true) !== 1000 ||
    fileSize < headerSize ||
    fileSize !== shp.byteLength ||
    (shapeType !== 0 &&
      !points.has(shapeType) &&
      !multipoints.has(shapeType) &&
      !paths.has(shapeType))
  )
    throw new ShapefileError()

  const index: number[] = []
  const fileBounds = emptyBounds()
  let offset = headerSize
  while (offset < fileSize) {
    if (offset + 12 > fileSize) throw new ShapefileError()
    const size = view.getInt32(offset + 4)
    const start = offset + 8
    const end = start + size * 2
    if (size < 2 || end > fileSize) throw new ShapefileError()
    index.push(offset / 2, size)
    const type = view.getInt32(start, true)
    if (type !== 0) {
      if (type !== shapeType) throw new ShapefileError()
      const { count, offset: xy } = range(view, type, start, end)
      const ordinateBytes = points.has(type) ? 8 : 16 + count * 8
      const zBytes = elevated.has(type) ? ordinateBytes : 0
      const rest = end - xy - count * 16 - zBytes
      if (
        count < 0 ||
        (rest !== 0 &&
          (!(elevated.has(type) || measured.has(type)) ||
            rest !== ordinateBytes))
      ) {
        throw new ShapefileError()
      }
      const recordBounds = emptyBounds()
      for (let i = 0; i < count; i++) {
        const location = xy + i * 16
        const [x, y] = transform(
          view.getFloat64(location, true),
          view.getFloat64(location + 8, true)
        )
        view.setFloat64(location, x, true)
        view.setFloat64(location + 8, y, true)
        include(recordBounds, x, y)
        include(fileBounds, x, y)
      }
      if (!points.has(type)) writeBounds(view, start + 4, recordBounds)
    }
    offset = end
  }

  writeBounds(view, 36, fileBounds)
  const shx = new Uint8Array(headerSize + index.length * 4)
  shx.set(shp.subarray(0, headerSize))
  const shxView = new DataView(shx.buffer)
  shxView.setInt32(24, shx.byteLength / 2)
  index.forEach((value, number) =>
    shxView.setInt32(headerSize + number * 4, value)
  )
  return { shp, shx }
}
