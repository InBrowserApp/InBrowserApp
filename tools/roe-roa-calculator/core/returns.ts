/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 48 })
export const blank = {
  income: "",
  equityStart: "",
  equityEnd: "",
  assetsStart: "",
  assetsEnd: "",
  equity: "",
  assets: "",
}
export type Field = keyof typeof blank
export const example = {
  ...blank,
  income: "12000",
  equityStart: "50000",
  equityEnd: "70000",
  assetsStart: "140000",
  assetsEnd: "160000",
}
export const balances = [
  ["equityStart", "equityEnd"],
  ["assetsStart", "assetsEnd"],
] as const
export const averages = ["equity", "assets"] as const

export function calculate(input: typeof blank, known: boolean, lang: string) {
  const amount = new Intl.NumberFormat(lang, { maximumFractionDigits: 16 })
  const group = amount
    .formatToParts(100000)
    .find((part) => part.type === "group")!.value
  const values: Partial<Record<Field, Decimal>> = {}
  const errors: Partial<Record<Field, "invalid" | "negative" | "excess">> = {}
  const fields: Field[] = ["income", ...(known ? averages : balances.flat())]
  for (const key of fields) {
    const raw = input[key].trim()
    if (!raw) continue
    if (
      raw.length > 48 ||
      /e/i.test(raw) ||
      raw.replace(/\P{Nd}/gu, "").length > 15
    ) {
      errors[key] = "invalid"
      continue
    }
    const text = raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(
      group.trim() ? text : text.replace(/[ \u00a0\u202f]/g, group),
      lang,
      {
        allowGrouping: !/^[+-]?[0٠०๐]/u.test(text),
      }
    )
    if (parsed.kind !== "valid") {
      errors[key] = "invalid"
      continue
    }
    const n = new D(parsed.value)
    if (key.startsWith("assets") && n.lt(0)) errors[key] = "negative"
    else values[key] = n.isZero() ? new D(0) : n
  }
  const { income, equityStart, equityEnd, assetsStart, assetsEnd } = values
  function mean(a?: Decimal, b?: Decimal) {
    return a && b && a.plus(b).div(2)
  }
  const equity = known ? values.equity : mean(equityStart, equityEnd)
  const assets = known ? values.assets : mean(assetsStart, assetsEnd)
  function compare(a: Field, b: Field) {
    if (values[a] && values[b] && values[a].gt(values[b]))
      errors[a] = errors[b] = "excess"
  }
  if (known) compare("equity", "assets")
  else {
    compare("equityStart", "assetsStart")
    compare("equityEnd", "assetsEnd")
  }
  if (Object.keys(errors).length || !income || (!equity && !assets))
    return { errors }
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 4,
  })
  function format(n: Decimal) {
    return amount.format(n.toFixed() as `${number}`)
  }
  function rate(balance?: Decimal) {
    if (!balance?.gt(0)) return
    const ratio = income!.div(balance)
    if (!ratio.isZero() && ratio.abs().lt("0.000001"))
      return (
        (ratio.lt(0) ? ">" : "<") +
        percent.format(ratio.lt(0) ? -0.000001 : 0.000001)
      )
    return percent.format(ratio.toFixed() as `${number}`)
  }
  const notes: ("noEquity" | "crossing" | "noAssets")[] = []
  if (equity?.lte(0)) notes.push("noEquity")
  else if (equity && (equityStart?.lte(0) || equityEnd?.lte(0)))
    notes.push("crossing")
  if (assets?.isZero()) notes.push("noAssets")
  return {
    errors,
    notes,
    result: {
      roe: rate(equity),
      roa: rate(assets),
      multiple:
        equity?.gt(0) && assets
          ? format(assets.div(equity).toDecimalPlaces(4)) + "×"
          : undefined,
      equity: equity && format(equity),
      assets: assets && format(assets),
    },
  }
}
