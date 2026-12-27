/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 48 })
export const blank = {
  total: "",
  short: "",
  long: "",
  liabilities: "",
  equity: "",
}
export const example = {
  total: "60000",
  short: "20000",
  long: "40000",
  liabilities: "100000",
  equity: "80000",
}
export const bases = ["total", "split", "liabilities"] as const
export type Basis = (typeof bases)[number]
export type Field = keyof typeof blank

export function fields(basis: Basis): Field[] {
  return basis === "split" ? ["short", "long", "equity"] : [basis, "equity"]
}

export function calculate(input: typeof blank, basis: Basis, lang: string) {
  const amount = new Intl.NumberFormat(lang, { maximumFractionDigits: 16 })
  const group = amount
    .formatToParts(100000)
    .find((part) => part.type === "group")!.value
  const values: Partial<Record<Field, Decimal>> = {}
  const errors: Partial<
    Record<Field, "invalid" | "negative" | "zero" | "deficit">
  > = {}
  for (const key of fields(basis)) {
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
    if (key === "equity" && n.lte(0))
      errors[key] = n.isZero() ? "zero" : "deficit"
    else if (n.lt(0)) errors[key] = "negative"
    else values[key] = n.abs()
  }
  const { short, long, equity } = values
  const debt =
    basis === "split" ? short && long && short.plus(long) : values[basis]
  if (!debt || !equity) return { errors }
  const ratio = debt.div(equity)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 4,
  })
  function format(n: Decimal) {
    return amount.format(n.toFixed() as `${number}`)
  }
  return {
    errors,
    result: {
      multiple:
        (ratio.gt(0) && ratio.lt("0.0001")
          ? "<" + amount.format(0.0001)
          : format(ratio.toDecimalPlaces(4))) + "×",
      percent:
        ratio.gt(0) && ratio.lt("0.000001")
          ? "<" + percent.format(0.000001)
          : percent.format(ratio.toFixed() as `${number}`),
      debt: format(debt),
      equity: format(equity),
    },
  }
}
