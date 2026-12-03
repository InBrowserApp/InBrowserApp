export type Point = readonly [number, number]

export interface BoxDimensions {
  width: number
  depth: number
  height: number
  thickness: number
  kerf: number
}

type PanelId = "bottom" | "front" | "back" | "left" | "right"

interface Edge {
  count: number
  startsWithTab: boolean
}

interface Panel {
  id: PanelId
  outline: Point[]
}

interface PlacedPanel extends Panel {
  x: number
  y: number
  width: number
  height: number
}

export interface CuttingLayout {
  width: number
  height: number
  panels: PlacedPanel[]
}

type DimensionError =
  | "dimensionsError"
  | "scaleError"
  | "sizeError"
  | "kerfError"

const gap = 5
const svgPrecision = 6
const plain: Edge = { count: 1, startsWithTab: false }

export function validateDimensions({
  width,
  depth,
  height,
  thickness,
  kerf,
}: BoxDimensions): DimensionError | undefined {
  const sizes = [width, depth, height, thickness]
  if (sizes.some((size) => !Number.isFinite(size) || size <= 0))
    return "dimensionsError"
  if (sizes.some((size) => size < 0.01 || size > 10_000)) return "scaleError"
  const rounding = thickness * 1e-12
  if (
    width + rounding < 5 * thickness ||
    depth + rounding < 5 * thickness ||
    height + rounding < 4 * thickness
  )
    return "sizeError"
  // Leave enough room for each compensated slot in the exported SVG.
  if (
    !Number.isFinite(kerf) ||
    kerf < 0 ||
    thickness - kerf <= 10 ** -svgPrecision
  )
    return "kerfError"
  return undefined
}

function joint(span: number, thickness: number): Edge {
  const pairs = Math.round((span / (3 * thickness) - 1) / 2)
  return {
    count: Math.min(101, Math.max(3, 2 * pairs + 1)),
    startsWithTab: true,
  }
}

function invert(edge: Edge): Edge {
  return { ...edge, startsWithTab: !edge.startsWithTab }
}

function outward([x1, y1]: Point, [x2, y2]: Point): Point {
  return [Math.sign(y2 - y1), Math.sign(x1 - x2)]
}

function simplifyOutline(points: Point[]) {
  const distinct = points.filter(([x, y], i) => {
    const previous = points.at(i - 1)!
    return x !== previous[0] || y !== previous[1]
  })
  return distinct.filter(([x, y], i) => {
    const [px, py] = distinct.at(i - 1)!
    const [nx, ny] = distinct[(i + 1) % distinct.length]!
    return (x !== px || x !== nx) && (y !== py || y !== ny)
  })
}

function outline(
  width: number,
  height: number,
  thickness: number,
  edges: readonly Edge[],
  base = false
) {
  const t = thickness
  const top = height - (base ? t : 0)
  const corners: Point[] = [
    [t, t],
    [width - t, t],
    [width - t, top],
    [t, top],
  ]
  const normals = corners.map((point, i) =>
    outward(point, corners[(i + 1) % 4]!)
  )
  const points = corners.flatMap(([x1, y1], i) => {
    const [x2, y2] = corners[(i + 1) % 4]!
    const [dx, dy] = normals[i]!
    const { count, startsWithTab } = edges[i]!
    const edge: Point[] = []
    for (let segment = 0; segment < count; segment++) {
      const tab = (segment % 2 === 0) === startsWithTab ? t : 0
      for (const end of [segment, segment + 1]) {
        const progress = end / count
        const x = end === count ? x2 : x1 + (x2 - x1) * progress
        const y = end === count ? y2 : y1 + (y2 - y1) * progress
        edge.push([x + dx * tab, y + dy * tab])
      }
    }
    const [nextX, nextY] = normals[(i + 1) % 4]!
    // The base owns the square shared by three panels at each bottom corner.
    edge.push(base ? [x2 + (dx + nextX) * t, y2 + (dy + nextY) * t] : [x2, y2])
    return edge
  })
  return simplifyOutline(points)
}

export function makeBoxPanels({
  width,
  depth,
  height,
  thickness: t,
}: BoxDimensions): Panel[] {
  // Every seam keeps the same odd count in both directions.
  const across = joint(width - 2 * t, t)
  const along = joint(depth - 2 * t, t)
  const vertical = joint(height - t, t)
  const bottom = outline(width, depth, t, [across, along, across, along], true)
  const front = outline(width, height, t, [
    invert(across),
    vertical,
    plain,
    vertical,
  ])
  const side = outline(depth, height, t, [
    invert(along),
    invert(vertical),
    plain,
    invert(vertical),
  ])
  return [
    { id: "bottom", outline: bottom },
    { id: "front", outline: front },
    { id: "back", outline: front },
    { id: "left", outline: side },
    { id: "right", outline: side },
  ]
}

function compensate(outline: Point[], kerf: number) {
  return outline.map(([x, y], i): Point => {
    const vertex = outline[i]!
    const [ax, ay] = outward(outline.at(i - 1)!, vertex)
    const [bx, by] = outward(vertex, outline[(i + 1) % outline.length]!)
    return [x + ((ax + bx) * kerf) / 2, y + ((ay + by) * kerf) / 2]
  })
}

export function createCuttingLayout(dimensions: BoxDimensions): CuttingLayout {
  const panels = makeBoxPanels(dimensions).map(({ id, outline }) => {
    const path = compensate(outline, dimensions.kerf)
    const xs = path.map(([x]) => x)
    const ys = path.map(([, y]) => y)
    const minX = Math.min(...xs)
    const minY = Math.min(...ys)
    const width = Math.max(...xs) - minX
    const height = Math.max(...ys) - minY
    const normalized = path.map(([x, y]): Point => [
      x - minX,
      height - (y - minY),
    ])
    return { id, outline: normalized, width, height }
  })

  const rows = [panels.slice(0, 2), panels.slice(2)]
  let width = 0
  let y = gap
  const placed: PlacedPanel[] = []
  for (const row of rows) {
    let x = gap
    for (const panel of row) {
      const shifted = panel.outline.map(([px, py]): Point => [px + x, py + y])
      placed.push({ ...panel, outline: shifted, x, y })
      x += panel.width + gap
    }
    width = Math.max(width, x)
    y += Math.max(...row.map((panel) => panel.height)) + gap
  }
  return { width, height: y, panels: placed }
}

function coordinate(value: number) {
  return Number(value.toFixed(svgPrecision))
}

export function pathData(points: Point[]) {
  const pairs = points.map(([x, y]) => `${coordinate(x)} ${coordinate(y)}`)
  return `M${pairs.join("L")}Z`
}

export function encodeSvg(layout: CuttingLayout) {
  const width = coordinate(layout.width)
  const height = coordinate(layout.height)
  const paths = layout.panels.map(
    ({ outline }) => `<path d="${pathData(outline)}"/>`
  )
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}mm" height="${height}mm" viewBox="0 0 ${width} ${height}" fill="none" stroke="#000" stroke-width="0.1">`,
    ...paths,
    "</svg>",
    "",
  ].join("\n")
}
