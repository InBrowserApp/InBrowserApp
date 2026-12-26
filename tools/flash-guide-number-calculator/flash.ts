import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const example = { gn: "32", iso: "100", aperture: "4", distance: "4" }
export type Field = keyof typeof example
type Unit = "m" | "ft"
type Settings = {
  find: "distance" | "aperture"
  gnUnit: Unit
  distanceUnit: Unit
}
export const defaults: Settings = {
  find: "distance",
  gnUnit: "m",
  distanceUnit: "m",
}
const meters = { m: 1, ft: 0.3048 }
const D = Decimal.clone({ precision: 64 })
export function calculate(
  input: typeof example,
  { find, gnUnit, distanceUnit }: Settings,
  lang: string
) {
  const errors: Partial<Record<Field, "number" | "tooLong" | "positive">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return undefined
    if (raw.length > 24) {
      errors[key] = "tooLong"
      return undefined
    }
    const parsed = parseDecimalText(
      raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind !== "valid" || /e/i.test(parsed.value)) {
      errors[key] = "number"
      return undefined
    }
    const n = new D(parsed.value)
    if (n.gt(0)) return n
    errors[key] = "positive"
    return undefined
  }
  const known = find === "distance" ? "aperture" : "distance"
  const gn = read("gn"),
    iso = read("iso"),
    given = read(known)
  if (!gn || !iso || !given) return { errors, known } as const
  const rows = [1, 2, 4, 8, 16, 32, 64, 128].map((divisor) => {
    const adjusted = gn.times(iso.div(100 * divisor).sqrt())
    // Convert GN to the distance unit before solving GN = f-number × distance.
    const value = adjusted
      .times(meters[gnUnit])
      .div(meters[distanceUnit])
      .div(given)
    return { power: "1/" + divisor, adjusted, value }
  })
  return { errors, known, rows } as const
}
