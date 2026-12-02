export type Size = { width: number; height: number }
export type Unit = "mm" | "in"
export type Orientation = "originalOrientation" | "portrait" | "landscape"

export const pointsPerUnit = { mm: 72 / 25.4, in: 72 } as const
const presets = {
  A4: { width: 210 * pointsPerUnit.mm, height: 297 * pointsPerUnit.mm },
  A3: { width: 297 * pointsPerUnit.mm, height: 420 * pointsPerUnit.mm },
  A5: { width: 148 * pointsPerUnit.mm, height: 210 * pointsPerUnit.mm },
  letter: { width: 612, height: 792 },
  legal: { width: 612, height: 1008 },
} as const

export type PaperSize = keyof typeof presets | "custom"
export type Settings =
  | { paper: Exclude<PaperSize, "custom">; orientation: Orientation }
  | { paper: "custom"; size: Size }

export function paperSize(source: Size, settings: Settings): Size | undefined {
  if (settings.paper === "custom") {
    const { width, height } = settings.size
    if (
      !Number.isFinite(width) ||
      !Number.isFinite(height) ||
      width <= 0 ||
      height <= 0
    )
      return undefined
    return settings.size
  }
  const standard = presets[settings.paper]
  const landscape =
    settings.orientation === "originalOrientation"
      ? source.width > source.height
      : settings.orientation === "landscape"
  return landscape
    ? { width: standard.height, height: standard.width }
    : standard
}

export function fit(source: Size, target: Size) {
  const scale = Math.min(
    target.width / source.width,
    target.height / source.height
  )
  const width = source.width * scale
  const height = source.height * scale
  return {
    x: (target.width - width) / 2,
    y: (target.height - height) / 2,
    width,
    height,
    scale,
  }
}

export type Rectangle = Size & { x: number; y: number }

export function orderedBox({ x, y, width, height }: Rectangle): Rectangle {
  return {
    x: Math.min(x, x + width),
    y: Math.min(y, y + height),
    width: Math.abs(width),
    height: Math.abs(height),
  }
}

export function intersectBoxes(
  a: Rectangle,
  b: Rectangle
): Rectangle | undefined {
  const x = Math.max(a.x, b.x)
  const y = Math.max(a.y, b.y)
  const width = Math.min(a.x + a.width, b.x + b.width) - x
  const height = Math.min(a.y + a.height, b.y + b.height) - y
  return width > 0 && height > 0 ? { x, y, width, height } : undefined
}
