import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const sizes = {
  B: 1,
  kB: 1e3,
  MB: 1e6,
  GB: 1e9,
  TB: 1e12,
  KiB: 2 ** 10,
  MiB: 2 ** 20,
  GiB: 2 ** 30,
  TiB: 2 ** 40,
}

// All rates are in bits per second.
export const speeds = {
  kbps: 1e3,
  Mbps: 1e6,
  Gbps: 1e9,
  "kB/s": 8e3,
  "MB/s": 8e6,
  "GB/s": 8e9,
  "KiB/s": 8 * sizes.KiB,
  "MiB/s": 8 * sizes.MiB,
  "GiB/s": 8 * sizes.GiB,
}

export function readAmount(text: string, factor: number, lang: string) {
  const parsed = parseDecimalText(
    text.replace(/[０-９．，]/g, (ch) => ch.normalize("NFKC")),
    lang
  )
  if (parsed.kind !== "valid") return null
  const amount = new Decimal(parsed.value)
  if (!amount.gt(0)) return null
  // Leave enough digits for the full product, including the 13-digit TiB factor.
  const Exact = Decimal.clone({ precision: amount.precision() + 13 })
  return new Exact(amount).times(factor)
}

// Round the quotient upward so an estimate just above a whole second
// cannot lose its fractional part before the final ceiling.
const Seconds = Decimal.clone({ rounding: Decimal.ROUND_UP })

export function transferSeconds(bits: Decimal, bitsPerSecond: Decimal) {
  if (bits.lt(bitsPerSecond)) return 0
  const seconds = new Seconds(bits).div(bitsPerSecond).ceil().toNumber()
  return Number.isSafeInteger(seconds) ? seconds : null
}

export function durationText(seconds: number, lang: string) {
  const parts = [
    ["day", Math.floor(seconds / 86400)],
    ["hour", Math.floor(seconds / 3600) % 24],
    ["minute", Math.floor(seconds / 60) % 60],
    ["second", seconds % 60],
  ] as const
  return parts
    .filter(([, count]) => count)
    .map(([unit, count]) =>
      new Intl.NumberFormat(lang, { style: "unit", unit })
        .format(count)
        .replaceAll(" ", "\u00a0")
    )
    .join(" ")
}

export function formatRate(rate: Decimal, unit: "Mbps" | "MB/s", lang: string) {
  const value = rate.div(speeds[unit])
  const number =
    value.e < -6 || value.e > 12
      ? value.toSignificantDigits(10).toString()
      : value.toNumber().toLocaleString(lang, { maximumSignificantDigits: 10 })
  return number + "\u00a0" + unit
}
