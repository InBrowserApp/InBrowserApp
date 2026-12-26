import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
const radians = D.acos(-1).div(180)
const gravity = new D("9.80665")
export const blank = { mass: "", angle: "", static: "", kinetic: "" }
export type Field = keyof typeof blank
type Issue =
  | "invalid"
  | "angleError"
  | "massError"
  | "coefficientError"
  | "orderError"

export function calculate(input: typeof blank, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const raw = input[key]
      .trim()
      .replace(/^−/, "-")
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50))
    if (!raw) return
    const parsed =
      raw.length > 20 || /e/i.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const n = new D(parsed.value)
    if (key === "mass") {
      if (n.lte(0)) errors.mass = "massError"
    } else if (key === "angle") {
      if (n.lt(0) || n.gt(90)) errors.angle = "angleError"
    } else if (n.lt(0)) errors[key] = "coefficientError"
    return errors[key] ? undefined : n.abs()
  }
  const mass = read("mass")
  const angle = read("angle")
  const muS = read("static")
  const muK = read("kinetic")
  if (muS && muK && muK.gt(muS)) errors.kinetic = "orderError"
  const degrees = angle?.toNumber()
  if (!mass || !angle || !muS || !muK || errors.kinetic)
    return { errors, degrees, result: null }
  const theta = angle.mul(radians)
  const sine = theta.sin()
  // Preserve the exact balance at 45° and zero contact force at 90°.
  const cosine = angle.eq(90) ? new D(0) : angle.eq(45) ? sine : theta.cos()
  const weight = mass.mul(gravity)
  const normal = weight.mul(cosine)
  const downhill = weight.mul(sine)
  const maximum = normal.mul(muS)
  const slides = downhill.gt(maximum)
  const friction = slides ? normal.mul(muK) : downhill
  const net = downhill.minus(friction)
  const acceleration = net.div(mass)
  return {
    errors,
    degrees: angle.toNumber(),
    result: {
      slides,
      weight,
      normal,
      downhill,
      maximum,
      friction,
      net,
      acceleration,
    },
  }
}
