import type { Frame } from "@workspace/raster-image/gif-inspect"

const effective = (delay: number) => (delay < 2 ? 10 : delay)
export function timing(frames: Frame[], percent: number) {
  let target = 0,
    before = 0,
    after = 0,
    short = false,
    clamped = false,
    changed = false
  const delays = frames.map(({ delay }) => {
    const original = effective(delay)
    // Keep the cumulative target in integer units until rounding the frame
    // boundary. Independent rounding would turn every 25 ms delay into 30 ms.
    const scaled = original * 100
    const bounded = Math.max(2 * percent, Math.min(65535 * percent, scaled))
    target += bounded
    const next = Math.round(target / percent) - after
    before += original
    after += next
    if (original !== delay) short = true
    if (bounded !== scaled) clamped = true
    if (original !== next) changed = true
    return next
  })
  return { delays, before, after, short, clamped, changed }
}

// Share immutable file slices instead of copying the whole image on every edit.
export function retime(file: Blob, frames: Frame[], delays: number[]) {
  const parts: BlobPart[] = ["GIF89a"]
  let start = 6
  frames.forEach(({ offset, insert }, i) => {
    const value = delays[i]!
    const low = value & 255,
      high = value >> 8
    parts.push(
      file.slice(start, offset),
      new Uint8Array(insert ? [0x21, 0xf9, 4, 0, low, high, 0, 0] : [low, high])
    )
    start = insert ? offset : offset + 2
  })
  parts.push(file.slice(start))
  return new Blob(parts, { type: "image/gif" })
}
