import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"
import { beta } from "lib-r-math.js"

export const example = {
  a: { n: "20", mean: "85", sd: "10" },
  b: { n: "20", mean: "80", sd: "10" },
}
const issues = { n: "sizeError", mean: "meanError", sd: "sdError" } as const
type Group = keyof typeof example
type Field = keyof typeof example.a
type Sample = { n: number; mean: string; sd: number }
export function effectSize(a: Sample, b: Sample) {
  const df = a.n + b.n - 2
  const pooled = Math.sqrt(((a.n - 1) * a.sd ** 2 + (b.n - 1) * b.sd ** 2) / df)
  if (!pooled) return null
  const difference = new Decimal(a.mean).minus(b.mean).toNumber()
  const d = difference / pooled
  // The beta identity for Hedges' exact J avoids overflow in the gamma ratio.
  const correction = Math.sqrt((2 * Math.PI) / df) / beta((df - 1) / 2, 0.5)
  return { difference, pooled, d, g: d * correction }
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
              (key === "mean" || Number(value) >= 0)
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
  const effect = effectSize(a, b)
  if (!effect) return { errors, zero: true }
  const fmt = (value: number) =>
    (value === 0 ? 0 : value).toLocaleString(lang, {
      maximumSignificantDigits: 6,
      notation:
        Math.abs(value) >= 1e12 || (value !== 0 && Math.abs(value) < 1e-5)
          ? "scientific"
          : "standard",
    })
  return {
    errors,
    result: {
      d: fmt(effect.d),
      g: fmt(effect.g),
      difference: fmt(effect.difference),
      pooled: fmt(effect.pooled),
    },
  }
}
