export const STRIP_WIDTH = 120
const STRIDE = STRIP_WIDTH * 4
const SAMPLE_STEP = 5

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
  for (let channel = 0; channel < STRIDE; channel += 4 * SAMPLE_STEP) {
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
  return difference / ((STRIP_WIDTH / SAMPLE_STEP) * 3)
}

function verifyRows(
  first: Strip,
  second: Strip,
  trim: Trim,
  overlap: number,
  exact: boolean
) {
  const start = (first.height - trim.bottom - overlap) * STRIDE
  const offset = trim.top * STRIDE
  let changedRows = 0
  for (let row = 0; row < overlap; row++) {
    let changedPixels = 0
    for (let column = 0; column < STRIDE; column += 4) {
      const a = start + row * STRIDE + column
      const b = offset + row * STRIDE + column
      const difference = Math.max(
        Math.abs(first.pixels[a]! - second.pixels[b]!),
        Math.abs(first.pixels[a + 1]! - second.pixels[b + 1]!),
        Math.abs(first.pixels[a + 2]! - second.pixels[b + 2]!)
      )
      if (exact && difference > 0) return false
      if (difference > 24) changedPixels++
    }
    // A group of changed pixels spanning adjacent rows can be a different word
    // in an otherwise identical card. Isolated compression noise is normal.
    changedRows = changedPixels >= 2 ? changedRows + 1 : 0
    if (changedRows >= 3) return false
  }
  return true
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
  trim: Trim,
  exact = false
): number | null {
  type Candidate = { overlap: number; score: number }
  const candidates: Candidate[] = []
  let best: Candidate | undefined
  const maximum = maxOverlap(first, second, trim)
  for (let overlap = 24; overlap <= maximum; overlap++) {
    const score = scoreOverlap(first, second, trim, overlap)
    if (score === null) continue
    const candidate = { overlap, score }
    candidates.push(candidate)
    if (!best || score < best.score) best = candidate
  }
  if (!best) return null
  const { overlap: bestOverlap, score: bestScore } = best
  const ambiguous = candidates.some(
    ({ score, overlap }) =>
      Math.abs(bestOverlap - overlap) > 3 && score - bestScore < 0.12
  )
  return ambiguous || !verifyRows(first, second, trim, bestOverlap, exact)
    ? null
    : bestOverlap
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
