import { parseDecimalText } from "@workspace/localized-number"

const turn = 2 * Math.PI
const linearUnits = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, "ft/s": 0.3048 }
const angularUnits = { rpm: turn / 60, "rad/s": 1, Hz: turn }
export const units = {
  radius: { m: 1, cm: 0.01, mm: 0.001, ft: 0.3048, in: 0.0254 },
  speed: { ...linearUnits, ...angularUnits },
  mass: { kg: 1, g: 0.001, lb: 0.45359237 },
}
export type Field = keyof typeof units
export type Inputs = Record<Field, string>
export type Selection = { [K in Field]: keyof (typeof units)[K] }

export function format(n: number, lang: string) {
  const scientific = n > 0 && (n < 1e-5 || n >= 1e9)
  const [mantissa, exponent] = (
    scientific ? n.toExponential(8) : String(n)
  ).split("e")
  return (
    Number(mantissa).toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 9,
    }) + (exponent ? "e" + exponent : "")
  )
}

export function calculate(input: Inputs, unit: Selection, lang: string) {
  const errors: Partial<Record<Field, boolean>> = {}
  // Bound full-width normalization before processing a large paste.
  if (Object.values(input).some((raw) => raw.length > 1024))
    return { errors, limit: true }
  function read(key: Field) {
    const parsed = parseDecimalText(
      input[key].replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    if (parsed.kind === "empty") return
    if (parsed.kind === "valid" && Number(parsed.value) > 0)
      return Number(parsed.value)
    errors[key] = true
    return
  }
  const r = read("radius"),
    v = read("speed"),
    m = read("mass")
  if (!r || !v || errors.mass) return { errors }
  const radius = r * units.radius[unit.radius]
  const speed = v * units.speed[unit.speed]
  const rotation = unit.speed in angularUnits
  const angular = rotation ? speed : speed / radius
  const linear = rotation ? speed * radius : speed
  const acceleration = linear * angular
  const mass = m === undefined ? undefined : m * units.mass[unit.mass]
  const result = {
    force: mass === undefined ? undefined : mass * acceleration,
    acceleration,
    gravity: acceleration / 9.80665,
    linear,
    angular,
    rpm: angular / angularUnits.rpm,
    period: turn / angular,
  }
  if (
    [radius, mass, ...Object.values(result)].some(
      (n) => n !== undefined && (!Number.isFinite(n) || n < 2 ** -1022)
    )
  )
    return { errors, limit: true }
  return { errors, result }
}
