import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const example = { first: "20", second: "40", size: "2" }
export const modes = ["module", "dp", "mm", "in"] as const
export type Mode = (typeof modes)[number]
const D = Decimal.clone({ precision: 32 })
const inch = new D("25.4")
const cos20 = Math.cos(Math.PI / 9)

export function format(value: Decimal, lang: string) {
  const rounded = value.toSignificantDigits(8)
  return rounded.e < -6 || rounded.e >= 10
    ? rounded.toExponential()
    : rounded.toNumber().toLocaleString(lang, {
        useGrouping: false,
        maximumSignificantDigits: 8,
      })
}

function read(raw: string, lang: string, count = false) {
  const text = raw.trim()
  if (!text) return
  if (text.length > 48) return null
  const n = parseDecimalText(
    text.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (n.kind !== "valid") return null
  const x = new D(n.value)
  if (count) return x.isInteger() && x.gte(3) && x.lte(100000) ? x : null
  return x.gt(0) ? x : null
}

export function calculate(input: typeof example, mode: Mode, lang: string) {
  const first = read(input.first, lang, true)
  const second = read(input.second, lang, true)
  const size = read(input.size, lang)
  const invalid =
    first === null
      ? "first"
      : second === null
        ? "second"
        : size === null
          ? "size"
          : null
  if (!first || !size || second === null) return { invalid }
  const module =
    mode === "module"
      ? size
      : mode === "dp"
        ? inch.div(size)
        : size.times(mode === "in" ? inch : 1).div(first.plus(2))
  const gears = (second ? [first, second] : [first]).map((teeth) => {
    const pitch = module.times(teeth)
    return {
      teeth,
      pitch,
      outside: module.times(teeth.plus(2)),
      root: module.times(teeth.minus(2.5)),
      base: pitch.times(cos20),
    }
  })
  return {
    invalid,
    result: {
      module,
      dp: inch.div(module),
      circular: module.times(Math.PI),
      center: second && module.times(first.plus(second)).div(2),
      gears,
      warning: gears.some((g) => g.teeth.lt(18)),
    },
  }
}
