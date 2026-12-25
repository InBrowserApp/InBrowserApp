import { parseDecimalText } from "@workspace/localized-number"
import { qnorm, qt } from "lib-r-math.js"

export const examples = {
  mean: { n: "25", average: "40", sd: "5" },
  proportion: { n: "100", successes: "60" },
}
export type Mode = keyof typeof examples
export type Field = "n" | "average" | "sd" | "successes"
type ErrorKey =
  | "meanSize"
  | "propSize"
  | "number"
  | "positive"
  | "count"
  | "range"
export function meanInterval(
  n: number,
  average: number,
  sd: number,
  level: number
) {
  const df = n - 1
  const criticalT = -qt((100 - level) / 200, df)
  const se = sd / Math.sqrt(n)
  const margin = criticalT * se
  return {
    lower: average - margin,
    upper: average + margin,
    margin,
    se,
    criticalT,
    df,
  }
}
export function wilsonInterval(n: number, successes: number, level: number) {
  const criticalZ = qnorm((100 - level) / 200, 0, 1, false, false)
  const z2 = criticalZ ** 2
  const center = successes + z2 / 2
  const width =
    criticalZ * Math.sqrt((successes * (n - successes)) / n + z2 / 4)
  return {
    lower: successes === 0 ? 0 : (center - width) / (n + z2),
    upper: successes === n ? 1 : (center + width) / (n + z2),
    observed: successes / n,
    criticalZ,
  }
}
// Keep at least three useful digits of the interval half-width.
function limitDigits(estimate: number, halfWidth: number) {
  return Math.max(6, Math.ceil(Math.log10(Math.abs(estimate) / halfWidth)) + 4)
}

export function calculate(
  mode: Mode,
  input: Partial<Record<Field, string>>,
  level: number,
  lang: string
) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  const mean = mode === "mean"
  function read(key: Field, min: number, max: number, error: ErrorKey) {
    const raw = input[key]
      ?.trim()
      .replace("−", "-")
      .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
    if (!raw) return
    const parsed =
      raw.length <= 32 && !/[eE]/.test(raw) ? parseDecimalText(raw, lang) : null
    if (
      parsed?.kind === "valid" &&
      (key === "average" || key === "sd" || /^\+?\d+$/.test(parsed.value))
    ) {
      const value = Number(parsed.value)
      if (value >= min && value <= max) return value
    }
    errors[key] = error
    return undefined
  }
  const n = read("n", mean ? 2 : 1, 1e9, mean ? "meanSize" : "propSize")
  const fmt = (value: number, digits = 6) =>
    value.toLocaleString(lang, {
      maximumSignificantDigits: digits,
      notation:
        Math.abs(value) >= 1e15 || (value !== 0 && Math.abs(value) < 1e-6)
          ? "scientific"
          : "standard",
    })
  if (mean) {
    const average = read("average", -Infinity, Infinity, "number")
    const sd = read("sd", Number.MIN_VALUE, Infinity, "positive")
    if (!n || average === undefined || !sd) return { errors }
    const { lower, upper, margin, se, criticalT, df } = meanInterval(
      n,
      average,
      sd,
      level
    )
    const digits = limitDigits(average, margin)
    if (digits <= 15)
      return {
        errors,
        result: {
          lower: fmt(lower, digits),
          upper: fmt(upper, digits),
          margin: fmt(margin),
          se: fmt(se),
          criticalT: fmt(criticalT),
          df: fmt(df, 10),
        },
      }
    errors.average = "range"
  } else {
    const successes = read("successes", 0, n ?? 1e9, "count")
    if (n && successes !== undefined) {
      const { lower, upper, observed, criticalZ } = wilsonInterval(
        n,
        successes,
        level
      )
      const percent = new Intl.NumberFormat(lang, {
        style: "percent",
        maximumSignificantDigits: limitDigits(observed, (upper - lower) / 2),
      }).format
      return {
        errors,
        result: {
          lower: percent(lower),
          upper: percent(upper),
          observed: percent(observed),
          criticalZ: fmt(criticalZ),
        },
      }
    }
  }
  return { errors }
}
