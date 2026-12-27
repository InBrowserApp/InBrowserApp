/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"
const D = Decimal.clone({ precision: 50 })
export const blank = {
  market: "",
  debt: "",
  cash: "",
  preferred: "",
  minority: "",
  ebitda: "",
}
export const example = {
  market: "800",
  debt: "250",
  cash: "100",
  preferred: "20",
  minority: "30",
  ebitda: "125",
}
export type Field = keyof typeof blank
export const fields = Object.keys(blank) as Field[]
export function calculate(input: typeof blank, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "nonnegative">> = {}
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const raw = input[key].trim()
    if (!raw) continue
    const parsed =
      raw.length <= 48 &&
      parseDecimalText(
        raw
          .replaceAll("−", "-")
          .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
        lang,
        { allowGrouping: false }
      )
    if (
      !parsed ||
      parsed.kind !== "valid" ||
      /e/i.test(raw) ||
      raw.replace(/\P{Nd}/gu, "").length > 15
    ) {
      errors[key] = "invalid"
      continue
    }
    const n = new D(parsed.value)
    if (key !== "ebitda" && n.lt(0)) {
      errors[key] = "nonnegative"
      continue
    }
    values[key] = n
  }
  const { market, debt, cash, preferred, minority, ebitda } = values
  if (!market || !debt || !cash || errors.preferred || errors.minority)
    return { errors }
  const net = debt.minus(cash)
  const ev = market
    .plus(net)
    .plus(preferred ?? 0)
    .plus(minority ?? 0)
  function format(n: Decimal, ratio = false) {
    const small = !n.isZero() && n.abs().lt(0.0001)
    return new Intl.NumberFormat(lang, {
      ...(ratio
        ? { maximumSignificantDigits: 6 }
        : { maximumFractionDigits: 15 }),
      notation: small ? "scientific" : "standard",
    }).format(n.toFixed() as `${number}`)
  }
  const notes: ("negative" | "loss" | "zero")[] = []
  if (ev.lt(0)) notes.push("negative")
  if (ebitda?.lte(0)) notes.push(ebitda.isZero() ? "zero" : "loss")
  return {
    errors,
    result: {
      ev: format(ev),
      net: format(net),
      ratio: ebitda?.gt(0) ? format(ev.div(ebitda), true) + "×" : undefined,
      notes,
    },
  }
}
