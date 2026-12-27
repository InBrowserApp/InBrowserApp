// ISO BMFF boxes. Read only the metadata directory and the selected EXIF
// item. A HEIC can contain several images with different capture times.
function* boxes(data: DataView, start: number, type: string) {
  for (let pos = start; pos < data.byteLength;) {
    const size = data.getUint32(pos)
    if (size < 8 || size > data.byteLength - pos) throw Error("Invalid box")
    if (
      String.fromCharCode(
        data.getUint8(pos + 4),
        data.getUint8(pos + 5),
        data.getUint8(pos + 6),
        data.getUint8(pos + 7)
      ) === type
    )
      yield new DataView(data.buffer, data.byteOffset + pos + 8, size - 8)
    pos += size
  }
}

function box(data: DataView, start: number, type: string): DataView {
  const item = boxes(data, start, type).next().value
  if (!item) throw Error("Missing box")
  return item
}

function primaryExif(meta: DataView) {
  const pitm = box(meta, 4, "pitm")
  const refs = box(meta, 4, "iref")
  const info = box(meta, 4, "iinf")
  // Only process unambiguous 16-bit item references.
  if (pitm.getUint8(0) || refs.getUint8(0) || info.getUint8(0))
    throw Error("Unsupported version")
  const primary = pitm.getUint16(4)
  const ids = new Set<number>()
  for (const item of boxes(info, 6, "infe")) {
    if (item.getUint8(0) === 2 && item.getUint32(8) === 0x45786966)
      ids.add(item.getUint16(4)) // Exif
  }
  for (const ref of boxes(refs, 4, "cdsc")) {
    if (
      ids.has(ref.getUint16(0)) &&
      ref.getUint16(2) === 1 &&
      ref.getUint16(4) === primary
    )
      return ref.getUint16(0)
  }
  return undefined
}

export async function heicExif(file: File) {
  const header = new DataView(await file.slice(0, 1024 * 1024).arrayBuffer())
  const meta = box(header, 0, "meta")
  const id = primaryExif(meta)
  if (id === undefined) return
  // exifr 7 skips base_offset. In libheif files this can be the entire
  // address of the EXIF item. Support single file-relative extents.
  const loc = box(meta, 4, "iloc")
  const version = loc.getUint8(0)
  const baseSize = loc.getUint8(5) >> 4
  if (
    version > 1 ||
    loc.getUint8(4) !== 0x44 ||
    ![0, 4].includes(baseSize) ||
    loc.getUint8(5) & 15
  )
    throw Error("Unsupported offsets")
  let pos = 8
  for (let remaining = loc.getUint16(6); remaining > 0; remaining--) {
    const item = loc.getUint16(pos)
    pos += 2 + version * 2
    const count = loc.getUint16(pos + 2 + baseSize)
    if (item === id) {
      if (
        count !== 1 ||
        loc.getUint16(pos) ||
        (version && loc.getUint16(pos - 2))
      )
        throw Error("Unsupported extent")
      const base = baseSize ? loc.getUint32(pos + 2) : 0
      pos += 4 + baseSize
      const start = base + loc.getUint32(pos)
      const length = loc.getUint32(pos + 4)
      if (length > 16 * 1024 * 1024 || start + length > file.size)
        throw Error("Invalid EXIF extent")
      const data = await file.slice(start, start + length).arrayBuffer()
      return data.slice(4 + new DataView(data).getUint32(0))
    }
    pos += 4 + baseSize + count * 8
  }
  throw Error("Missing EXIF extent")
}
