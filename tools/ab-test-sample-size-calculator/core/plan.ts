import { parseDecimalText } from "@workspace/localized-number"
import { qnorm } from "lib-r-math.js"

export const defaults = {
  baseline: "10",
  target: "12",
  traffic: "1000",
  alpha: 5,
  power: 80,
}

function read(raw: string, lang: string, count = false) {
  const parsed = parseDecimalText(
    raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind === "empty") return null
  if (parsed.kind !== "valid") return undefined
  const n = Number(parsed.value)
  if (count)
    return /^\d+$/.test(parsed.value) && Number.isSafeInteger(n) && n > 0
      ? n
      : undefined
  return /^\d+(?:\.\d{0,3})?$/.test(parsed.value) && n > 0 && n < 100
    ? Math.round(n * 1000)
    : undefined
}

// Thousandths of a percentage point keep small differences and complements exact.
const scale = 100_000
export function plan(input: typeof defaults, lang: string) {
  const a = read(input.baseline, lang)
  const b = read(input.target, lang)
  const traffic = read(input.traffic, lang, true)
  if (a === undefined) return { field: "baseline", error: "rateError" } as const
  if (b === undefined) return { field: "target", error: "rateError" } as const
  if (traffic === undefined)
    return { field: "traffic", error: "trafficError" } as const
  if (a === null || b === null) return { error: "empty" } as const
  if (a === b) return { field: "target", error: "equal" } as const
  const mean = (a + b) / 2
  const pooled = Math.sqrt(2 * mean * (scale - mean))
  const separate = Math.sqrt(a * (scale - a) + b * (scale - b))
  const margin =
    qnorm(1 - input.alpha / 200) * pooled + qnorm(input.power / 100) * separate
  const each = Math.ceil((margin / (b - a)) ** 2)
  if (each * Math.min(a, b, scale - a, scale - b) < 10 * scale)
    return { error: "sparse" } as const
  const total = 2 * each
  return {
    each,
    total,
    days: traffic && Math.ceil(total / traffic),
    points: (b - a) / 1000,
    lift: (b - a) / a,
    traffic,
    baseline: a / 1000,
    target: b / 1000,
  }
}
