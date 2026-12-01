export type Point = { x: number; y: number }
export type Quad = [Point, Point, Point, Point]
export type Corner = 0 | 1 | 2 | 3
export type Size = { width: number; height: number }
export type Rect = Size & Point
export type Pixels = Size & { data: Uint8ClampedArray<ArrayBuffer> }
export type Shape =
  | "auto"
  | "a4-portrait"
  | "a4-landscape"
  | "letter-portrait"
  | "letter-landscape"
  | "square"

export const INITIAL_QUAD: Quad = [
  { x: 0.06, y: 0.06 },
  { x: 0.94, y: 0.06 },
  { x: 0.94, y: 0.94 },
  { x: 0.06, y: 0.94 },
]

const ratios = {
  "a4-portrait": 210 / 297,
  "a4-landscape": 297 / 210,
  "letter-portrait": 8.5 / 11,
  "letter-landscape": 11 / 8.5,
  square: 1,
}
const unit = (value: number) => Math.min(1, Math.max(0, value))

export function moveCorner(quad: Quad, index: Corner, point: Point): Quad {
  const next: Quad = [...quad]
  next[index] = { x: unit(point.x), y: unit(point.y) }
  const convex = next.every((a, i) => {
    const b = next[(i + 1) % 4]!
    const c = next[(i + 2) % 4]!
    const cross = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x)
    return cross > 0.00001
  })
  return convex ? next : quad
}

export function correctedSize(quad: Quad, image: Size, shape: Shape): Size {
  const [tl, tr, br, bl] = quad
  const edge = (a: Point, b: Point) =>
    Math.hypot((a.x - b.x) * image.width, (a.y - b.y) * image.height)
  let width = Math.max(edge(tl, tr), edge(bl, br))
  let height = Math.max(edge(tl, bl), edge(tr, br))
  if (shape !== "auto") {
    const ratio = ratios[shape]
    height = Math.min(height, width / ratio)
    width = height * ratio
  }
  return {
    width: Math.max(2, Math.round(width)),
    height: Math.max(2, Math.round(height)),
  }
}

export function fitSize(size: Size, longestEdge: number): Size {
  const scale = Math.min(1, longestEdge / Math.max(size.width, size.height))
  return {
    width: Math.max(2, Math.round(size.width * scale)),
    height: Math.max(2, Math.round(size.height * scale)),
  }
}

export function selectionWindow(
  quad: Quad,
  image: Size
): { area: Rect; points: Quad } {
  const maxX = image.width - 1
  const maxY = image.height - 1
  const xs = quad.map((point) => point.x * maxX)
  const ys = quad.map((point) => point.y * maxY)
  const x = Math.floor(Math.min(...xs))
  const y = Math.floor(Math.min(...ys))
  const width = Math.ceil(Math.max(...xs)) - x + 1
  const height = Math.ceil(Math.max(...ys)) - y + 1
  const points = quad.map((point) => ({
    x: width === 1 ? point.x : (point.x * maxX - x) / (width - 1),
    y: height === 1 ? point.y : (point.y * maxY - y) / (height - 1),
  })) as Quad
  return { area: { x, y, width, height }, points }
}

function projection([tl, tr, br, bl]: Quad) {
  // Homography from the unit square to the selected quadrilateral.
  const dx1 = tr.x - br.x
  const dx2 = bl.x - br.x
  const dy1 = tr.y - br.y
  const dy2 = bl.y - br.y
  const sx = tl.x - tr.x + br.x - bl.x
  const sy = tl.y - tr.y + br.y - bl.y
  const det = dx1 * dy2 - dx2 * dy1
  const g = (sx * dy2 - dx2 * sy) / det
  const h = (dx1 * sy - sx * dy1) / det
  return {
    a: tr.x - tl.x + g * tr.x,
    b: bl.x - tl.x + h * bl.x,
    c: tl.x,
    d: tr.y - tl.y + g * tr.y,
    e: bl.y - tl.y + h * bl.y,
    f: tl.y,
    g,
    h,
  }
}

export function warpPerspective(
  source: Pixels,
  quad: Quad,
  size: Size
): Pixels {
  const { width, height } = size
  const data = new Uint8ClampedArray(width * height * 4)
  const { a, b, c, d, e, f, g, h } = projection(quad)
  const maxX = source.width - 1
  const maxY = source.height - 1
  const input = source.data
  for (let row = 0; row < height; row++) {
    const v = row / (height - 1)
    const ax = b * v + c
    const ay = e * v + f
    const divisor = h * v + 1
    for (let col = 0; col < width; col++) {
      const u = col / (width - 1)
      const w = g * u + divisor
      const x = unit((a * u + ax) / w) * maxX
      const y = unit((d * u + ay) / w) * maxY
      const x0 = Math.floor(x)
      const y0 = Math.floor(y)
      const x1 = Math.min(x0 + 1, maxX)
      const y1 = Math.min(y0 + 1, maxY)
      const fx = x - x0
      const fy = y - y0
      const p00 = (y0 * source.width + x0) * 4
      const p10 = (y0 * source.width + x1) * 4
      const p01 = (y1 * source.width + x0) * 4
      const p11 = (y1 * source.width + x1) * 4

      // Interpolate premultiplied colors to avoid dark edges on transparent PNGs.
      const w00 = (1 - fx) * (1 - fy) * input[p00 + 3]!
      const w10 = fx * (1 - fy) * input[p10 + 3]!
      const w01 = (1 - fx) * fy * input[p01 + 3]!
      const w11 = fx * fy * input[p11 + 3]!
      const alpha = w00 + w10 + w01 + w11
      if (alpha === 0) continue

      const pixel = (row * width + col) * 4
      for (let channel = 0; channel < 3; channel++) {
        data[pixel + channel] =
          (input[p00 + channel]! * w00 +
            input[p10 + channel]! * w10 +
            input[p01 + channel]! * w01 +
            input[p11 + channel]! * w11) /
          alpha
      }
      data[pixel + 3] = alpha
    }
  }
  return { width, height, data }
}
