/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export type System = "metric" | "us"
export function example(system: System, lang: string) {
  const metric = system === "metric"
  return {
    length: (metric ? 6.2 : 20.5).toLocaleString(lang),
    height: metric ? "750" : "30",
    depth: metric ? "100" : "4",
    width: metric ? "400" : "16",
    rise: metric ? "150" : "6",
    waste: "5",
    cap: metric ? "500" : "20",
  }
}
type Plan = ReturnType<typeof example>
export type Field = keyof Plan
type Errors = Partial<Record<Field, "positive" | "negative" | "invalid">>
// Keep exact products of 12-character dimensions when rounding up by course.
const D = Decimal.clone({ precision: 96 })
export function estimate(plan: Plan, system: System, lang: string) {
  const errors: Errors = {}
  function read(key: Field) {
    const raw = plan[key]
      .replace(/\p{Bidi_Control}/gu, "")
      .trim()
      .replace(/[０-９．，％]/g, (c) => c.normalize("NFKC"))
    if (!raw) return key === "waste" || key === "cap" ? new D(0) : undefined
    const text = key === "waste" ? raw.replace(/^[%٪]\s*|[%٪]$/, "") : raw
    const parsed =
      text.length > 12 || /[eE]/.test(text)
        ? null
        : parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const n = new D(parsed.value)
    if (key === "depth" || key === "waste") {
      if (n.lt(0)) errors[key] = "negative"
    } else if (n.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : n
  }
  const length = read("length"),
    height = read("height"),
    depth = read("depth"),
    waste = read("waste"),
    width = read("width"),
    rise = read("rise"),
    cap = read("cap")
  if (!length || !height || !depth || !waste || !width || !rise || !cap)
    return { errors }
  const run = length.times(system === "metric" ? 1000 : 12)
  const per = run.div(width).ceil()
  const courses = height.plus(depth).div(rise).ceil()
  const bare = per.times(courses)
  const format = new Intl.NumberFormat(lang)
  const dimension = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 12,
  })
  const show = (n: Decimal, formatter = format) =>
    formatter.format(n.toFixed() as `${number}`)
  const order = (n: Decimal) => show(n.times(waste.plus(100)).div(100).ceil())
  return {
    errors,
    result: {
      order: order(bare),
      caps: cap.isZero() ? undefined : order(run.div(cap).ceil()),
      per: show(per),
      courses: show(courses),
      bare: show(bare),
      actual: show(courses.times(rise).minus(depth), dimension),
    },
  }
}
