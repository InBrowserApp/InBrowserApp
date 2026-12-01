import type { AnnotationPart, Shape } from "./core/model"

const decoder = new TextDecoder("windows-1252")

function position(record: DataView) {
  return { x: record.getInt16(12, true), y: record.getInt16(14, true) }
}

export function readCalculation(record: DataView, refCount: number) {
  // The common block precedes the opcode trailer in the GSP4 formula layout.
  if (
    record.byteLength !== 98 ||
    record.getUint32(0, true) !== 0x08fc ||
    record.getUint32(4, true) !== 22 ||
    record.getUint32(8, true) !== 4 ||
    record.getUint32(32, true) !== 0x0907 ||
    record.getUint32(36, true) !== 0x42 ||
    record.getUint32(40, true) !== 0x30 ||
    record.getUint32(44, true) !== 0x00040003
  )
    return
  const trailer = record.getUint32(93)
  const end = record.getUint8(97)
  if (refCount === 1 && trailer === 0x60041002 && end === 0)
    return { position: position(record), operation: "square" } as const
  if (refCount === 2 && end === 0x60) {
    if (trailer === 0x60031001)
      return { position: position(record), operation: "divide" } as const
    if (trailer === 0x60001001)
      return { position: position(record), operation: "add" } as const
  }
  return undefined
}

function textParts(source: string, refCount: number): AnnotationPart[] {
  let offset = 0
  const invalid = () => new Error("Unsupported GSP4 caption")
  function take(token: string) {
    if (!source.startsWith(token, offset)) throw invalid()
    offset += token.length
  }

  function node(depth: number): AnnotationPart[] {
    if (depth > 64) throw invalid()
    take("<")
    const tag = source[offset++]
    let parts: AnnotationPart[]
    if (tag === "T") {
      const header = /^[\da-f]+x/i.exec(source.slice(offset))?.[0]
      if (!header) throw invalid()
      offset += header.length
      const length = Number.parseInt(header, 16)
      if (!Number.isFinite(length) || length > source.length - offset)
        throw invalid()
      parts = [source.slice(offset, offset + length)]
      offset += length
    } else if (tag === "H" || tag === "V") {
      if (tag === "V") take("L")
      parts = []
      while (source[offset] === "<") {
        if (tag === "V" && parts.length) parts.push("\n")
        parts.push(...node(depth + 1))
      }
    } else if (tag === "/" || tag === "+") {
      const base = node(depth + 1)
      const modifier = node(depth + 1)
      if (tag === "+" && modifier.length === 1 && modifier[0] === "2") {
        parts = [...base, "²"]
      } else {
        parts = ["(", ...base, tag === "/" ? ")/(" : ")^(", ...modifier, ")"]
      }
    } else if (tag === "!") {
      take("DE")
      parts = [" ⇒ "]
    } else if (tag === "?") {
      const header = /^([\da-f]+)x([\da-f]+)(?=<)/i.exec(source.slice(offset))
      if (!header) throw invalid()
      offset += header[0].length
      const index = Number.parseInt(header[2]!, 16) - 1
      if (index < 0 || index >= refCount) throw invalid()
      node(depth + 1)
      parts = [index]
    } else {
      throw invalid()
    }
    take(">")
    return parts
  }
  const parts = node(0)
  if (offset !== source.length) throw invalid()
  return parts
}

export function readCaption(
  record: DataView,
  refCount: number
): Pick<Shape, "position" | "parts"> | undefined {
  if (
    record.byteLength < 18 ||
    record.getUint32(0, true) !== 0x08fc ||
    record.getUint32(8, true) !== 4
  )
    return
  const length = record.getUint16(16, true)
  if (!length || length > record.byteLength - 18) return
  const bytes = new Uint8Array(record.buffer, record.byteOffset + 18, length)
  try {
    return {
      position: position(record),
      parts: textParts(decoder.decode(bytes), refCount),
    }
  } catch {
    return
  }
}
