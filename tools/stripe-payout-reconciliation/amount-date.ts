export type DateOrder = "iso" | "mdy" | "dmy"

const scale = 1000n

export function parseAmount(value: string) {
  const match = /^([+-]?)(\d+)(?:\.(\d{1,3}))?$/.exec(value)
  if (!match) return null
  const whole = BigInt(match[2]!)
  const fraction = BigInt((match[3] ?? "").padEnd(3, "0"))
  return (match[1] === "-" ? -1n : 1n) * (whole * scale + fraction)
}

export function parseBankAmount(value: string) {
  if (
    /^[+-]?\d{1,3}(?:,\d{3})+\.\d{1,3}$/.test(value) ||
    /^[+-]?\d{1,3}(?:,\d{3}){2,}$/.test(value)
  ) {
    return parseAmount(value.replaceAll(",", ""))
  }
  if (
    /^[+-]?\d+,\d{1,2}$/.test(value) ||
    /^[+-]?\d{1,3}(?:\.\d{3})+,\d{1,3}$/.test(value)
  ) {
    return parseAmount(value.replaceAll(".", "").replace(",", "."))
  }
  return parseAmount(value)
}

export function formatAmount(value: bigint) {
  const absolute = value < 0n ? -value : value
  const fraction = String(absolute % scale)
    .padStart(3, "0")
    .replace(/0+$/, "")
  return (
    (value < 0n ? "-" : "") +
    absolute / scale +
    (fraction ? "." + fraction : "")
  )
}

export function parseDate(value: string, order: DateOrder = "iso") {
  let iso = ""
  if (order === "iso") {
    iso = /^(\d{4}-\d{2}-\d{2})(?:$|[T ]\d{2}:\d{2})/.exec(value)?.[1] ?? ""
  } else {
    const match = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(value)
    if (match) {
      const month = match[order === "mdy" ? 1 : 2]!.padStart(2, "0")
      const day = match[order === "mdy" ? 2 : 1]!.padStart(2, "0")
      iso = `${match[3]}-${month}-${day}`
    }
  }
  const timestamp = Date.parse(iso)
  return Number.isFinite(timestamp) &&
    new Date(timestamp).toISOString().startsWith(iso)
    ? iso
    : null
}

export function dayIndex(date: string) {
  return Date.parse(date) / 86_400_000
}
