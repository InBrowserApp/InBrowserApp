export const STRIP_WIDTH = 24
const STRIDE = STRIP_WIDTH * 4

export type Trim = { top: number; bottom: number }
export type Strip = {
  height: number
  pixels: Uint8ClampedArray
  activity: Uint8Array
}

export function profile(height: number, pixels: Uint8ClampedArray): Strip {
  const activity = new Uint8Array(height)
  let previous = 0
  for (let row = 0; row < height; row++) {
    let minimum = 255
    let maximum = 0
    let sum = 0
    const start = row * STRIDE
    for (let offset = start; offset < start + STRIDE; offset += 4) {
      const luminance =
        (pixels[offset]! * 77 +
          pixels[offset + 1]! * 150 +
          pixels[offset + 2]! * 29) /
        256
      minimum = Math.min(minimum, luminance)
      maximum = Math.max(maximum, luminance)
      sum += luminance
    }
    const mean = sum / STRIP_WIDTH
    activity[row] = Math.max(
      maximum - minimum,
      row === 0 ? 0 : Math.abs(mean - previous)
    )
    previous = mean
  }
  return { height, pixels, activity }
}

export function maxOverlap(
  first: { height: number },
  second: { height: number },
  trim: Trim
) {
  return Math.min(first.height, second.height) - trim.top - trim.bottom
}

function rowDistance(first: Strip, second: Strip, a: number, b: number) {
  const aStart = a * STRIDE
  const bStart = b * STRIDE
  let difference = 0
  for (let channel = 0; channel < STRIDE; channel += 4) {
    difference += Math.abs(
      first.pixels[aStart + channel]! - second.pixels[bStart + channel]!
    )
    difference += Math.abs(
      first.pixels[aStart + channel + 1]! - second.pixels[bStart + channel + 1]!
    )
    difference += Math.abs(
      first.pixels[aStart + channel + 2]! - second.pixels[bStart + channel + 2]!
    )
  }
  return difference / (STRIP_WIDTH * 3)
}

function scoreOverlap(
  first: Strip,
  second: Strip,
  trim: Trim,
  overlap: number
) {
  const start = first.height - trim.bottom - overlap
  const samples = Math.min(64, overlap)
  let informative = 0
  let similar = 0
  let distance = 0
  for (let index = 0; index < samples; index++) {
    const row = Math.floor((index * overlap) / samples)
    const a = start + row
    const b = trim.top + row
    if (Math.max(first.activity[a]!, second.activity[b]!) < 5) continue
    const difference = rowDistance(first, second, a, b)
    if (difference <= 5) similar++
    distance += difference
    informative++
  }
  const average = distance / informative
  if (informative < 5 || similar / informative < 0.875 || average > 3.75)
    return null
  return average + 1 / informative
}

export function findOverlap(
  first: Strip,
  second: Strip,
  trim: Trim
): number | null {
  const candidates: { overlap: number; score: number }[] = []
  for (
    let overlap = 24;
    overlap <= maxOverlap(first, second, trim);
    overlap++
  ) {
    const score = scoreOverlap(first, second, trim, overlap)
    if (score !== null) candidates.push({ overlap, score })
  }
  candidates.sort((a, b) => a.score - b.score)
  const [best] = candidates
  if (!best) return null
  const ambiguous = candidates.some(
    ({ score, overlap }) =>
      Math.abs(best.overlap - overlap) > 3 && score - best.score < 0.12
  )
  return ambiguous ? null : best.overlap
}

export function stitchRegions(
  screenshots: { height: number }[],
  overlaps: number[],
  trim: Trim
) {
  return screenshots.map(({ height }, index) => {
    const top = index === 0 ? 0 : trim.top + overlaps[index - 1]!
    const bottom = index === screenshots.length - 1 ? 0 : trim.bottom
    return { top, height: height - top - bottom }
  })
}
