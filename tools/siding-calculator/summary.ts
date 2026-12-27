/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import type { estimate } from "./core/siding"
import type { Messages } from "./client"
export function summary(
  result: ReturnType<typeof estimate>["result"],
  area: string,
  lang: string,
  m: Messages
) {
  const rows =
    result &&
    (
      ["order", "packs", "squares", "wall", "gable", "opening", "net"] as const
    ).flatMap((key) => {
      const n = result[key]
      if (!n) return []
      // Keep purchase quantities just above a boundary above it on screen too.
      const purchase = key === "order" || key === "squares"
      const digits = purchase ? 4 : 2
      const small = n.gt(0) && n.lt(0.01)
      const shown = purchase
        ? small
          ? n.toSignificantDigits(4, Decimal.ROUND_CEIL)
          : n.toDecimalPlaces(digits, Decimal.ROUND_CEIL)
        : n
      const value = new Intl.NumberFormat(
        lang,
        small
          ? { maximumSignificantDigits: 4 }
          : { maximumFractionDigits: digits }
      ).format(shown.toFixed() as `${number}`)
      return [
        {
          key,
          value:
            key === "packs" || key === "squares" ? value : value + " " + area,
        },
      ]
    })
  const copy =
    rows
      ?.map(
        ({ key, value }) =>
          m[key] +
          " · " +
          (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
      )
      .join("\n") ?? ""
  return { rows, copy }
}
