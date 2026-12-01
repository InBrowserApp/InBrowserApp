import type { Kind, Shape } from "./core/model"
import type { Page } from "./document"
import { fitLegacyPage } from "./legacy-page"

const chunk = {
  document: 900,
  pageStart: 1000,
  pageEnd: 1001,
  pageName: 1100,
  objectStart: 2000,
  references: 2002,
  parameters: 2003,
  label: 2005,
  objectEnd: 2007,
  coordinates: 2201,
  measurePlacement: 2307,
} as const

type Imported = { shape: Shape; category: number }

type RecordData = {
  header: DataView
  refs?: number[]
  parameters?: DataView
  coordinates?: DataView
  label?: string
  measurePosition?: Shape["position"]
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

function readLabel(payload: DataView) {
  if (payload.byteLength < 24) return
  const length = payload.getUint16(22, true)
  if (!length || length > payload.byteLength - 24) return
  const bytes = new Uint8Array(payload.buffer, payload.byteOffset + 24, length)
  return new TextDecoder("windows-1252").decode(bytes).split("\0")[0]?.trim()
}

function convert(
  record: RecordData,
  id: number,
  objects: Map<number, Imported>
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
    label: record.label,
    hidden: (header.getUint16(2, true) & 1) !== 0,
    ...fields,
  })
  const hasRefs = (categories: number[], count: number) =>
    refs.length === count &&
    refs.every((ref) => {
      const object = objects.get(ref)
      return object && categories.includes(object.category)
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
    const segment = objects.get(refs[0]!)?.shape
    if (segment?.kind === "segment")
      return create("midpoint", { refs: segment.refs })
  }
  if (code === 2 && category === 2 && subtype === 14 && hasRefs([1], 2))
    return create("segment")
  if (code === 3 && category === 3 && subtype === 28 && hasRefs([1], 2))
    return create("circle")
  if (code === 63 && category === 2 && subtype === 12 && hasRefs([1], 2))
    return create("line")
  if (code === 64 && category === 2 && subtype === 13 && hasRefs([1], 2))
    return create("ray")

  const [first, second] = refs.map((ref) => objects.get(ref))
  const pointAndLine =
    refs.length === 2 && first?.category === 1 && second?.category === 2
  if (code === 5 && category === 2 && subtype === 47 && pointAndLine)
    return create("perpendicular")
  if (code === 6 && category === 2 && subtype === 46 && pointAndLine)
    return create("parallel")
  if (code === 34 && category === 1 && subtype === 4 && pointAndLine)
    return create("reflect")
  if (
    code === 8 &&
    category === 4 &&
    subtype === 52 &&
    refs.length >= 3 &&
    hasRefs([1], refs.length)
  ) {
    return create("polygon")
  }
  if (code === 81 && category === 12 && subtype === 67 && hasRefs([1], 3))
    return create("arc")
  if (code === 9 && category === 1 && subtype === 45 && hasRefs([2], 2))
    return create("intersection")

  // GSP4 keeps each line-circle branch as its own dependent object.
  if (
    (code === 11 || code === 12) &&
    category === 1 &&
    subtype === 45 &&
    hasRefs([2, 3], 2) &&
    first?.category !== second?.category
  ) {
    return create("intersection", { parameter: code === 11 ? 0 : 1 })
  }

  if (
    code === 15 &&
    category === 1 &&
    subtype === 10 &&
    hasRefs([2, 3, 12], 1) &&
    parameters
  ) {
    const path = objects.get(refs[0]!)!
    const onCircle = path.category === 3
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
  if (
    code === 21 &&
    category === 1 &&
    subtype === 4 &&
    hasRefs([1], 1) &&
    parameters?.byteLength === 52 &&
    parameters.getUint16(0, true) === 21
  ) {
    const x = parameters.getFloat64(4, true)
    const y = parameters.getFloat64(12, true)
    const magnitude = parameters.getFloat64(32, true)
    if (Number.isFinite(magnitude) && Math.abs(Math.hypot(x, y) - 1) < 1e-8)
      return create("translate", {
        position: { x: y * magnitude, y: x * magnitude },
      })
  }

  const position = record.measurePosition
  if (code === 36 && category === 7 && subtype === 48 && hasRefs([2], 1))
    return create("length", { position })
  if (code === 42 && category === 7 && subtype === 50 && hasRefs([4], 1))
    return create("area", { position })
  if (code === 47 && category === 7 && subtype === 51 && hasRefs([2], 2))
    return create("lengthRatio", { position })
  if (
    category === 4 &&
    subtype === 52 &&
    first?.category === 4 &&
    second?.category === 1
  ) {
    if (
      code === 31 &&
      refs.length === 4 &&
      refs.slice(2).every((id) => objects.get(id)?.category === 2)
    )
      return create("dilate")
    if (
      code === 33 &&
      refs.length === 3 &&
      objects.get(refs[2]!)?.category === 7
    )
      return create("dilate")
  }
  if (
    code === 27 &&
    refs.length === 2 &&
    parameters &&
    (parameters.byteLength === 32 || parameters.byteLength === 36) &&
    parameters.getUint16(0, true) === 27
  ) {
    const [source, center] = refs.map((ref) => objects.get(ref))
    if (
      source?.category === category &&
      [1, 2, 3, 4].includes(category) &&
      center?.category === 1
    ) {
      const sine = parameters.getFloat64(4, true)
      const cosine = parameters.getFloat64(12, true)
      // These GSP4 rotation records store the screen-space sine and cosine.
      if (Math.abs(Math.hypot(sine, cosine) - 1) < 1e-8) {
        return create("rotate", { parameter: Math.atan2(sine, cosine) })
      }
    }
  }
  return undefined
}

export function readGsp4(buffer: ArrayBuffer): {
  pages: Page[]
  skipped: number
  dependent: number
} {
  const view = new DataView(buffer)
  if (
    view.byteLength < 12 ||
    view.getUint32(0) !== 0x47535034 ||
    view.getUint32(8, true) !== chunk.document
  )
    throw new Error("Invalid or unsupported GSP4 sketch")

  const pages: Page[] = []
  let objects: Map<number, Imported> | undefined
  let pending: RecordData | undefined
  let name = ""
  let index = 0
  let skipped = 0
  let dependent = 0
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
      if (type === chunk.label) pending.label = readLabel(payload)
      if (type === chunk.measurePlacement && size >= 16) {
        pending.measurePosition = {
          x: payload.getInt16(12, true),
          y: payload.getInt16(14, true),
        }
      }
      if (type === chunk.objectEnd) {
        const object = convert(pending, ++index, objects)
        if (object)
          objects.set(index, {
            shape: object,
            category: pending.header.getUint16(6, true),
          })
        else {
          skipped++
          if (pending.refs?.some((ref) => !objects!.has(ref))) dependent++
        }
        pending = undefined
      }
    }
    if (type === chunk.pageEnd) {
      if (pending) throw new Error("Invalid or unsupported GSP4 sketch")
      pages.push({
        name,
        shapes: fitLegacyPage([...objects.values()].map(({ shape }) => shape)),
      })
      objects = undefined
    }
  }
  if (objects || !pages.some((page) => page.shapes.length))
    throw new Error("Invalid or unsupported GSP4 sketch")
  return { pages, skipped, dependent }
}
