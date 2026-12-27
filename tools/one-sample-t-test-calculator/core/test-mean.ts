import { readCell } from "@workspace/localized-number/cells"
import { Decimal } from "decimal.js"
import { pt, qt } from "lib-r-math.js"

export const examples = {
  raw: { data: "29 30 31 32 32 33 34 35", target: "30" },
  summary: { n: "8", mean: "32", sd: "2", target: "30" },
}
export type Alternative = "two" | "less" | "greater"
type Sample =
  | typeof examples.summary
  | { data: ReturnType<typeof observations>; target: string }
type Field = "data" | "target" | "n" | "mean" | "sd"

// Keep sums and squares exact for up to 10,000 decimal inputs of 32 characters.
const D = Decimal.clone({ precision: 150 })

function readNumber(raw: string, lang: string) {
  return raw.length <= 32 ? readCell(raw, lang) : null
}

export function observations(data: string, lang: string) {
  if (data.length > 256000) return { error: "limit" } as const
  let sum = new D(0)
  let squares = new D(0)
  let n = 0
  for (const [index, line] of data.split(/\r\n?|\n/).entries()) {
    for (const token of line.trim().split(/[ \t　;；؛]+/u)) {
      if (!token) continue
      if (++n > 10000) return { error: "limit" } as const
      const value = readNumber(token, lang)
      if (value === null) return { error: "invalid", row: index + 1 } as const
      const x = new D(value)
      sum = sum.plus(x)
      squares = squares.plus(x.times(x))
    }
  }
  if (!n) return { error: "empty" } as const
  if (n < 2) return { error: "few" } as const
  const variance = squares
    .times(n)
    .minus(sum.times(sum))
    .div(n * (n - 1))
  if (variance.isZero()) return { error: "constant" } as const
  return { n, mean: sum.div(n), sd: Math.sqrt(variance.toNumber()) }
}

export function calculate(
  input: Sample,
  alternative: Alternative,
  lang: string
) {
  const errors: Partial<
    Record<
      Field,
      | "invalid"
      | "limit"
      | "few"
      | "constant"
      | "numberError"
      | "sizeError"
      | "sdError"
    >
  > = {}
  let row: number | undefined
  function field(key: Exclude<Field, "data">, text: string) {
    const raw = text.trim()
    if (!raw) return
    const value = readNumber(raw, lang)
    if (key === "n") {
      if (value && /^\+?\d+$/.test(value) && +value >= 2 && +value <= 1000000)
        return value
      errors.n = "sizeError"
    } else if (key === "sd") {
      if (value && +value > 0) return value
      errors.sd = "sdError"
    } else if (value !== null) return value
    else errors[key] = "numberError"
    return undefined
  }
  const target = field("target", input.target)
  function sample() {
    if ("data" in input) {
      const parsed = input.data
      if (!parsed.error) return parsed
      if (parsed.error !== "empty") errors.data = parsed.error
      row = parsed.row
      return
    }
    const n = field("n", input.n)
    const mean = field("mean", input.mean)
    const sd = field("sd", input.sd)
    if (n && mean && sd) return { n: +n, mean: new D(mean), sd: +sd }
    return undefined
  }
  const stats = sample()
  if (!stats || !target) return { errors, row }
  const { n, mean, sd } = stats
  const df = n - 1
  const se = sd / Math.sqrt(n)
  const difference = mean.minus(target).toNumber()
  const t = difference / se
  const margin = -qt(0.025, df) * se
  const center = mean.toNumber()
  const digits = Math.max(
    6,
    Math.ceil(Math.log10(Math.abs(center) / margin)) + 4
  )
  if (digits > 15) return { errors, precision: true }
  const p =
    alternative === "two"
      ? 2 * pt(-Math.abs(t), df)
      : pt(alternative === "less" ? t : -t, df)
  return {
    errors,
    result: {
      n,
      mean: center,
      sd,
      target: +target,
      difference,
      t,
      df,
      p,
      low: center - margin,
      high: center + margin,
      digits,
    },
  }
}

export function formatResult(
  r: NonNullable<ReturnType<typeof calculate>["result"]>,
  lang: string
) {
  const fmt = (x: number, maximumSignificantDigits = 6) =>
    (x || 0).toLocaleString(lang, {
      maximumSignificantDigits,
      notation:
        Math.abs(x) >= 1e12 || (x !== 0 && Math.abs(x) < 1e-5)
          ? "scientific"
          : "standard",
    })
  // Keep rounding from moving the mean or a confidence limit across the target.
  function relative(x: number) {
    const rounded = new D(x)
      .toSignificantDigits(r.digits, Decimal.ROUND_HALF_UP)
      .toNumber()
    return fmt(
      x,
      Math.sign(rounded - r.target) === Math.sign(x - r.target) ? r.digits : 17
    )
  }
  const p = r.p
  const close = [0.1, 0.05, 0.01, 0.001].includes(Number(p.toPrecision(6)))
  return {
    p:
      p < 1e-12
        ? "< " + fmt(1e-12)
        : p > 1 - 1e-12 && r.t !== 0
          ? "> " + fmt(1 - 1e-12, 12)
          : fmt(p, close ? 17 : p > 0.99999 ? 12 : 6),
    difference: fmt(r.difference),
    interval: "[" + relative(r.low) + "; " + relative(r.high) + "]",
    t: fmt(r.t),
    df: fmt(r.df),
    n: fmt(r.n),
    mean: relative(r.mean),
    sd: fmt(r.sd),
    target: fmt(r.target, 17),
  }
}
