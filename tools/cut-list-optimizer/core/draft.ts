import { planCuts } from "./pack"
import type { GrainAxis, Part, Stock } from "./pack"
import type english from "../messages/en.json"

export type Unit = "mm" | "in"
export type DraftPart = Omit<Part, "length" | "width" | "quantity"> & {
  length: string
  width: string
  quantity: string
}
export type Draft = {
  unit: Unit
  stock: { length: string; width: string; kerf: string; grain: GrainAxis }
  parts: DraftPart[]
}

export const PART_LIMIT = 1000
const microns = { mm: 1000, in: 25400 }

export function partId(number: number) {
  return `P${String(number).padStart(2, "0")}`
}

export function blankPart(id: string): DraftPart {
  return { id, name: "", length: "", width: "", quantity: "1", grain: "either" }
}

export function example(m: typeof english): Draft {
  return {
    unit: "mm",
    stock: { length: "2440", width: "1220", kerf: "3", grain: "lengthwise" },
    parts: [
      {
        id: "P01",
        name: m.exampleSide,
        length: "720",
        width: "560",
        quantity: "2",
        grain: "lengthwise",
      },
      {
        id: "P02",
        name: m.exampleShelf,
        length: "564",
        width: "520",
        quantity: "3",
        grain: "either",
      },
      {
        id: "P03",
        name: m.exampleTop,
        length: "564",
        width: "560",
        quantity: "2",
        grain: "either",
      },
      {
        id: "P04",
        name: m.exampleDoor,
        length: "716",
        width: "296",
        quantity: "2",
        grain: "lengthwise",
      },
    ],
  }
}

export function displayMeasure(value: number, unit: Unit) {
  return value / microns[unit]
}

function parseNumber(value: string) {
  const digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙"
  const normalized = value
    .trim()
    .normalize("NFKC")
    .replace(/[٠-٩۰-۹०-९๐-๙]/gu, (digit) => String(digits.indexOf(digit) % 10))
    .replace(/[,٫]/gu, ".")
  return /^(?:\d+(?:\.\d*)?|\.\d+)$/u.test(normalized)
    ? Number(normalized)
    : Number.NaN
}

function parseMeasure(value: string, unit: Unit) {
  return Math.round(parseNumber(value) * microns[unit])
}

export function changeUnit(draft: Draft, unit: Unit): Draft {
  const convert = (value: string) => {
    const measurement = parseMeasure(value, draft.unit)
    return Number.isSafeInteger(measurement)
      ? String(
          Number(
            displayMeasure(measurement, unit).toFixed(unit === "mm" ? 3 : 6)
          )
        )
      : value
  }
  return {
    unit,
    stock: {
      ...draft.stock,
      length: convert(draft.stock.length),
      width: convert(draft.stock.width),
      kerf: convert(draft.stock.kerf),
    },
    parts: draft.parts.map((part) => ({
      ...part,
      length: convert(part.length),
      width: convert(part.width),
    })),
  }
}

export function solveDraft(draft: Draft) {
  const read = (value: string) => parseMeasure(value, draft.unit)
  const stock: Stock = {
    length: read(draft.stock.length),
    width: read(draft.stock.width),
    kerf: read(draft.stock.kerf),
    grain: draft.stock.grain,
  }
  const positive = (value: number) => Number.isSafeInteger(value) && value > 0
  if (
    !positive(stock.length) ||
    !positive(stock.width) ||
    !Number.isSafeInteger(stock.kerf) ||
    stock.kerf < 0 ||
    stock.kerf >= Math.min(stock.length, stock.width)
  ) {
    return { error: "invalidStock" } as const
  }

  if (draft.parts.length === 0) return { error: "emptyParts" } as const
  const parts: Part[] = []
  let count = 0
  for (const row of draft.parts) {
    const length = read(row.length)
    const width = read(row.width)
    const quantity = parseNumber(row.quantity)
    if (!positive(length) || !positive(width) || !positive(quantity)) {
      return { error: "invalidPart", id: row.id } as const
    }
    count += quantity
    parts.push({ ...row, name: row.name.trim(), length, width, quantity })
  }
  if (count > PART_LIMIT) return { error: "tooManyParts" } as const

  return { plan: planCuts(stock, parts) } as const
}
