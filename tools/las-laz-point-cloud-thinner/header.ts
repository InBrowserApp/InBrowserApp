const legacyHeaderSize = 227
const waveformHeaderSize = 235
const extendedHeaderSize = 375
const minimumRecordSizes = [20, 28, 26, 34, 0, 0, 30, 36, 38]
const vlrHeaderSize = 54
const evlrHeaderSize = 60
const uint32Max = 0xffffffff

export class LasFileError extends Error {
  constructor(
    readonly kind: "invalid" | "unsupported" | "empty" | "compatibility"
  ) {
    super(kind)
  }
}

function readCount(view: DataView, offset: number) {
  const count = Number(view.getBigUint64(offset, true))
  if (!Number.isSafeInteger(count)) throw new LasFileError("invalid")
  return count
}

export async function readHeader(file: Blob) {
  const raw = await file.slice(0, extendedHeaderSize).arrayBuffer()
  const view = new DataView(raw)
  if (raw.byteLength < legacyHeaderSize || view.getUint32(0) !== 0x4c415346) {
    throw new LasFileError("invalid")
  }
  const version = view.getUint8(25)
  const formatByte = view.getUint8(104)
  const format = formatByte & 0x7f
  const minimumRecordSize = minimumRecordSizes[format]
  if (view.getUint8(24) !== 1 || version > 4 || !minimumRecordSize) {
    throw new LasFileError("unsupported")
  }
  const extended = version === 4
  const minimumHeaderSize = extended
    ? extendedHeaderSize
    : version === 3
      ? waveformHeaderSize
      : legacyHeaderSize
  const headerSize = view.getUint16(94, true)
  const pointOffset = view.getUint32(96, true)
  const recordSize = view.getUint16(105, true)
  if (
    headerSize < minimumHeaderSize ||
    pointOffset < headerSize ||
    pointOffset > file.size ||
    recordSize < minimumRecordSize ||
    (format >= 6 && !extended)
  ) {
    throw new LasFileError("invalid")
  }
  const compressed = Boolean(formatByte & 0x80)
  const points =
    (extended ? readCount(view, 247) : 0) || view.getUint32(107, true)
  if (!points) throw new LasFileError("empty")
  const pointEnd = pointOffset + points * recordSize
  if (
    (!compressed && pointEnd > file.size) ||
    (compressed && pointOffset + 8 > file.size)
  ) {
    throw new LasFileError("invalid")
  }
  const evlrStart = extended ? readCount(view, 235) : 0
  const evlrCount = extended ? view.getUint32(243, true) : 0
  if (
    evlrCount &&
    (evlrStart < (compressed ? pointOffset + 8 : pointEnd) ||
      evlrStart > file.size)
  ) {
    throw new LasFileError("invalid")
  }
  const scale = [131, 139, 147].map((offset) => view.getFloat64(offset, true))
  const origin = [155, 163, 171].map((offset) => view.getFloat64(offset, true))
  if (
    scale.some((part) => !Number.isFinite(part) || part <= 0) ||
    !origin.every(Number.isFinite)
  ) {
    throw new LasFileError("invalid")
  }
  const extent = [179, 195, 211].map(
    (offset) =>
      view.getFloat64(offset, true) - view.getFloat64(offset + 8, true)
  )
  return {
    version,
    format,
    compressed,
    headerSize,
    pointOffset,
    recordSize,
    points,
    vlrCount: view.getUint32(100, true),
    evlrStart,
    evlrCount,
    scale,
    origin,
    extent,
  }
}

export type LasHeader = Awaited<ReturnType<typeof readHeader>>

type Records = { parts: Blob[]; end: number }
const ascii = new TextDecoder()
const extraByteDescriptorSize = 192

async function withoutExtraByteRanges(record: Blob, headerSize: number) {
  const bytes = new Uint8Array(await record.arrayBuffer())
  for (
    let offset = headerSize;
    offset < bytes.length;
    offset += extraByteDescriptorSize
  ) {
    // Type 0 uses the options byte for the length of undocumented extra data.
    if (bytes[offset + 2] === 0) continue
    bytes[offset + 3] = bytes[offset + 3]! & ~6
    bytes.fill(0, offset + 64, offset + 112)
  }
  return new Blob([bytes])
}

