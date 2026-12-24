export const maxBytes = 25_000_000
export type Frame = { offset: number; insert: boolean; delay: number }
export type Animation = { width: number; height: number; frames: Frame[] }

// Walk the blocks, never search compressed data for byte patterns. A control
// extension applies to the next graphic even across comments and app blocks.
export function inspect(
  bytes: Uint8Array,
  maxPixels = 100_000_000
): Animation | "limit" | "invalid" {
  const signature = String.fromCharCode(...bytes.subarray(0, 6))
  if (bytes.length < 13 || !["GIF87a", "GIF89a"].includes(signature))
    return "invalid"
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.length)
  const word = (at: number) => view.getUint16(at, true)
  const width = word(6),
    height = word(8)
  if (!width || !height) return "invalid"
  if (Math.max(width, height) > 4096) return "limit"
  const palette = (flags: number) => (flags & 128 ? 3 * (2 << (flags & 7)) : 0)
  let pos = 13 + palette(bytes[10]!)
  const frames: Frame[] = []
  let control: Frame | undefined
  while (pos < bytes.length) {
    const code = bytes[pos++]!
    if (code === 0x3b)
      return frames.length >= 2 && !control
        ? { width, height, frames }
        : "invalid"
    if (code === 0x21) {
      const label = bytes[pos++]
      if (label === 0xf9) {
        if (control || bytes[pos] !== 4 || bytes[pos + 5] !== 0)
          return "invalid"
        control = { offset: pos + 2, delay: word(pos + 2), insert: false }
        pos += 6
        continue
      }
      // Plain-text extensions render a separate graphic and aren't supported.
      if (label !== 0xfe && label !== 0xff) return "invalid"
    } else if (code === 0x2c) {
      if (pos + 9 > bytes.length) return "invalid"
      const w = word(pos + 4),
        h = word(pos + 6)
      if (!w || !h || word(pos) + w > width || word(pos + 2) + h > height)
        return "invalid"
      frames.push(control ?? { offset: pos - 1, insert: true, delay: 0 })
      if (frames.length > 500 || width * height * frames.length > maxPixels)
        return "limit"
      control = undefined
      pos += 9 + palette(bytes[pos + 8]!)
      const size = bytes[pos++]
      if (!size || size > 8 || !bytes[pos]) return "invalid"
    } else return "invalid"
    while (pos < bytes.length && bytes[pos]) pos += 1 + bytes[pos]!
    pos++
  }
  return "invalid"
}
