import Decimal from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

export type Mode = "elastic" | "stick" | "custom"
export const blank = { m1: "", m2: "", u1: "", u2: "", e: "" }
export type Inputs = typeof blank
export const example = { m1: "2", m2: "1", u1: "3", u2: "0", e: "0.5" }

// Leave room for products of masses and squared velocities before division.
const D = Decimal.clone({ precision: 180 })
export function calculate(values: Inputs, mode: Mode, lang: string) {
  const errors: Partial<
    Record<keyof Inputs, "invalid" | "positive" | "range" | "tooLong">
  > = {}
  function read(key: keyof Inputs) {
    const raw = values[key].trim()
    if (!raw) return
    if (raw.length > 24) {
      errors[key] = "tooLong"
      return
    }
    const text = readCell(raw, lang)
    if (!text) {
      errors[key] = "invalid"
      return
    }
    const n = new D(text)
    if ((key === "m1" || key === "m2") && n.lte(0)) errors[key] = "positive"
    if (key === "e" && (n.lt(0) || n.gt(1))) errors.e = "range"
    return n
  }
  const m1 = read("m1"),
    m2 = read("m2"),
    u1 = read("u1"),
    u2 = read("u2")
  const e = mode === "custom" ? read("e") : new D(mode === "elastic" ? 1 : 0)
  if (!m1 || !m2 || !u1 || !u2 || !e || Object.keys(errors).length)
    return { errors }
  const closing = u1.minus(u2)
  if (closing.lte(0)) return { errors, apart: true }
  const mass = m1.plus(m2)
  const momentum = m1.mul(u1).plus(m2.mul(u2))
  const separation = closing.mul(e)
  const v1 = momentum.minus(m2.mul(separation)).div(mass)
  const v2 = momentum.plus(m1.mul(separation)).div(mass)
  const before = m1
    .mul(u1.pow(2))
    .plus(m2.mul(u2.pow(2)))
    .div(2)
  // Compute each energy directly to preserve tiny losses and near-total losses.
  const relative = m1.mul(m2)
  const after = momentum
    .pow(2)
    .plus(relative.mul(separation.pow(2)))
    .div(mass.mul(2))
  const lost = relative
    .mul(closing.pow(2))
    .mul(new D(1).minus(e.pow(2)))
    .div(mass.mul(2))
  return { errors, result: { v1, v2, momentum, before, after, lost } }
}
