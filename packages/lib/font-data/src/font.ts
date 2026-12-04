export function fontKind(data: Uint8Array) {
  const signature = new DataView(
    data.buffer,
    data.byteOffset,
    data.byteLength
  ).getUint32(0)
  switch (signature) {
    case 0x00010000:
    case 0x74727565:
      return "ttf"
    case 0x4f54544f:
      return "otf"
    case 0x774f4646:
      return "woff"
    case 0x774f4632:
      return "woff2"
    default:
      throw new Error("INVALID_FONT")
  }
}

export function readSfnt(data: Uint8Array) {
  const kind = fontKind(data)
  if (kind !== "ttf" && kind !== "otf") throw new Error("INVALID_FONT")
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength)
  const tables = new Map<string, DataView>()
  const count = view.getUint16(4)
  if (!count || 12 + count * 16 > data.byteLength)
    throw new Error("INVALID_FONT")
  for (let i = 0; i < count; i++) {
    const entry = 12 + i * 16
    const tag = String.fromCharCode(...data.subarray(entry, entry + 4))
    const offset = view.getUint32(entry + 8)
    const length = view.getUint32(entry + 12)
    if (offset + length > data.byteLength) throw new Error("INVALID_FONT")
    tables.set(tag, new DataView(data.buffer, data.byteOffset + offset, length))
  }
  return { kind, tables } as const
}

type NominalLookup = (codePoint: number) => number

function readFormat4(table: DataView): NominalLookup {
  const segments = table.getUint16(6) / 2
  const ends = 14
  const starts = ends + segments * 2 + 2
  const deltas = starts + segments * 2
  const ranges = deltas + segments * 2
  const glyphArray = ranges + segments * 2
  if (
    !Number.isInteger(segments) ||
    segments === 0 ||
    glyphArray > table.byteLength
  ) {
    throw new Error("INVALID_FONT")
  }
  for (let index = 0; index < segments; index++) {
    const start = table.getUint16(starts + index * 2)
    const end = table.getUint16(ends + index * 2)
    const offset = ranges + index * 2
    const range = table.getUint16(offset)
    if (
      start > end ||
      (range &&
        (offset + range < glyphArray ||
          offset + range + 2 * (end - start + 1) > table.byteLength))
    ) {
      throw new Error("INVALID_FONT")
    }
  }

  return (codePoint) => {
    if (codePoint > 0xffff) return 0
    let low = 0
    let high = segments - 1
    while (low <= high) {
      const index = (low + high) >>> 1
      if (codePoint > table.getUint16(ends + index * 2)) {
        low = index + 1
        continue
      }
      const start = table.getUint16(starts + index * 2)
      if (codePoint < start) {
        high = index - 1
        continue
      }
      const delta = table.getInt16(deltas + index * 2)
      const offset = ranges + index * 2
      const range = table.getUint16(offset)
      if (!range) return (codePoint + delta) & 0xffff
      const glyph = table.getUint16(offset + range + 2 * (codePoint - start))
      return glyph === 0 ? 0 : (glyph + delta) & 0xffff
    }
    return 0
  }
}

function readGroups(table: DataView, format: 12 | 13): NominalLookup {
  const groups = table.getUint32(12)
  if (16 + groups * 12 > table.byteLength) throw new Error("INVALID_FONT")
  return (codePoint) => {
    let low = 0
    let high = groups - 1
    while (low <= high) {
      const index = (low + high) >>> 1
      const group = 16 + index * 12
      const start = table.getUint32(group)
      const end = table.getUint32(group + 4)
      if (codePoint < start) high = index - 1
      else if (codePoint > end) low = index + 1
      else {
        const glyph = table.getUint32(group + 8)
        return format === 13 ? glyph : glyph + codePoint - start
      }
    }
    return 0
  }
}

function readUnicodeSubtables(cmap: DataView) {
  const subtables: {
    format: 4 | 12 | 13
    lookup: NominalLookup
    table: DataView
  }[] = []
  const count = cmap.getUint16(2)
  for (let index = 0; index < count; index++) {
    const entry = 4 + index * 8
    const platform = cmap.getUint16(entry)
    const encoding = cmap.getUint16(entry + 2)
    if (
      platform !== 0 &&
      !(platform === 3 && (encoding === 1 || encoding === 10))
    )
      continue
    const offset = cmap.getUint32(entry + 4)
    const format = cmap.getUint16(offset)
    if (format !== 4 && format !== 12 && format !== 13) continue
    const length =
      format === 4 ? cmap.getUint16(offset + 2) : cmap.getUint32(offset + 4)
    if (offset + length > cmap.byteLength) throw new Error("INVALID_FONT")
    const table = new DataView(cmap.buffer, cmap.byteOffset + offset, length)
    subtables.push({
      format,
      table,
      lookup: format === 4 ? readFormat4(table) : readGroups(table, format),
    })
  }
  return subtables
}

export function readUnicodeCoverage(cmap: DataView) {
  const subtables = readUnicodeSubtables(cmap)
  if (!subtables.length) throw new Error("INVALID_FONT")
  return (codePoint: number) =>
    subtables.some(({ lookup }) => lookup(codePoint) !== 0)
}

export function readPreferredUnicodeCoverage(
  cmap: DataView,
  glyphCount: number
) {
  const preferred = preferredSubtable(cmap)
  if (!preferred) throw new Error("INVALID_FONT")
  return (codePoint: number) => {
    const glyph = preferred.lookup(codePoint)
    return glyph > 0 && glyph < glyphCount
  }
}

function preferredSubtable(cmap: DataView) {
  const subtables = readUnicodeSubtables(cmap)
  return (
    subtables.find(({ format }) => format === 12) ??
    subtables.find(({ format }) => format === 13) ??
    subtables.at(0)
  )
}

export function readMappedUnicode(cmap: DataView, glyphCount: number) {
  const preferred = preferredSubtable(cmap)
  if (!preferred) return new Uint32Array()
  const { format, lookup, table } = preferred
  const count = format === 4 ? table.getUint16(6) / 2 : table.getUint32(12)
  const endCodes = 14
  const startCodes = 16 + count * 2
  const points: number[] = []
  let previousEnd = -1
  for (let index = 0; index < count; index++) {
    const group = 16 + index * 12
    const start =
      format === 4
        ? table.getUint16(startCodes + index * 2)
        : table.getUint32(group)
    const end =
      format === 4
        ? table.getUint16(endCodes + index * 2)
        : Math.min(table.getUint32(group + 4), 0x10ffff)
    for (let point = Math.max(start, previousEnd + 1); point <= end; point++) {
      if (point >= 0xd800 && point <= 0xdfff) continue
      const glyph = lookup(point)
      if (glyph > 0 && glyph < glyphCount) points.push(point)
    }
    previousEnd = Math.max(previousEnd, end)
  }
  return Uint32Array.from(points)
}
