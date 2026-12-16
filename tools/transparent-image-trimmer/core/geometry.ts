export type Size = { width: number; height: number }
export type Crop = Size & { x: number; y: number }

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
