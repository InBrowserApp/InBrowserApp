// glTF texture coordinates address the stored raster, regardless of Exif orientation.
// Remove orientation metadata from the temporary image sent to the browser decoder.
export function storedRaster(data: Uint8Array<ArrayBuffer>, mime: string) {
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength)
  const chunks: BlobPart[] = []
  let hasAlpha = false
  let start = 0
  function omit(from: number, to: number) {
    chunks.push(data.subarray(start, from))
    start = to
  }

  if (
    mime === "image/jpeg" &&
    data.length >= 2 &&
    view.getUint16(0) === 0xffd8
  ) {
    let cursor = 2
    while (cursor + 3 < data.length && data[cursor] === 0xff) {
      const marker = cursor++
      while (data[cursor] === 0xff) cursor++
      const type = data[cursor++]
      if (type === undefined || type === 0xda || type === 0xd9) break
      if (type === 1 || (type >= 0xd0 && type <= 0xd7)) continue
      if (cursor + 2 > data.length) break
      const size = view.getUint16(cursor)
      if (size < 2 || cursor + size > data.length) break
      if (
        type === 0xe1 &&
        size >= 8 &&
        view.getUint32(cursor + 2) === 0x45786966 &&
        view.getUint16(cursor + 6) === 0
      ) {
        omit(marker, cursor + size)
      }
      cursor += size
    }
  } else if (
    mime === "image/png" &&
    data.length >= 8 &&
    view.getUint32(0) === 0x89504e47
  ) {
    hasAlpha = data[25] === 4 || data[25] === 6
    let cursor = 8
    while (cursor + 12 <= data.length) {
      const end = cursor + view.getUint32(cursor) + 12
      if (end > data.length) break
      const kind = view.getUint32(cursor + 4)
      if (kind === 0x65584966) omit(cursor, end)
      if (kind === 0x74524e53) hasAlpha = true
      if (kind === 0x49454e44) break
      cursor = end
    }
  }
  return {
    blob: new Blob([...chunks, data.subarray(start)], { type: mime }),
    hasAlpha,
  }
}