async function readRecords(
  file: Blob,
  start: number,
  limit: number,
  count: number,
  extended: boolean
): Promise<Records> {
  const headerSize = extended ? evlrHeaderSize : vlrHeaderSize
  const parts: Blob[] = []
  let offset = start
  for (let index = 0; index < count; index++) {
    const payload = offset + headerSize
    if (payload > limit) throw new LasFileError("invalid")
    const raw = await file.slice(offset, payload).arrayBuffer()
    const view = new DataView(raw)
    const length = extended ? readCount(view, 20) : view.getUint16(20, true)
    const end = payload + length
    if (end > limit) throw new LasFileError("invalid")
    const user = ascii
      .decode(new Uint8Array(raw, 2, 16))
      .split("\0", 1)[0]!
      .trim()
    const recordId = view.getUint16(18, true)
    if (user === "lascompatible" && recordId === 22204) {
      throw new LasFileError("compatibility")
    }
    const record = file.slice(offset, end)
    // LASzip and COPC directories describe the original compressed point stream.
    if (
      user === "LASF_Spec" &&
      recordId === 4 &&
      length % extraByteDescriptorSize === 0
    ) {
      parts.push(await withoutExtraByteRanges(record, headerSize))
    } else if (user !== "laszip encoded" && user !== "copc") {
      parts.push(record)
    }
    offset = end
  }
  return { parts, end: offset }
}

export type PointSummary = {
  count: number
  returns: number[]
  min: number[]
  max: number[]
}

export async function readDirectory(source: Blob, header: LasHeader) {
  const [raw, vlrs, evlrs] = await Promise.all([
    source.slice(0, header.headerSize).arrayBuffer(),
    readRecords(
      source,
      header.headerSize,
      header.pointOffset,
      header.vlrCount,
      false
    ),
    readRecords(source, header.evlrStart, source.size, header.evlrCount, true),
  ])
  return {
    raw,
    vlrs: vlrs.parts,
    evlrs: evlrs.parts,
    padding: source.slice(vlrs.end, header.pointOffset),
  }
}

export function writeLas(
  { raw, vlrs, evlrs, padding }: Awaited<ReturnType<typeof readDirectory>>,
  header: LasHeader,
  rawPoints: Blob[],
  summary: PointSummary
) {
  const pointOffset =
    header.headerSize +
    vlrs.reduce((total, part) => total + part.size, padding.size)
  const view = new DataView(raw)
  view.setUint32(96, pointOffset, true)
  view.setUint32(100, vlrs.length, true)
  view.setUint8(104, header.format)
  const legacy = header.format < 6 && summary.count <= uint32Max
  view.setUint32(107, legacy ? summary.count : 0, true)
  for (let index = 0; index < 5; index++) {
    view.setUint32(111 + index * 4, legacy ? summary.returns[index]! : 0, true)
  }
  for (let axis = 0; axis < 3; axis++) {
    const scale = header.scale[axis]!
    const origin = header.origin[axis]!
    view.setFloat64(179 + axis * 16, summary.max[axis]! * scale + origin, true)
    view.setFloat64(187 + axis * 16, summary.min[axis]! * scale + origin, true)
  }
  if (header.version >= 3) {
    view.setUint16(6, view.getUint16(6, true) & ~6, true)
    view.setBigUint64(227, 0n, true)
  }
  if (header.version === 4) {
    const pointEnd = pointOffset + summary.count * header.recordSize
    view.setBigUint64(235, evlrs.length ? BigInt(pointEnd) : 0n, true)
    view.setUint32(243, evlrs.length, true)
    view.setBigUint64(247, BigInt(summary.count), true)
    for (let index = 0; index < 15; index++) {
      view.setBigUint64(255 + index * 8, BigInt(summary.returns[index]!), true)
    }
  }
  const generatingSoftware = new Uint8Array(raw, 58, 32)
  generatingSoftware.fill(0)
  generatingSoftware.set(new TextEncoder().encode("InBrowser.App"))
  return new Blob([raw, ...vlrs, padding, ...rawPoints, ...evlrs], {
    type: "application/octet-stream",
  })
}
