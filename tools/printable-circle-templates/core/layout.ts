import { parseDecimalText } from "@workspace/localized-number"

export type Settings = {
  paper: "a4" | "letter"
  layout: "single" | "grid" | "staggered"
  unit: "mm" | "in"
  value: string
  center: boolean
}
export const initial: Settings = {
  paper: "a4",
  layout: "grid",
  unit: "in",
  value: "2",
  center: false,
}

const margin = 6
const squareSide = 20
const footer = squareSide + 4

export function layout(settings: Settings, lang: string) {
  const { paper, unit, value, center } = settings
  const [width, height] =
    paper === "a4" ? ([210, 297] as const) : ([215.9, 279.4] as const)
  const max = width - 2 * margin
  const raw = value.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid" || !/^\d{1,3}(?:\.\d{0,4})?$/.test(parsed.value))
    return { error: "invalid", max } as const
  // Four decimal inches resolve to five decimal millimeters. Keep integer
  // dimensions while fitting complete rows and columns at exact boundaries.
  const scale = 100000
  const d =
    Math.round(Number(parsed.value) * 10000) * (unit === "mm" ? 10 : 254)
  const diameter = d / scale
  const converted = unit === "mm" ? diameter / 25.4 : diameter
  const available = Math.round(max * scale)
  if (d < 5 * scale || d > available)
    return { error: "range", max, converted } as const
  const space = Math.round((height - 2 * margin - footer) * scale)
  const step = d + 3 * scale
  const single = settings.layout === "single"
  const columns = single ? 1 : 1 + Math.floor((available - d) / step)
  const shifted = 1 + Math.floor((available - d - step / 2) / step)
  const stagger = settings.layout === "staggered" && shifted > 0
  const pitch = stagger ? (step * Math.sqrt(3)) / 2 : step
  const rows = single ? 1 : 1 + Math.floor((space - d) / pitch)
  const offset = stagger && rows > 1 && shifted === columns ? step / 2 : 0
  const startX = (width - ((columns - 1) * step + offset) / scale) / 2
  const startY = single
    ? height / 2
    : (height - footer - ((rows - 1) * pitch) / scale) / 2
  const circles: { x: number; y: number }[] = []
  for (let row = 0; row < rows; row++) {
    const odd = stagger && row % 2 === 1
    for (let col = 0; col < (odd ? shifted : columns); col++) {
      circles.push({
        x: startX + ((col + (odd ? 0.5 : 0)) * step) / scale,
        y: startY + (row * pitch) / scale,
      })
    }
  }
  const arm = Math.min(1.8, diameter / 5)
  const cross = center
    ? "M-" + arm + " 0H" + arm + " M0 -" + arm + "V" + arm
    : ""
  const square = {
    x: 10,
    y: height - margin - squareSide,
    width: squareSide,
    height: squareSide,
  }
  const labels = [
    { text: squareSide + " mm", x: square.x + squareSide / 2, centered: true },
    {
      text: "Ø " + diameter + " mm",
      x: square.x + squareSide + 6,
      centered: false,
    },
  ]
  const baseline = square.y + squareSide / 2 + 1.2
  return {
    converted,
    sheet: {
      width,
      height,
      diameter,
      circles,
      cross,
      square,
      labels,
      baseline,
    },
  }
}

export type Sheet = NonNullable<ReturnType<typeof layout>["sheet"]>
