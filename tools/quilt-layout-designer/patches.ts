import type { Block } from "./pattern"

const CORNERS = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
] as const

function geometry(points: readonly (typeof CORNERS)[number][]) {
  return {
    points: points.map(([x, y]) => `${x},${y}`).join(" "),
    x: points.reduce((sum, [x]) => sum + x, 0) / points.length,
    y: points.reduce((sum, [, y]) => sum + y, 0) / points.length,
  }
}

const SQUARE = geometry(CORNERS)
// The rotation selects the first triangle’s right-angle corner, clockwise from the top left.
const TRIANGLES = CORNERS.map((corner, index) =>
  geometry([corner, CORNERS[(index + 1) % 4]!, CORNERS[(index + 3) % 4]!])
)

export function patches(block: Block) {
  if (block.shape === "square") return [{ fabric: block.first, ...SQUARE }]
  return [
    { fabric: block.first, ...TRIANGLES[block.rotation]! },
    { fabric: block.second, ...TRIANGLES[(block.rotation + 2) % 4]! },
  ]
}

function linearChannel(channel: number) {
  const srgb = channel / 255
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
}

const EQUAL_CONTRAST_LUMINANCE = Math.sqrt(0.05 * 1.05) - 0.05

export function ink(hex: string) {
  const rgb = Number.parseInt(hex.slice(1), 16)
  const luminance =
    0.2126 * linearChannel(rgb >> 16) +
    0.7152 * linearChannel((rgb >> 8) & 255) +
    0.0722 * linearChannel(rgb & 255)
  return luminance > EQUAL_CONTRAST_LUMINANCE ? "#000000" : "#ffffff"
}
