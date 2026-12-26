import { parseDecimalText } from "@workspace/localized-number"
import DecimalJS from "decimal.js"

const Decimal = DecimalJS.clone({ precision: 40 })

export type Unit = "m²" | "ft²"
export type Inputs = {
  area: string
  unit: Unit
  people: string
  sun: "normal" | "shade" | "sunny"
  kitchen: boolean
}

export const defaults: Inputs = {
  area: "20",
  unit: "m²",
  people: "2",
  sun: "normal",
  kitchen: false,
}
export const example: Inputs = { ...defaults, people: "3", sun: "sunny" }

// ENERGY STAR room air conditioners, 8 ft ceiling. Each row starts a band.
// https://www.energystar.gov/products/room_air_conditioners
const bands = [
  [2000, 34000],
  [1500, 30000],
  [1400, 24000],
  [1200, 23000],
  [1000, 21000],
  [700, 18000],
  [550, 14000],
  [450, 12000],
  [400, 10000],
  [350, 9000],
  [300, 8000],
  [250, 7000],
  [150, 6000],
  [100, 5000],
] as const
const squareFoot = new Decimal("0.09290304")

function read(text: string, lang: string) {
  const raw = text
    .trim()
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
  if (raw.length > 20 || /[eE]/.test(raw)) return
  const parsed = parseDecimalText(raw, lang)
  return parsed.kind === "valid" ? new Decimal(parsed.value) : undefined
}

export function calculate(input: Inputs, lang: string) {
  const area = read(input.area, lang)
  const step = input.unit === "ft²" ? new Decimal(1) : squareFoot
  const band =
    area && area.lte(step.mul(2500))
      ? bands.find(([start]) => area.gte(step.mul(start)))
      : undefined
  const people = read(input.people, lang)
  const validPeople = people && people.isInteger() && people.gt(0)
  const areaError = !!input.area.trim() && !band
  const peopleError = !!input.people.trim() && !validPeople
  if (!band || !validPeople) return { areaError, peopleError }

  const base = band[1]
  const sun = (base / 10) * { normal: 0, shade: -1, sunny: 1 }[input.sun]
  const extra = Decimal.max(people.minus(2), 0).mul(600)
  const cooking = input.kitchen ? 4000 : 0
  const total = extra.plus(base + sun + cooking)
  return {
    areaError,
    peopleError,
    result: {
      base,
      sun,
      extra,
      cooking,
      total,
      kw: total.mul("0.0002930710701722222"),
    },
  }
}

// Keep the entered value in its original unit to avoid drift on round trips.
export function convertArea(input: Inputs, lang: string) {
  const area = read(input.area, lang)
  if (!area) return input.area
  const other =
    input.unit === "ft²" ? area.mul(squareFoot) : area.div(squareFoot)
  // Truncate at eight places so the display cannot round up to a higher band.
  return other
    .toDecimalPlaces(8, Decimal.ROUND_DOWN)
    .toNumber()
    .toLocaleString(lang, { useGrouping: false, maximumFractionDigits: 8 })
}
