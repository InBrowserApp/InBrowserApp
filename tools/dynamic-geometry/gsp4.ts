import type { Kind, Shape } from "./core/model"
import type { Page } from "./document"
import { curveKinds, fitPagePoints, lineKinds, pointKinds } from "./legacy-page"

const chunk = {
  document: 900,
  pageStart: 1000,
  pageEnd: 1001,
  pageName: 1100,
  objectStart: 2000,
  references: 2002,
  parameters: 2003,
  objectEnd: 2007,
  coordinates: 2201,
} as const

type RecordData = {
  header: DataView
  refs?: number[]
  parameters?: DataView
  coordinates?: DataView
}

function readReferences(payload: DataView) {
  if (payload.byteLength < 4)
    throw new Error("Invalid or unsupported GSP4 sketch")
  const count = payload.getUint32(0, true)
  if (payload.byteLength !== 4 + count * 4)
    throw new Error("Invalid or unsupported GSP4 sketch")
  return Array.from({ length: count }, (_, index) =>
    payload.getUint32(4 + index * 4, true)
  )
}

function convert(
  record: RecordData,
  id: number,
  objects: Map<number, Shape>
): Shape | undefined {
  const { header, refs = [], coordinates, parameters } = record
  if (header.byteLength < 16) return
  const code = header.getUint16(0, true)
  const category = header.getUint16(6, true)
  const subtype = header.getUint16(8, true)
  const color =
    "#" +
    [12, 13, 14]
      .map((index) => header.getUint8(index).toString(16).padStart(2, "0"))
      .join("")
  const create = (kind: Kind, fields: Partial<Shape> = {}): Shape => ({
    id,
    kind,
    refs,
    color,
    ...fields,
  })
  const hasRefs = (kinds: Set<Kind>, count: number) =>
    refs.length === count &&
    refs.every((ref) => {
      const object = objects.get(ref)
      return object && kinds.has(object.kind)
    })

  // The code, category and subtype are checked together. Different operations
  // can share a code, and unsupported objects must not be reinterpreted.
  if (
    code === 0 &&
    category === 1 &&
    subtype === 4 &&
    coordinates?.byteLength === 16
  ) {
    const x = coordinates.getFloat64(0, true)
    const y = coordinates.getFloat64(8, true)
    if (Number.isFinite(x) && Number.isFinite(y))
      return create("point", { position: { x, y } })
  }
  if (code === 1 && category === 1 && subtype === 11 && refs.length === 1) {
    const segment = objects.get(refs[0]!)
    if (segment?.kind === "segment")
      return create("midpoint", { refs: segment.refs })
  }
  if (code === 2 && category === 2 && subtype === 14 && hasRefs(pointKinds, 2))
    return create("segment")
  if (code === 3 && category === 3 && subtype === 28 && hasRefs(pointKinds, 2))
    return create("circle")
  if (code === 5 && category === 2 && subtype === 47 && hasRefs(pointKinds, 2))
    return create("line")
  if (code === 6 && category === 2 && subtype === 46 && refs.length === 2) {
    const [point, line] = refs.map((ref) => objects.get(ref))
    if (point && line && pointKinds.has(point.kind) && lineKinds.has(line.kind))
      return create("parallel")
  }
  if (
    code === 8 &&
    category === 4 &&
    subtype === 52 &&
    refs.length >= 3 &&
    hasRefs(pointKinds, refs.length)
  ) {
    return create("polygon")
  }
  if (code === 9 && category === 1 && subtype === 45 && hasRefs(lineKinds, 2))
    return create("intersection")

  if (
    code === 15 &&
    category === 1 &&
    subtype === 10 &&
    hasRefs(curveKinds, 1) &&
    parameters
  ) {
    const path = objects.get(refs[0]!)!
    const onCircle = path.kind === "circle"
    if (
      parameters.byteLength === (onCircle ? 20 : 12) &&
      parameters.getUint16(0, true) === 15
    ) {
      const value = parameters.getFloat64(4, true)
      const parameter = onCircle
        ? Math.atan2(parameters.getFloat64(12, true), value)
        : value
      if (Number.isFinite(parameter)) return create("onCurve", { parameter })
    }
  }
  return undefined
}

export function readGsp4(buffer: ArrayBuffer): {
  pages: Page[]
  skipped: number
} {
  const view = new DataView(buffer)
  if (
    view.byteLength < 12 ||
    view.getUint32(0) !== 0x47535034 ||
    view.getUint32(8, true) !== chunk.document
  )
    throw new Error("Invalid or unsupported GSP4 sketch")

  const pages: Page[] = []
  let objects: Map<number, Shape> | undefined
  let pending: RecordData | undefined
  let name = ""
  let index = 0
  let skipped = 0
  let offset = 4
  while (offset < view.byteLength) {
    if (offset + 8 > view.byteLength)
      throw new Error("Invalid or unsupported GSP4 sketch")
    const size = view.getUint32(offset, true)
    const type = view.getUint32(offset + 4, true)
    offset += 8
    if (size > view.byteLength - offset)
      throw new Error("Invalid or unsupported GSP4 sketch")
    const payload = new DataView(buffer, offset, size)
    offset += size
    if (type === chunk.pageStart) {
      if (objects) throw new Error("Invalid or unsupported GSP4 sketch")
      objects = new Map()
      pending = undefined
      name = ""
      index = 0
    }
    if (!objects) continue
    if (type === chunk.pageName) {
      const bytes = new Uint8Array(buffer, payload.byteOffset, size)
      name = new TextDecoder("windows-1252")
        .decode(bytes)
        .replace(/\0.*$/, "")
        .trim()
    }
    if (type === chunk.objectStart) {
      if (pending) throw new Error("Invalid or unsupported GSP4 sketch")
      pending = { header: payload }
    }
    if (pending) {
      if (type === chunk.references) pending.refs = readReferences(payload)
      if (type === chunk.parameters) pending.parameters = payload
      if (type === chunk.coordinates) pending.coordinates = payload
      if (type === chunk.objectEnd) {
        const object = convert(pending, ++index, objects)
        if (object) objects.set(index, object)
        else skipped++
        pending = undefined
      }
    }
    if (type === chunk.pageEnd) {
      if (pending) throw new Error("Invalid or unsupported GSP4 sketch")
      pages.push({ name, shapes: fitPagePoints([...objects.values()]) })
      objects = undefined
    }
  }
  if (objects || !pages.some((page) => page.shapes.length))
    throw new Error("Invalid or unsupported GSP4 sketch")
  return { pages, skipped }
}
