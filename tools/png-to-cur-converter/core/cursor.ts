export const sizes = [16, 32, 48, 64] as const
export type Size = (typeof sizes)[number]

export function pixel(position: number, size: Size) {
  return Math.max(0, Math.min(size - 1, Math.floor(position * size)))
}

// A CUR directory entry stores the hotspot in place of ICO's planes and bit depth.
export function encodeCursor(
  size: Size,
  pixels: Uint8ClampedArray,
  x: number,
  y: number
) {
  const stride = Math.ceil(size / 32) * 4
  const offset = 6 + 16
  const bitmap = offset + 40
  const mask = bitmap + size * size * 4
  const bytes = new Uint8Array(mask + stride * size)
  const view = new DataView(bytes.buffer)
  view.setUint16(2, 2, true)
  view.setUint16(4, 1, true)
  bytes[6] = bytes[7] = size
  view.setUint16(10, x, true)
  view.setUint16(12, y, true)
  view.setUint32(14, bytes.length - offset, true)
  view.setUint32(18, offset, true)

  // BITMAPINFOHEADER height includes both the color bitmap and the AND mask.
  view.setUint32(offset, 40, true)
  view.setUint32(offset + 4, size, true)
  view.setUint32(offset + 8, size * 2, true)
  view.setUint16(offset + 12, 1, true)
  view.setUint16(offset + 14, 32, true)

  // Both planes run bottom up. Each mask scanline is padded to a DWORD.
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const src = ((size - 1 - row) * size + col) * 4
      const dest = bitmap + (row * size + col) * 4
      bytes[dest] = pixels[src + 2]!
      bytes[dest + 1] = pixels[src + 1]!
      bytes[dest + 2] = pixels[src]!
      bytes[dest + 3] = pixels[src + 3]!
      if (!bytes[dest + 3]) {
        const i = mask + row * stride + (col >> 3)
        bytes[i] = bytes[i]! | (0x80 >> (col & 7))
      }
    }
  }
  return bytes
}
