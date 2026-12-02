export type Size = { width: number; height: number }
export type Crop = Size & { x: number; y: number; unit: "%" }
export type Rotation = 0 | 90 | 180 | 270

export const ratios = [
  ["1:1", 1],
  ["9:16", 9 / 16],
  ["16:9", 16 / 9],
  ["4:5", 4 / 5],
  ["4:3", 4 / 3],
] as const

export function cropAspect(ratio: string, size: Size) {
  if (ratio === "original") return size.width / size.height
  return ratios.find(([value]) => value === ratio)?.[1]
}

export function evenSize({ width, height }: Size): Size {
  return {
    width: Math.max(2, Math.floor(width / 2) * 2),
    height: Math.max(2, Math.floor(height / 2) * 2),
  }
}

export function rotatedSize(size: Size, rotation: number): Size {
  return rotation % 180 === 0
    ? size
    : { width: size.height, height: size.width }
}

export function rotateCrop(crop: Crop, degrees: 90 | 270): Crop {
  return {
    unit: "%",
    width: crop.height,
    height: crop.width,
    x: degrees === 90 ? 100 - crop.y - crop.height : crop.y,
    y: degrees === 90 ? crop.x : 100 - crop.x - crop.width,
  }
}

export function centeredCrop(size: Size, aspect?: number): Crop {
  const ratio = aspect ?? size.width / size.height
  const width = Math.min(size.width, size.height * ratio) / size.width
  const height = (width * size.width) / ratio / size.height
  return {
    unit: "%",
    width: width * 100,
    height: height * 100,
    x: (1 - width) * 50,
    y: (1 - height) * 50,
  }
}

export function cropPixels(crop: Crop, size: Size) {
  const x = Math.max(
    0,
    Math.min(size.width - 2, Math.round((crop.x * size.width) / 100))
  )
  const y = Math.max(
    0,
    Math.min(size.height - 2, Math.round((crop.y * size.height) / 100))
  )
  return {
    x,
    y,
    ...evenSize({
      width: Math.min(
        size.width - x,
        Math.round((crop.width * size.width) / 100)
      ),
      height: Math.min(
        size.height - y,
        Math.round((crop.height * size.height) / 100)
      ),
    }),
  }
}
