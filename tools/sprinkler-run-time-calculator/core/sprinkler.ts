import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 80 })
export const initial = { duration: "15", depths: "", target: "", cycles: "1" }
export type Key = keyof typeof initial

function read(text: string, lang: string) {
  const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!raw || raw.length > 24 || /e/i.test(raw)) return
  const parsed = parseDecimalText(
    lang === "ar" ? raw.replace(".", "٫") : raw,
    lang,
    { allowGrouping: false }
  )
  return parsed.kind === "valid" ? new D(parsed.value) : undefined
}

export function cups(text: string, lang: string) {
  let sum = new D(0)
  let low = new D(Infinity)
  let high = new D(0)
  let count = 0
  for (const [index, row] of text.split(/\r\n?|\n/).entries()) {
    if (!row.trim()) continue
    for (const token of row.trim().split(/\s+/)) {
      const depth = read(token, lang)
      if (!depth || depth.lt(0)) return { line: index + 1 }
      sum = sum.plus(depth)
      if (depth.lt(low)) low = depth.abs()
      if (depth.gt(high)) high = depth
      count++
    }
  }
  if (!count) return {}
  if (sum.isZero()) return { zero: true }
  return { data: { sum, count, low, high, average: sum.div(count) } }
}

export function timing(
  input: typeof initial,
  data: ReturnType<typeof cups>["data"],
  lang: string
) {
  const duration = read(input.duration, lang)
  const target = read(input.target, lang)
  const cycles = read(input.cycles, lang)
  const errors = {
    duration: input.duration.trim() !== "" && !duration?.gt(0),
    target: input.target.trim() !== "" && !target?.gt(0),
    cycles:
      input.cycles.trim() !== "" && !(cycles?.gt(0) && cycles.isInteger()),
  }
  if (!data || !duration || errors.duration) return { errors }
  const rate = data.sum.mul(60).div(duration.mul(data.count))
  if (!target || errors.target) return { errors, rate }
  // Divide once for each timer setting so rounding the total cannot skew a cycle.
  const seconds = duration.mul(60).mul(target).mul(data.count)
  return {
    errors,
    rate,
    total: seconds.div(data.sum),
    each:
      cycles?.gt(1) && !errors.cycles
        ? seconds.div(data.sum.mul(cycles))
        : undefined,
  }
}
