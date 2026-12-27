/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const blank = { ftp: "", np: "", hours: "", minutes: "", seconds: "" }
export const example = {
  ...blank,
  ftp: "250",
  np: "200",
  hours: "1",
  minutes: "30",
}
export type Ride = typeof blank
export type Field = keyof Ride
const keys = Object.keys(blank) as Field[]
const D = Decimal.clone({ precision: 40 })

function read(text: string, lang: string, key: Field) {
  const raw = text.trim()
  if (!raw) return new D(0)
  if (raw.length > 20 || /e/i.test(raw)) return
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return
  const value = new D(parsed.value)
  if (value.lt(0)) return
  if (key === "seconds") return value.lt(60) ? value : undefined
  if (!value.isInteger() || value.gt(9999)) return
  if ((key === "np" || key === "ftp") && value.isZero()) return
  return value
}

export function calculate(ride: Ride, lang: string) {
  const invalid: Field[] = []
  const fields = {} as Record<Field, Decimal>
  for (const key of keys) {
    const n = read(ride[key], lang, key)
    if (n) fields[key] = n
    else invalid.push(key)
  }
  const { ftp, np, hours, minutes, seconds } = fields
  if (invalid.length) return { invalid }
  const duration = hours.mul(3600).add(minutes.mul(60)).add(seconds)
  if (
    duration.isZero() &&
    (ride.hours.trim() || ride.minutes.trim() || ride.seconds.trim())
  )
    invalid.push("hours", "minutes", "seconds")
  if (ftp.isZero() || np.isZero() || duration.isZero()) return { invalid }
  // Divide last so recurring hourly rates cannot change a half-way rounding decision.
  const numerator = np.pow(2).mul(100)
  const denominator = ftp.pow(2)
  const fmt = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 6,
    useGrouping: false,
  })
  const format = (n: Decimal) => fmt.format(n.toFixed() as `${number}`)
  return {
    invalid,
    result: {
      tss: format(numerator.mul(duration).div(denominator.mul(3600))),
      intensity: format(np.div(ftp)),
      perHour: format(numerator.div(denominator)),
      duration:
        new Intl.NumberFormat(lang, {
          maximumFractionDigits: 20,
          useGrouping: false,
        }).format(duration.toFixed() as `${number}`) + " s",
    },
  }
}
