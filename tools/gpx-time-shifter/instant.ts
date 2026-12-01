import { gpxTimestamp } from "@workspace/geospatial/gpx"

export type Instant = { seconds: bigint; fraction: string }
export type Precision = { digits: number; scale: bigint }

export function readInstant(value: string): Instant | undefined {
  const text = gpxTimestamp(value)
  if (!text) return
  const [, base, fraction = "", zone = "Z"] =
    /^(.{19})(?:\.(\d+))?(Z|[+-]\d{2}:\d{2})?$/.exec(text)!
  return { seconds: BigInt(Date.parse(base! + zone) / 1000), fraction }
}

export function precisionOf(digits: number): Precision {
  return { digits, scale: 10n ** BigInt(digits) }
}

function fractionalTicks(fraction: string, precision: Precision) {
  return BigInt(fraction.padEnd(precision.digits, "0") || "0")
}

export function ticksOf(instant: Instant, precision: Precision) {
  return (
    instant.seconds * precision.scale +
    fractionalTicks(instant.fraction, precision)
  )
}

export function formatUtc(ticks: bigint, precision: Precision) {
  let seconds = ticks / precision.scale
  let fraction = ticks % precision.scale
  if (fraction < 0n) {
    seconds--
    fraction += precision.scale
  }
  const base = new Date(Number(seconds) * 1000).toISOString().slice(0, -5)
  const decimal = fraction
    .toString()
    .padStart(precision.digits, "0")
    .replace(/0+$/, "")
  return decimal ? `${base}.${decimal}Z` : `${base}Z`
}

export const units = {
  seconds: 1n,
  minutes: 60n,
  hours: 3600n,
  days: 86400n,
}

export type Unit = keyof typeof units

export function readOffset(value: string) {
  const normalized = value
    .trim()
    .normalize("NFKC")
    .replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) % 16))
    .replace(/\u2212/g, "-")
  const match = /^([+-]?)(\d*)(?:[.,\u066b](\d*))?$/.exec(normalized)
  if (!match) return undefined
  const [, sign, whole, fraction = ""] = match
  if (!whole && !fraction) return undefined
  return {
    sign: sign === "-" ? -1n : 1n,
    whole: BigInt(whole || "0"),
    fraction,
  }
}

export function offsetTicks(
  offset: NonNullable<ReturnType<typeof readOffset>>,
  precision: Precision
) {
  return (
    offset.sign *
    (offset.whole * precision.scale +
      fractionalTicks(offset.fraction, precision))
  )
}
