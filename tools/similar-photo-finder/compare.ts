export const sampleSize = 24

export type Photo = {
  index: number
  width: number
  height: number
  size: number
}

type Sample = Photo & { pixels: Uint8ClampedArray }

function similar(a: Sample, b: Sample) {
  // Comparing the whole frame works for resizes and re-encodes. Keep
  // differently framed images apart before comparing their color samples.
  const aspectA = a.width / a.height
  const aspectB = b.width / b.height
  if (Math.abs(aspectA - aspectB) > Math.max(aspectA, aspectB) * 0.025) {
    return false
  }

  const cells = a.pixels.length / 4
  let totalDifference = 0
  let differentCells = 0

  for (let i = 0; i < a.pixels.length; i += 4) {
    const difference = Math.max(
      Math.abs(a.pixels[i]! - b.pixels[i]!),
      Math.abs(a.pixels[i + 1]! - b.pixels[i + 1]!),
      Math.abs(a.pixels[i + 2]! - b.pixels[i + 2]!)
    )
    totalDifference += difference
    if (difference > 28) differentCells++
    if (totalDifference > cells * 10 || differentCells > cells * 0.07) {
      return false
    }
  }
  return true
}

export function groupPhotos(samples: readonly Sample[]): Photo[][] {
  const sorted = [...samples].sort(
    (a, b) => b.width * b.height - a.width * a.height || b.size - a.size
  )
  const groups: Sample[][] = []
  for (const sample of sorted) {
    // Require agreement with the group, so an intermediate match cannot link
    // two photos whose appearance is otherwise different.
    const match = groups.find((group) =>
      group.every((item) => similar(item, sample))
    )
    if (match) match.push(sample)
    else groups.push([sample])
  }
  return groups
    .filter((group) => group.length > 1)
    .map((group) =>
      group.map(({ index, width, height, size }) => ({
        index,
        width,
        height,
        size,
      }))
    )
}
