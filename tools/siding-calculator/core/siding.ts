import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
const D = Decimal.clone({ precision: 80 })
export type Unit = "m" | "ft"
export const kinds = ["wall", "gable", "opening"] as const
export type Kind = (typeof kinds)[number]
export interface Measurement {
  text: string
  unit: Unit
}
export interface Face {
  id: number
  kind: Kind
  width: Measurement
  height: Measurement
  quantity: string
}
export interface Plan {
  faces: Face[]
  waste: string
  pack: Measurement
}
export function initial(lang: string, example: boolean): Plan {
  const measure = (n: number): Measurement => ({
    text: n.toLocaleString(lang),
    unit: "ft",
  })
  function face(
    id: number,
    kind: Kind,
    width: number,
    height: number,
    qty: number
  ): Face {
    return {
      id,
      kind,
      width: measure(width),
      height: measure(height),
      quantity: qty.toLocaleString(lang),
    }
  }
  return {
    faces: example
      ? [
          face(0, "wall", 30, 10, 2),
          face(1, "wall", 20, 10, 2),
          face(2, "gable", 20, 5, 2),
          face(3, "opening", 4, 5, 5),
        ]
      : [],
    waste: (example ? 10 : 0).toLocaleString(lang),
    pack: example ? measure(200) : { text: "", unit: "ft" },
  }
}
function parse(text: string, lang: string) {
  const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!raw || raw.length > 16 || /e/i.test(raw)) return
  const parsed = parseDecimalText(
    lang === "ar" ? raw.replace(".", "٫") : raw,
    lang,
    { allowGrouping: false }
  )
  return parsed.kind === "valid" ? new D(parsed.value) : undefined
}
const length = { m: new D(1), ft: new D("0.3048") }
const area = { m: new D(1), ft: length.ft.pow(2) }
export function estimate(plan: Plan, unit: Unit, lang: string) {
  const errors: Record<string, "count" | "percent" | "positive"> = {}
  const display: Record<string, string> = {}
  function measure(key: string, field: Measurement, scale = length) {
    const { text, unit: source } = field
    display[key] = text
    const n = parse(text, lang)
    if (!n?.gt(0)) {
      if (text.trim()) errors[key] = "positive"
      return
    }
    const value = n.times(scale[source])
    if (unit !== source)
      display[key] = value.div(scale[unit]).toNumber().toLocaleString(lang, {
        maximumSignificantDigits: 7,
        useGrouping: false,
      })
    return value
  }
  const totals = { wall: new D(0), gable: new D(0), opening: new D(0) }
  let complete = true
  for (const { id, kind, width, height, quantity } of plan.faces) {
    const w = measure(id + "width", width)
    const h = measure(id + "height", height)
    const q = parse(quantity, lang)
    if (!q?.isInteger() || !q.gt(0)) {
      if (quantity.trim()) errors[id + "quantity"] = "count"
      complete = false
    } else if (!w || !h) complete = false
    else
      totals[kind] = totals[kind].plus(
        w
          .times(h)
          .times(q)
          .div(kind === "gable" ? 2 : 1)
      )
  }
  const waste = parse(plan.waste, lang)
  if (plan.waste.trim() && (!waste || waste.lt(0) || waste.gt(100)))
    errors.waste = "percent"
  const pack = measure("pack", plan.pack, area)
  const state = { errors, display, excess: false, result: undefined }
  if (!complete || !waste || Object.keys(errors).length) return state
  const gross = totals.wall.plus(totals.gable)
  if (gross.isZero()) return state
  const net = gross.minus(totals.opening)
  if (net.lte(0)) return { ...state, excess: true }
  const order = net.times(waste.plus(100)).div(100)
  const convert = (n: Decimal) => n.div(area[unit])
  return {
    ...state,
    result: {
      wall: convert(totals.wall),
      gable: convert(totals.gable),
      opening: convert(totals.opening),
      net: convert(net),
      order: convert(order),
      squares: order.div(area.ft).div(100),
      packs: pack && order.div(pack).ceil(),
    },
  }
}
