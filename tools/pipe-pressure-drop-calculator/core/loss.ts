import { parseDecimalText } from "@workspace/localized-number"

export const fields = [
  "flow",
  "diameter",
  "length",
  "roughness",
  "density",
  "viscosity",
] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const units: Record<Field, Record<string, number>> = {
  flow: {
    "L/min": 1 / 60000,
    "L/s": 0.001,
    "m³/h": 1 / 3600,
    "m³/s": 1,
    "US GPM": 0.0000630901964,
  },
  diameter: { mm: 0.001, cm: 0.01, m: 1, in: 0.0254 },
  length: { m: 1, ft: 0.3048, km: 1000 },
  roughness: { mm: 0.001, µm: 0.000001, in: 0.0254 },
  density: { "kg/m³": 1 },
  viscosity: { mPa·s: 0.001, Pa·s: 1, cP: 0.001 },
}
export const defaults: Values = {
  flow: "L/min",
  diameter: "mm",
  length: "m",
  roughness: "mm",
  density: "kg/m³",
  viscosity: "mPa·s",
}

function colebrook(re: number, relative: number) {
  // Iterate x = 1/√f. The right side is contractive over the turbulent range used here.
  let x = 7
  for (let i = 0; i < 24; i++)
    x = -2 * Math.log10(relative / 3.7 + (2.51 * x) / re)
  return 1 / (x * x)
}
export function calculate(input: Values, selected: Values, lang: string) {
  const errors: Partial<Record<Field, "positive" | "limit">> = {}
  function read(k: Field) {
    const raw = input[k]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    if (raw.length <= 18 && !/e/i.test(raw)) {
      const parsed = parseDecimalText(
        lang === "ar" ? raw.replace(".", "٫") : raw,
        lang,
        { allowGrouping: false }
      )
      if (parsed.kind === "valid") {
        const n = Number(parsed.value)
        if (n > 0 || (k === "roughness" && n === 0))
          return n * units[k][selected[k]]!
      }
    }
    errors[k] = k === "roughness" ? "limit" : "positive"
    return
  }
  const flow = read("flow")
  const diameter = read("diameter")
  const length = read("length")
  const roughness = read("roughness")
  const density = read("density")
  const viscosity = read("viscosity")
  if (
    diameter &&
    roughness !== undefined &&
    roughness / diameter > 0.05 + Number.EPSILON
  )
    errors.roughness = "limit"
  if (
    !flow ||
    !diameter ||
    !length ||
    roughness === undefined ||
    errors.roughness ||
    !density ||
    !viscosity
  )
    return { errors }
  const velocity = (4 * flow) / (Math.PI * diameter ** 2)
  const re = (density * velocity * diameter) / viscosity
  if (re >= 2300 && re <= 4000)
    return { errors, result: { velocity, re, regime: "transition" } } as const
  const laminar = re < 2300
  const factor = laminar ? 64 / re : colebrook(re, roughness / diameter)
  const pressure = (factor * (length / diameter) * density * velocity ** 2) / 2
  return {
    errors,
    result: {
      velocity,
      re,
      regime: laminar ? "laminar" : "turbulent",
      factor,
      pressure,
      head: pressure / density / 9.80665,
    },
  } as const
}
