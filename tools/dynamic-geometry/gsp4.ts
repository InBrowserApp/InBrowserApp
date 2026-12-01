import {
  convertGsp4Object,
  type Imported,
  type RecordData,
} from "./gsp4-objects"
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
  caption: 2300,
  measurePlacement: 2307,
  calculation: 2311,
} as const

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
      if (type === chunk.caption) pending.caption = payload
      if (type === chunk.calculation) pending.calculation = payload
      if (type === chunk.label) pending.label = readLabel(payload)
      if (type === chunk.measurePlacement && size >= 16) {
        pending.measurePosition = {
          x: payload.getInt16(12, true),
          y: payload.getInt16(14, true),
        }
      }
      if (type === chunk.objectEnd) {
        const object = convertGsp4Object(pending, ++index, objects)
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
