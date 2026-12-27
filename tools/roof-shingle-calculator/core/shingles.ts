import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 48 })
export type Unit = "ft" | "m"
export type Basis = "perSquare" | "perPack"
export const examples = {
  ft: {
    area: 1500,
    waste: 10,
    perSquare: 3,
    perPack: 32,
    starter: 160,
    starterPack: 109,
    cap: 48,
    capPack: 29.53,
  },
  m: {
    area: 140,
    waste: 10,
    perSquare: 3,
    perPack: 3.1,
    starter: 50,
    starterPack: 33,
    cap: 15,
    capPack: 9,
  },
}
export type Key = keyof typeof examples.ft
export type Inputs = Record<Key, string>

export function calculate(
  input: Inputs,
  unit: Unit,
  basis: Basis,
  lang: string
) {
  const errors: Partial<Record<Key, "positive" | "percent" | "invalid">> = {}
  function read(key: Key) {
    const raw = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed = parseDecimalText(
      lang === "ar" ? raw.replace(".", "٫") : raw,
      lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind !== "valid" ||
      /e/i.test(raw) ||
      raw.match(/\p{Nd}/gu)!.length > 12
    ) {
      errors[key] = "invalid"
      return
    }
    const value = new D(parsed.value)
    if (key === "waste") {
      if (value.lt(0) || value.gt(100)) errors[key] = "percent"
    } else if (value.lte(0)) errors[key] = "positive"
    return value
  }
  const area = read("area")
  const waste = read("waste")
  const coverage = read(basis)
  let missing = false
  function run(key: "starter" | "cap") {
    const length = read(key)
    if (!length) return
    const packKey = `${key}Pack` as const
    const pack = read(packKey)
    if (!pack && !errors[packKey]) missing = true
    return pack?.gt(0) ? length.div(pack).ceil() : undefined
  }
  const strips = run("starter")
  const caps = run("cap")
  if (Object.keys(errors).length || !area || !waste || !coverage || missing)
    return { errors, missing }
  const target = area.mul(waste.plus(100)).div(100)
  const squares = target.div(unit === "ft" ? 100 : "9.290304")
  const field = (
    basis === "perSquare" ? squares.mul(coverage) : target.div(coverage)
  ).ceil()
  return {
    errors,
    missing,
    result: {
      target,
      squares,
      field,
      strips,
      caps,
    },
  }
}
