export type GrainAxis = "lengthwise" | "widthwise"

export type Part = {
  id: string
  name: string
  length: number
  width: number
  quantity: number
  grain: GrainAxis | "either"
}

export type Stock = {
  length: number
  width: number
  kerf: number
  grain: GrainAxis
}

type Size = Pick<Stock, "length" | "width">

type Rectangle = Size & { x: number; y: number }

export type Placement = Rectangle & { id: string; name: string }

export type Sheet = {
  parts: Placement[]
  offcuts: Rectangle[]
}

function area(rectangle: Size) {
  return rectangle.length * rectangle.width
}

function orientations(part: Part, grain: GrainAxis): Size[] {
  const { length, width } = part
  if (part.grain !== "either") {
    return [
      part.grain === grain
        ? { length, width }
        : { length: width, width: length },
    ]
  }
  return length === width
    ? [{ length, width }]
    : [
        { length, width },
        { length: width, width: length },
      ]
}

function fits(part: Size, space: Size) {
  return part.length <= space.length && part.width <= space.width
}

// Each split crosses the full rectangle left by the previous cut. Its two
// offcuts are disjoint, and neither includes material removed by the blade.
function split(
  space: Rectangle,
  part: Size,
  kerf: number,
  lengthFirst: boolean
) {
  const right: Rectangle = {
    x: space.x + part.length + kerf,
    y: space.y,
    length: space.length - part.length - kerf,
    width: lengthFirst ? space.width : part.width,
  }
  const bottom: Rectangle = {
    x: space.x,
    y: space.y + part.width + kerf,
    length: lengthFirst ? part.length : space.length,
    width: space.width - part.width - kerf,
  }
  return [right, bottom].filter((rect) => rect.length > 0 && rect.width > 0)
}

type Candidate = {
  sheet: Sheet
  index: number
  size: Size
  waste: number
  gap: number
}

function bestSpace(sheets: Sheet[], sizes: Size[]) {
  let best: Candidate | undefined
  for (const sheet of sheets) {
    for (const [index, rect] of sheet.offcuts.entries()) {
      for (const size of sizes) {
        if (!fits(size, rect)) continue
        const waste = area(rect) - area(size)
        const gap = Math.min(rect.length - size.length, rect.width - size.width)
        if (
          !best ||
          waste < best.waste ||
          (waste === best.waste && gap < best.gap)
        ) {
          best = { sheet, index, size, waste, gap }
        }
      }
    }
  }
  return best
}

type Rotation = "fit" | "entered" | "rotated"

function pack(
  parts: Part[],
  stock: Stock,
  lengthFirst: boolean,
  rotation: Rotation
) {
  const sheets: Sheet[] = []
  const stockRect: Rectangle = {
    x: 0,
    y: 0,
    length: stock.length,
    width: stock.width,
  }
  for (const part of parts) {
    const allowed = orientations(part, stock.grain).filter((size) =>
      fits(size, stock)
    )
    const sizes =
      rotation === "fit"
        ? allowed
        : [rotation === "entered" ? allowed[0]! : allowed.at(-1)!]
    for (let copy = 0; copy < part.quantity; copy++) {
      let match = bestSpace(sheets, sizes)
      if (!match) {
        const sheet: Sheet = { parts: [], offcuts: [stockRect] }
        sheets.push(sheet)
        match = bestSpace([sheet], sizes)!
      }
      const { sheet, index, size } = match
      const rect = sheet.offcuts[index]!
      sheet.parts.push({
        ...size,
        x: rect.x,
        y: rect.y,
        id: part.id,
        name: part.name,
      })
      sheet.offcuts.splice(
        index,
        1,
        ...split(rect, size, stock.kerf, lengthFirst)
      )
    }
  }
  return sheets
}

function largestOffcut(sheets: Sheet[]) {
  return Math.max(0, ...sheets.flatMap((sheet) => sheet.offcuts.map(area)))
}

export function planCuts(stock: Stock, parts: Part[]) {
  const placeable: Part[] = []
  const unplaced: Part[] = []
  for (const part of parts) {
    const group = orientations(part, stock.grain).some((size) =>
      fits(size, stock)
    )
      ? placeable
      : unplaced
    group.push(part)
  }

  const longest = ({ length, width }: Size) => Math.max(length, width)
  const shortest = ({ length, width }: Size) => Math.min(length, width)
  // Try free rotation as well as consistently oriented parts. Free rotation
  // can fill a small gap early and prevent an otherwise complete row of parts.
  const strategies = [
    [area, ["fit", "entered", "rotated"]],
    [longest, ["fit"]],
    [shortest, ["fit"]],
  ] as const
  let sheets: Sheet[] = []
  let minimum = Infinity
  let offcut = 0
  for (const [order, rotations] of strategies) {
    const sorted = [...placeable].sort(
      (a, b) => order(b) - order(a) || area(b) - area(a)
    )
    for (const rotation of rotations) {
      for (const lengthFirst of [true, false]) {
        const candidate = pack(sorted, stock, lengthFirst, rotation)
        const candidateOffcut = largestOffcut(candidate)
        if (
          candidate.length < minimum ||
          (candidate.length === minimum && candidateOffcut > offcut)
        ) {
          sheets = candidate
          minimum = candidate.length
          offcut = candidateOffcut
        }
      }
    }
  }

  const placed = placeable.reduce((count, part) => count + part.quantity, 0)
  const requested = parts.reduce((count, part) => count + part.quantity, 0)
  const usedArea = placeable.reduce(
    (total, part) => total + area(part) * part.quantity,
    0
  )
  const materialYield = sheets.length
    ? usedArea / (sheets.length * area(stock))
    : 0
  return { stock, sheets, unplaced, placed, requested, materialYield }
}

export type Plan = ReturnType<typeof planCuts>
