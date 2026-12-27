/// <reference lib="es2023.intl" />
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
      const value = new Intl.NumberFormat(
        lang,
        n.gt(0) && n.lt(0.01)
          ? { maximumSignificantDigits: 3 }
          : { maximumFractionDigits: 2 }
      ).format(n.toFixed() as `${number}`)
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
