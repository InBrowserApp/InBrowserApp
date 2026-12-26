import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 64 })

export const example = {
  cameras: "4",
  rate: "4",
  hours: "24",
  days: "30",
  capacity: "6",
}

export type Inputs = typeof example

function read(raw: string, lang: string) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return undefined
  if (text.length > 20 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang)
  if (parsed.kind !== "valid" || parsed.value.replace(/\D/g, "").length > 12)
    return null
  const value = new D(parsed.value)
  return value.gt(0) ? value : null
}

export function calculate(input: Inputs, lang: string) {
  const cameras = read(input.cameras, lang)
  const rate = read(input.rate, lang)
  const hours = read(input.hours, lang)
  const days = read(input.days, lang)
  const capacity = read(input.capacity, lang)
  const invalid = {
    cameras: cameras === null || cameras?.isInteger() === false,
    rate: rate === null,
    hours: hours === null || hours?.gt(24) === true,
    days: days === null,
    capacity: capacity === null,
  }
  if (
    !cameras ||
    !rate ||
    !hours ||
    !days ||
    Object.values(invalid).some(Boolean)
  )
    return { invalid }

  const combined = cameras.mul(rate)
  // Mbps × hours × 3600 seconds / (8 bits per byte × 1000 MB per GB)
  const daily = combined.mul(hours).mul(0.45)
  return {
    invalid,
    result: {
      required: daily.mul(days).div(1000),
      combined,
      daily,
      retention: capacity?.mul(1000).div(daily),
    },
  }
}
