/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const example = {
  stages: [{ id: 1, driver: "12", driven: "36" }],
  speed: "1200",
  torque: "2",
}
export const blank = {
  stages: [{ id: 1, driver: "", driven: "" }],
  speed: "",
  torque: "",
}
const D = Decimal.clone({ precision: 40 })

function reduce(n: bigint, d: bigint) {
  let a = n,
    b = d
  while (b) [a, b] = [b, a % b]
  return { n: n / a, d: d / a }
}

export function calculate(input: typeof example, lang: string) {
  const errors: Record<string, "teethError" | "numberError"> = {}
  const digits = new Intl.NumberFormat(lang, { maximumSignificantDigits: 9 })
  const group = digits
    .formatToParts(10000)
    .find((p) => p.type === "group")?.value
  function read(key: string, text: string, teeth = false) {
    const raw =
      group && !group.trim()
        ? text.trim().replace(/[ \u00a0\u202f]/g, group)
        : text.trim()
    if (!raw) return
    const parsed =
      raw.length <= 24 && !/[Ee]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: true })
        : null
    const value = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (
      value &&
      (teeth
        ? value.isInteger() && value.gte(1) && value.lte(1000000)
        : value.gte(0))
    )
      return value.abs()
    errors[key] = teeth ? "teethError" : "numberError"
    return undefined
  }
  const speed = read("speed", input.speed),
    torque = read("torque", input.torque)
  const whole = new Intl.NumberFormat(lang, { useGrouping: false })
  const ratio = (n: bigint, d: bigint) =>
    whole.format(n) + ":" + whole.format(d)
  const number = (v: Decimal) => digits.format(v.toFixed() as `${number}`)
  let n = 1n,
    d = 1n
  const rows: string[] = []
  for (const stage of input.stages) {
    const driver = read("driver" + stage.id, stage.driver, true)
    const driven = read("driven" + stage.id, stage.driven, true)
    if (!driver || !driven) continue
    const pair = reduce(BigInt(driven.toNumber()), BigInt(driver.toNumber()))
    n *= pair.n
    d *= pair.d
    rows.push(ratio(pair.n, pair.d))
  }
  if (rows.length !== input.stages.length) return { errors }
  const total = reduce(n, d)
  const factor = new D(n.toString()).div(d.toString())
  const change: "reduction" | "increase" | "equal" =
    n > d ? "reduction" : n < d ? "increase" : "equal"
  const direction: "opposite" | "same" =
    input.stages.length % 2 ? "opposite" : "same"
  return {
    errors,
    result: {
      ratio: ratio(total.n, total.d),
      factor:
        total.d === 1n ? undefined : number(factor) + ":" + whole.format(1),
      change,
      direction,
      outSpeed: speed && number(speed.div(factor)),
      outTorque: torque && number(torque.times(factor)),
      rows,
    } as const,
  }
}
