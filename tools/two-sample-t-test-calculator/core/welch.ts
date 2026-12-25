import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"
import { pt, qt } from "lib-r-math.js"

export const example = {
  a: { n: "30", mean: "85", sd: "10" },
  b: { n: "25", mean: "79", sd: "12" },
}
const issues = { n: "sizeError", mean: "meanError", sd: "sdError" } as const
type Group = keyof typeof example
type Field = keyof typeof example.a
type Sample = { n: number; mean: string; sd: number }
export function welch(a: Sample, b: Sample) {
  // Subtract decimal means before conversion so close observations keep their difference.
  const difference = new Decimal(a.mean).minus(b.mean).toNumber()
  const v1 = a.sd ** 2 / a.n
  const v2 = b.sd ** 2 / b.n
  const se = Math.sqrt(v1 + v2)
  const df = (v1 + v2) ** 2 / (v1 ** 2 / (a.n - 1) + v2 ** 2 / (b.n - 1))
  const t = difference / se
  const p = 2 * pt(-Math.abs(t), df)
  const margin = -qt(0.025, df) * se
  return { difference, df, se, t, p, margin }
}

export function calculate(input: typeof example, lang: string) {
  type Errors = Partial<Record<Field, (typeof issues)[Field]>>
  const errors: Record<Group, Errors> = { a: {}, b: {} }
  function sample(group: Group) {
    function read(key: Field) {
      const raw = input[group][key]
        .trim()
        .replace("−", "-")
        .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
        .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
      if (!raw) return
      const parsed =
        raw.length <= 32 && !/[eE]/.test(raw)
          ? parseDecimalText(raw, lang)
          : null
      if (parsed?.kind === "valid") {
        const value = parsed.value
        if (
          key === "n"
            ? /^\+?\d+$/.test(value) &&
              Number(value) >= 2 &&
              Number(value) <= 1e9
            : new Decimal(value).sd() <= 15 &&
              (key === "mean" || Number(value) > 0)
        )
          return value
      }
      errors[group][key] = issues[key]
      return undefined
    }
    const n = read("n"),
      mean = read("mean"),
      sd = read("sd")
    if (n && mean && sd) return { n: Number(n), mean, sd: Number(sd) }
    return undefined
  }
  const a = sample("a"),
    b = sample("b")
  if (!a || !b) return { errors }
  const { difference, df, se, t, p, margin } = welch(a, b)
  const digits = Math.max(
    6,
    Math.ceil(Math.log10(Math.abs(difference) / margin)) + 4
  )
  if (digits > 15) return { errors, precision: true }
  const fmt = (value: number, maximumSignificantDigits = 6) =>
    (value === 0 ? 0 : value).toLocaleString(lang, {
      maximumSignificantDigits,
      notation:
        Math.abs(value) >= 1e12 || (value !== 0 && Math.abs(value) < 1e-5)
          ? "scientific"
          : "standard",
    })
  // Avoid rounding opposite sides of the 95% interval’s threshold to the same p-value.
  const pDigits = Number(p.toPrecision(6)) === 0.05 ? 15 : 6
  return {
    errors,
    result: {
      p: p < 1e-6 ? "< " + fmt(1e-6) : fmt(p, pDigits),
      difference: fmt(difference, digits),
      interval:
        "[" +
        fmt(difference - margin, digits) +
        "; " +
        fmt(difference + margin, digits) +
        "]",
      t: fmt(t),
      df: fmt(df, 10),
      se: fmt(se),
    },
  }
}
