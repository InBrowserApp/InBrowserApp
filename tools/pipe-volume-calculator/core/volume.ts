import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 48 })
const pi = D.acos(-1)
const usGallon = "3.785411784"
const imperialGallon = "4.54609"
export const diameters = { mm: 1, cm: 10, in: "25.4" }
export const lengths = { m: 1, ft: "0.3048" }
export type Field = "inside" | "outside" | "wall" | "length" | "count"
export type Run = Record<Field, string> & {
  id: number
  useWall: boolean
  insideUnit: keyof typeof diameters
  outsideUnit: keyof typeof diameters
  lengthUnit: keyof typeof lengths
}
export const initial: Run = {
  id: 1,
  useWall: false,
  insideUnit: "mm",
  outsideUnit: "mm",
  lengthUnit: "m",
  inside: "20",
  outside: "",
  wall: "",
  length: "10",
  count: "1",
}

export function calculate(run: Run, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "integer" | "thick">> = {}
  function read(key: Field) {
    const raw = run[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    if (raw.length <= 20 && !/e/i.test(raw) && parsed.kind === "valid") {
      const n = new D(parsed.value)
      if (n.gt(0) && (key !== "count" || n.isInteger())) return n
    }
    errors[key] = key === "count" ? "integer" : "invalid"
    return undefined
  }

  const length = read("length"),
    count = read("count")
  const diameter = read(run.useWall ? "outside" : "inside")
  const wall = run.useWall ? read("wall") : new D(0)
  if (!diameter || !wall) return { errors }
  const inside = diameter.minus(wall.times(2))
  if (inside.lte(0)) {
    errors.wall = "thick"
    return { errors }
  }
  if (!length || !count) return { errors }

  // A square millimeter of bore over one meter holds one milliliter.
  const diameterUnit = run.useWall ? run.outsideUnit : run.insideUnit
  const mm = inside.times(diameters[diameterUnit])
  const perMeter = mm.pow(2).times(pi).div(4000)
  const liters = perMeter
    .times(lengths[run.lengthUnit])
    .times(length)
    .times(count)
  const feet = run.lengthUnit === "ft"
  const linear = feet ? perMeter.times(lengths.ft).div(usGallon) : perMeter
  const volume = feet ? liters.div(usGallon) : liters
  return {
    errors,
    result: { inside, diameterUnit, length, count, linear, volume, liters },
  }
}

export function totals(rows: ReturnType<typeof calculate>[]) {
  let liters = new D(0)
  for (const row of rows) {
    if (!row.result) return
    liters = liters.plus(row.result.liters)
  }
  return {
    liters,
    cubic: liters.div(1000),
    us: liters.div(usGallon),
    imperial: liters.div(imperialGallon),
  }
}
