export type Page = { width: number; height: number; strip: Blob }
export function fits(width: number, height: number) {
  return width <= 8192 && height <= 8192 && width * height <= 16000000
}

// Classic little-endian TIFF. Each page has one compressed RGB strip.
// Keep all directories before pixel data so reordering never recompresses.
export function tiff(pages: Page[], dpi: number) {
  const entries = 14
  const directory = 2 + 12 * entries + 4
  const stride = directory + 6 + 8 // three SHORT sample depths and a shared RATIONAL DPI
  const header = new ArrayBuffer(8 + stride * pages.length)
  const view = new DataView(header)
  const short = (at: number, value: number) => view.setUint16(at, value, true)
  const long = (at: number, value: number) => view.setUint32(at, value, true)
  short(0, 0x4949)
  short(2, 42)
  long(4, 8)
  const parts: BlobPart[] = [header]
  let offset = header.byteLength
  pages.forEach(({ width, height, strip }, i) => {
    const start = 8 + i * stride
    const depth = start + directory
    const resolution = depth + 6
    short(start, entries)
    let at = start + 2
    function tag(id: number, type: number, value: number, count = 1) {
      short(at, id)
      short(at + 2, type)
      long(at + 4, count)
      long(at + 8, value)
      at += 12
    }
    tag(254, 4, pages.length > 1 ? 2 : 0)
    tag(256, 4, width)
    tag(257, 4, height)
    tag(258, 3, depth, 3)
    tag(259, 3, 8) // Deflate
    tag(262, 3, 2) // RGB
    tag(273, 4, offset)
    tag(277, 3, 3)
    tag(278, 4, height)
    tag(279, 4, strip.size)
    tag(282, 5, resolution)
    tag(283, 5, resolution)
    tag(284, 3, 1)
    tag(296, 3, 2) // inches
    long(at, i + 1 < pages.length ? start + stride : 0)
    for (let j = 0; j < 3; j++) short(depth + j * 2, 8)
    long(resolution, dpi)
    long(resolution + 4, 1)
    parts.push(strip)
    offset += strip.size
    if (offset % 2) {
      parts.push(new Uint8Array(1))
      offset++
    }
  })
  return new Blob(parts, { type: "image/tiff" })
}
