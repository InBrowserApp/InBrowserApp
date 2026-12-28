import { parseDecimalText } from "@workspace/localized-number"

export const advanced = ["area", "rolling", "density", "efficiency"] as const
export type Field =
  | "mass"
  | "speed"
  | "power"
  | "grade"
  | "wind"
  | (typeof advanced)[number]
export type Method = "watts" | "velocity"
type Input = Record<Field, string | number> & {
  speedUnit: string
  massUnit: string
}
// Numeric inputs are in SI units. Keep raw text while the user edits a field.
export const initial: Input = {
  speedUnit: "km/h",
  massUnit: "kg",
  speed: 30 / 3.6,
  power: 200,
  mass: 85,
  grade: 0,
  wind: 0,
  area: 0.32,
  rolling: 0.005,
  density: 1.225,
  efficiency: 97,
}
export function scale(input: Input, k: Field) {
  if (k === "speed" || k === "wind")
    return input.speedUnit === "mph" ? 0.44704 : 1 / 3.6
  return k === "mass" && input.massUnit === "lb" ? 0.45359237 : 1
}
export function display(input: Input, k: Field, lang: string) {
  const v = input[k]
  return typeof v === "string"
    ? v
    : (v / scale(input, k)).toLocaleString(lang, {
        useGrouping: false,
        maximumSignificantDigits: 6,
      })
}
function read(input: Input, k: Field, lang: string) {
  const value = input[k]
  if (typeof value === "number") return value
  const raw = value.trim()
  if (!raw) return
  if (
    raw.length > 48 ||
    /e/i.test(raw) ||
    raw.replace(/\P{Nd}/gu, "").length > 12
  )
    return NaN
  const n = parseDecimalText(
    raw
      .replaceAll("−", "-")
      .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  return n.kind === "valid" ? Number(n.value) * scale(input, k) : NaN
}
export function changeUnit(
  input: Input,
  key: "massUnit" | "speedUnit",
  unit: string,
  lang: string
) {
  const next = { ...input, [key]: unit }
  for (const k of key === "massUnit"
    ? (["mass"] as const)
    : (["speed", "wind"] as const)) {
    const n = read(input, k, lang)
    if (n !== undefined && Number.isFinite(n)) next[k] = n
  }
  return next
}
type Conditions = Record<Exclude<Field, "power" | "speed">, number>
// Ignore roundoff when opposing forces cancel, without cutting off small forces.
function balance(a: number, b: number) {
  return Math.abs(a + b) <= 8 * Number.EPSILON * (Math.abs(a) + Math.abs(b))
    ? 0
    : a + b
}
export function ride(c: Conditions, method: Method, target: number) {
  const slope = c.grade / 100
  const normal = (c.mass * 9.80665) / Math.hypot(1, slope)
  const road = normal * balance(slope, c.rolling)
  const aero = (c.area * c.density) / 2
  const efficiency = c.efficiency / 100
  const drag = (v: number) => aero * (v + c.wind) * Math.abs(v + c.wind)
  const resistance = (v: number) => balance(road, drag(v))
  function findSpeed() {
    if (target === 0 && resistance(0) >= 0) return 0
    // Resistance increases with speed. Pedal force at fixed power decreases.
    let low = 0,
      high = 1
    const wheel = target * efficiency
    while (resistance(high) * high < wheel) high *= 2
    while (true) {
      const v = (low + high) / 2
      if (v === low || v === high) return v
      if (resistance(v) * v < wheel) low = v
      else high = v
    }
  }
  const speed = method === "velocity" ? findSpeed() : target
  const wheel = speed * resistance(speed)
  const power = method === "velocity" ? target : Math.max(0, wheel) / efficiency
  return {
    speed,
    power,
    drag: drag(speed) * speed,
    gravity: normal * slope * speed,
    tires: normal * c.rolling * speed,
    loss: power * (1 - efficiency),
    brake: method === "watts" ? Math.max(0, -wheel) : 0,
  }
}
export function calculate(input: Input, method: Method, lang: string) {
  const errors: Partial<
    Record<Field, "invalid" | "positive" | "nonnegative" | "percent">
  > = {}
  const target = method === "watts" ? "speed" : "power"
  const values: Partial<Record<Field, number>> = {}
  for (const k of [target, "mass", "grade", "wind", ...advanced] as const) {
    const n = read(input, k, lang)
    if (n === undefined) continue
    if (!Number.isFinite(n)) errors[k] = "invalid"
    else if (k === "efficiency" && (n <= 0 || n > 100)) errors[k] = "percent"
    else if ((k === "rolling" || k === "power") && n < 0)
      errors[k] = "nonnegative"
    else if (
      k !== "rolling" &&
      k !== "power" &&
      k !== "grade" &&
      k !== "wind" &&
      n <= 0
    )
      errors[k] = "positive"
    else values[k] = n
  }
  const { mass, grade, wind, area, rolling, density, efficiency } = values
  const known = values[target]
  if (
    !mass ||
    grade === undefined ||
    wind === undefined ||
    !area ||
    rolling === undefined ||
    !density ||
    !efficiency ||
    known === undefined
  )
    return { errors }
  return {
    errors,
    result: ride(
      { mass, grade, wind, area, rolling, density, efficiency },
      method,
      known
    ),
  }
}
