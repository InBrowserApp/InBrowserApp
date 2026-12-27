/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { tire } from "@tool/tire-size-calculator/tire"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 40 })
export type Inputs = {
  known: "speed" | "rpm"
  speed: string
  rpm: string
  unit: "km/h" | "mph"
  method: "tire" | "measured"
  tire: string
  measured: string
  final: string
  gears: string[]
}
export function example(lang: string): Inputs {
  return {
    known: "speed",
    speed: "100",
    rpm: "3000",
    unit: "km/h",
    method: "tire",
    tire: "205/55 R16",
    measured: "",
    final: "4",
    gears: [3.5, 2.1, 1.4, 1, 0.8].map((v) => v.toLocaleString(lang)),
  }
}
export function calculate(input: Inputs, lang: string) {
  const invalid: string[] = []
  function number(raw: string, key: string, allowZero = false) {
    const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) return
    const parsed =
      text.length <= 12 && !/e/i.test(text)
        ? parseDecimalText(text, lang, { allowGrouping: false })
        : null
    const value = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (!value || value.lt(0) || (!allowZero && value.isZero())) {
      invalid.push(key)
      return
    }
    return value.abs()
  }
  const { known, unit } = input
  const given = number(input[known], known, true)
  const final = number(input.final, "final")
  const gears = input.gears.map((v, i) => number(v, "gear" + i))
  const circumference =
    input.method === "measured"
      ? number(input.measured, "measured")
      : input.tire.length <= 64
        ? tire(input.tire)?.circumference
        : undefined
  const codeError =
    input.method === "tire" && !!input.tire.trim() && !circumference
  if (!given || !circumference || !final || gears.some((g) => !g))
    return { invalid, codeError }
  const fmt = (value: Decimal, places: number) => {
    const rounded = value.toDecimalPlaces(places)
    const scientific = (!value.isZero() && rounded.isZero()) || value.e >= 12
    return new Intl.NumberFormat(
      lang,
      scientific
        ? { notation: "scientific", maximumSignificantDigits: 6 }
        : { useGrouping: false, maximumFractionDigits: places }
    ).format(value.toFixed() as `${number}`)
  }
  // Distance traveled in millimeters per hour at one wheel RPM.
  const travel = circumference.mul(60)
  const rows = gears.map((gear, i) => {
    const ratio = gear!.mul(final)
    const values = []
    if (known === "speed") {
      const rpm = given
        .mul(unit === "mph" ? 1609344 : 1000000)
        .mul(ratio)
        .div(travel)
      values.push(fmt(rpm, 0))
    } else {
      const distance = given.mul(travel).div(ratio)
      values.push(fmt(distance.div(1000000), 2), fmt(distance.div(1609344), 2))
    }
    return [(i + 1).toLocaleString(lang), fmt(ratio, 6), ...values]
  })
  return {
    invalid,
    codeError,
    rows,
    circumference:
      (input.method === "measured"
        ? input.measured.trim()
        : fmt(circumference, 2)) + " mm",
  }
}
