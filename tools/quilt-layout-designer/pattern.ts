import { fillArea, paintLine, type Point } from "@workspace/grid-drawing"

export const MAX_FABRICS = 16
export const MAX_BLOCKS = 32
export const UNITS = ["inch", "centimeter"] as const
export type Unit = (typeof UNITS)[number]
export type Pattern = {
  format: "inbrowser-quilt-layout"
  version: 1
  width: number
  height: number
  size: number
  unit: Unit
  palette: string[]
  cells: number[]
}
export type Square = { shape: "square"; first: number }
export type Triangle = {
  shape: "hst"
  first: number
  second: number
  rotation: number
}
export type Block = Square | Triangle

const FABRICS = [
  "#f7e9cd",
  "#145a61",
  "#dd735d",
  "#e5ad44",
  "#6686a6",
  "#5b7857",
]

export function fabricCode(index: number) {
  return String.fromCharCode(65 + index)
}

export function encodeBlock(block: Block) {
  if (block.shape === "square") return block.first + 1
  return (
    MAX_FABRICS +
    1 +
    (block.rotation * MAX_FABRICS + block.first) * MAX_FABRICS +
    block.second
  )
}

export function decodeBlock(value: number): Block | null {
  if (value === 0) return null
  if (value <= MAX_FABRICS) return { shape: "square", first: value - 1 }
  const encoded = value - MAX_FABRICS - 1
  return {
    shape: "hst",
    first: Math.floor(encoded / MAX_FABRICS) % MAX_FABRICS,
    second: encoded % MAX_FABRICS,
    rotation: Math.floor(encoded / MAX_FABRICS ** 2),
  }
}

export function blankPattern(
  width = 6,
  height = 8,
  size = 6,
  unit: Unit = "inch",
  palette = FABRICS
): Pattern {
  return {
    format: "inbrowser-quilt-layout",
    version: 1,
    width,
    height,
    size,
    unit,
    palette,
    cells: Array<number>(width * height).fill(0),
  }
}

export function examplePattern() {
  const project = blankPattern()
  const rotations = [1, 2, 0, 3]
  const colors = [1, 2, 3, 4, 1, 5, 2, 5, 3, 1, 4, 2]
  project.cells = project.cells.map((_, index) => {
    const x = index % project.width
    const y = Math.floor(index / project.width)
    return encodeBlock({
      shape: "hst",
      first: colors[Math.floor(y / 2) * 3 + Math.floor(x / 2)]!,
      second: 0,
      rotation: rotations[(y % 2) * 2 + (x % 2)]!,
    })
  })
  return project
}

export function resizePattern(
  pattern: Pattern,
  width: number,
  height: number,
  size: number,
  unit: Unit
) {
  if (width === pattern.width && height === pattern.height) {
    return size === pattern.size && unit === pattern.unit
      ? pattern
      : { ...pattern, size, unit }
  }
  const next = blankPattern(width, height, size, unit, pattern.palette)
  for (let y = 0; y < Math.min(height, pattern.height); y++) {
    for (let x = 0; x < Math.min(width, pattern.width); x++)
      next.cells[y * width + x] = pattern.cells[y * pattern.width + x]!
  }
  return next
}

export function editCells(
  pattern: Pattern,
  from: Point,
  to: Point,
  value: number,
  fill: boolean
) {
  const { width, height, cells } = pattern
  const updated = fill
    ? fillArea(cells, width, height, to, value)
    : paintLine(cells, width, from, to, value)
  return updated === cells ? pattern : { ...pattern, cells: updated }
}

export function fabricCounts(pattern: Pattern) {
  const values = pattern.palette.map((hex, index) => ({
    hex,
    index,
    squares: 0,
    triangles: 0,
  }))
  for (const value of pattern.cells) {
    const block = decodeBlock(value)
    if (!block) continue
    if (block.shape === "square") values[block.first]!.squares++
    else {
      values[block.first]!.triangles++
      values[block.second]!.triangles++
    }
  }
  return values.filter(({ squares, triangles }) => squares > 0 || triangles > 0)
}

function isGridSize(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= MAX_BLOCKS
  )
}

function isBlock(value: unknown, fabrics: number) {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0)
    return false
  const block = decodeBlock(value)
  if (!block) return true
  if (block.first >= fabrics) return false
  return (
    block.shape === "square" || (block.second < fabrics && block.rotation < 4)
  )
}

export function parsePattern(text: string): Pattern {
  const project: Partial<Pattern> | null = JSON.parse(text)
  if (
    project?.format !== "inbrowser-quilt-layout" ||
    project.version !== 1 ||
    !isGridSize(project.width) ||
    !isGridSize(project.height) ||
    typeof project.size !== "number" ||
    !(project.size >= 1 && project.size <= 200) ||
    (project.unit !== "inch" && project.unit !== "centimeter") ||
    !Array.isArray(project.palette) ||
    project.palette.length < 2 ||
    project.palette.length > MAX_FABRICS ||
    !project.palette.every(
      (hex) => typeof hex === "string" && /^#[a-f\d]{6}$/i.test(hex)
    ) ||
    !Array.isArray(project.cells) ||
    project.cells.length !== project.width * project.height ||
    !project.cells.every((value) => isBlock(value, project.palette!.length))
  )
    throw new Error("Invalid quilt layout")
  return project as Pattern
}

export function finishedSize(pattern: Pattern, lang: string) {
  const numbers = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const unit = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: pattern.unit,
    unitDisplay: "short",
    maximumFractionDigits: 2,
  })
  return `${numbers.format(pattern.width * pattern.size)} × ${unit.format(pattern.height * pattern.size)}`
}
