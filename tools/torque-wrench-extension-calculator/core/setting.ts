/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 40 })
export const fields = ["torque", "angle", "length", "offset"] as const
type Field = (typeof fields)[number]
export type Inputs = Record<Field, string>
type ErrorKey = "angleError" | "numberError" | "geometry"

function cosine(angle: Decimal) {
  // Remove trig residuals at exact right angles and zero-length boundaries.
  if (angle.eq(90)) return new D(0)
  if (angle.eq(120)) return new D("-0.5")
  return angle.mul(D.acos(-1)).div(180).cos()
}

export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  const format = new Intl.NumberFormat(lang, { maximumSignificantDigits: 9 })
  const group = format
    .formatToParts(100000)
    .find((p) => p.type === "group")!.value
  function read(key: Field) {
    const angle = key === "angle"
    const raw = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed =
      raw.length <= 30
        ? parseDecimalText(
            angle
              ? raw.replace(/°$/, "")
              : raw.replace(/[ \u00a0\u202f]/g, group),
            lang,
            { allowGrouping: !angle }
          )
        : null
    if (
      parsed?.kind === "valid" &&
      /^\+?\d+(?:\.\d{0,4})?$/.test(parsed.value)
    ) {
      const n = new D(parsed.value)
      if (angle ? n.lte(180) : n.gt(0) && n.lt(1e9)) return n
    }
    errors[key] = angle ? "angleError" : "numberError"
    return undefined
  }
  const torque = read("torque"),
    angle = read("angle"),
    length = read("length"),
    offset = read("offset")
  const degrees = angle?.toNumber()
  if (!length || !offset || !angle) return { errors, degrees }
  const effective = length.plus(offset.mul(cosine(angle)))
  if (effective.lte(0)) errors.angle = "geometry"
  if (!torque || errors.angle) return { errors, degrees }
  const factor = length.div(effective)
  // At a right angle the input torque and length pass through unchanged.
  const output =
    degrees === 90
      ? new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
      : format
  const show = (n: Decimal) => output.format(n.toFixed() as `${number}`)
  return {
    errors,
    degrees,
    result: {
      setting: show(torque.mul(factor)),
      factor: show(factor),
      effective: show(effective),
    },
  }
}
