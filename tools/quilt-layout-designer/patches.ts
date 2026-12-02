import type { Block } from "./pattern"

const corners = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
] as const

export function patches(block: Block) {
  function patch(fabric: number, indices: number[]) {
    const points = indices.map((index) => corners[index % 4]!)
    return {
      fabric,
      points: points.map(([x, y]) => `${x},${y}`).join(" "),
      x: points.reduce((sum, [x]) => sum + x, 0) / points.length,
      y: points.reduce((sum, [, y]) => sum + y, 0) / points.length,
    }
  }
  if (block.shape === "square") return [patch(block.first, [0, 1, 2, 3])]
  const r = block.rotation
  return [
    patch(block.first, [r, r + 1, r + 3]),
    patch(block.second, [r + 2, r + 3, r + 1]),
  ]
}

export function ink(hex: string) {
  const rgb = Number.parseInt(hex.slice(1), 16)
  const level =
    0.299 * (rgb >> 16) + 0.587 * ((rgb >> 8) & 255) + 0.114 * (rgb & 255)
  return level > 140 ? "#171717" : "#ffffff"
}
