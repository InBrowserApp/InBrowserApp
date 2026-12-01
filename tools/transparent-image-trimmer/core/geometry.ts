export type Size = { width: number; height: number }
export type Crop = Size & { x: number; y: number }

type AlphaRegion = { data: Uint8ClampedArray; width: number; height: number }

export function includeAlphaBounds(
  { data, width, height }: AlphaRegion,
  top: number,
  previous: Crop | null
): Crop | null {
  let left = previous?.x ?? width
  let right = previous ? previous.x + previous.width - 1 : -1
  let first = previous?.y ?? top + height
  let last = previous ? previous.y + previous.height - 1 : -1
  for (let y = 0; y < height; y++) {
    const row = y * width * 4
    for (let x = 0; x < width; x++) {
      if (data[row + x * 4 + 3] === 0) continue
      left = Math.min(left, x)
      right = Math.max(right, x)
      first = Math.min(first, top + y)
      last = top + y
    }
  }
  return right < 0
    ? null
    : { x: left, y: first, width: right - left + 1, height: last - first + 1 }
}

export function paddedSize({ width, height }: Size, padding: number): Size {
  return { width: width + 2 * padding, height: height + 2 * padding }
}

export function fitPreview({ width, height }: Size): Size {
  const scale = Math.min(1, 720 / Math.max(width, height))
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  }
}
