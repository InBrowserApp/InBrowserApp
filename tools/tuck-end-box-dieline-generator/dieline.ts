type Point = readonly [x: number, y: number]
type Segment = readonly [start: Point, end: Point]
type Size = readonly [width: number, height: number]

export const paperSizes = {
  A4: [210, 297],
  Letter: [215.9, 279.4],
  A3: [297, 420],
} as const satisfies Record<string, Size>

export type Paper = keyof typeof paperSizes | "custom"

const margin = 10
const rulerHeight = 12
const maxPdfPageMm = 5080

type Dieline = {
  outline: Point[]
  folds: Segment[]
  glueTab: Point[]
  width: number
  height: number
}

export type PrintLayout = {
  page: Size
  pageType: Paper
  outline: Point[]
  folds: Segment[]
  glueTab: Point[]
  ruler: Segment
  rulerTicks: Segment[]
  rulerLabel: Point
  template: Size
}

function makeDieline(width: number, depth: number, height: number): Dieline {
  const tongue = Math.min(width * 0.25, depth * 0.65, 16)
  const inset = Math.min(width * 0.07, depth * 0.1, 1.5)
  const bevel = Math.min(inset * 1.5, tongue / 3)
  const dust = Math.min(width * 0.48, depth * 0.8)
  const glue = Math.min(width / 4, depth / 2, 12)
  const ends = Math.min(glue / 2, height / 6)
  const panelWidths = [depth, width, depth, width]
  const left: Point = [-glue, ends]
  const right: Point = [-glue, height - ends]
  const glueTab: Point[] = [[0, 0], left, right, [0, height]]
  const folds: Segment[] = [
    [
      [0, 0],
      [0, height],
    ],
  ]

  function edges(y: number, direction: -1 | 1, lidPanel: number) {
    let x = 0
    return panelWidths.flatMap((panel, index): Point[] => {
      const start = x
      x += panel
      if (index % 2 === 0) {
        const taper = Math.min(panel / 4, dust / 3)
        folds.push([
          [start, y],
          [x, y],
        ])
        return [
          [start, y],
          [start + taper, y + direction * dust],
          [x - taper, y + direction * dust],
          [x, y],
        ]
      }
      if (index !== lidPanel)
        return [
          [start, y],
          [x, y],
        ]

      const shoulder = y + direction * depth
      const tip = y + direction * (depth + tongue)
      folds.push(
        [
          [start, y],
          [x, y],
        ],
        [
          [start + inset, shoulder],
          [x - inset, shoulder],
        ]
      )
      return [
        [start, y],
        [start + inset, shoulder],
        [start + inset + bevel, tip],
        [x - inset - bevel, tip],
        [x - inset, shoulder],
        [x, y],
      ]
    })
  }

  for (const x of [depth, depth + width, depth * 2 + width]) {
    folds.push([
      [x, 0],
      [x, height],
    ])
  }

  const top = edges(0, -1, 1)
  const bottom = edges(height, 1, 3).reverse()
  const offset = (point: Point): Point => [
    point[0] + glue,
    point[1] + depth + tongue,
  ]

  return {
    outline: [...top, ...bottom, right, left].map(offset),
    glueTab: glueTab.map(offset),
    folds: folds.map(([start, end]) => [offset(start), offset(end)]),
    width: 2 * (width + depth) + glue,
    height: height + 2 * (depth + tongue),
  }
}

export function printLayout(
  width: number,
  depth: number,
  height: number,
  paper: Paper
): PrintLayout | "invalidDimensions" | "tooLarge" {
  if (
    ![width, depth, height].every(
      (value) => Number.isFinite(value) && value > 0
    )
  ) {
    return "invalidDimensions"
  }

  const dieline = makeDieline(width, depth, height)
  const requiredWidth = Math.max(dieline.width, 50) + 2 * margin
  const requiredHeight = dieline.height + 2 * margin + rulerHeight
  if (Math.max(requiredWidth, requiredHeight) > maxPdfPageMm) {
    return "tooLarge"
  }

  let page: Size = [requiredWidth, requiredHeight]
  let pageType: Paper = "custom"
  if (paper !== "custom") {
    const [short, long] = paperSizes[paper]
    if (requiredWidth <= short && requiredHeight <= long) {
      page = [short, long]
      pageType = paper
    } else if (requiredWidth <= long && requiredHeight <= short) {
      page = [long, short]
      pageType = paper
    }
  }

  const insetX = (page[0] - dieline.width) / 2
  const insetY = (page[1] - dieline.height - rulerHeight) / 2
  const onPage = ([x, y]: Point): Point => [x + insetX, y + insetY]
  const rulerX = (page[0] - 50) / 2
  const rulerY = insetY + dieline.height + 7

  return {
    page,
    pageType,
    outline: dieline.outline.map(onPage),
    glueTab: dieline.glueTab.map(onPage),
    folds: dieline.folds.map(([start, end]) => [onPage(start), onPage(end)]),
    ruler: [
      [rulerX, rulerY],
      [rulerX + 50, rulerY],
    ],
    rulerTicks: [rulerX, rulerX + 50].map((x) => [
      [x, rulerY - 1],
      [x, rulerY + 1],
    ]),
    rulerLabel: [page[0] / 2, rulerY + 4],
    template: [dieline.width, dieline.height],
  }
}
