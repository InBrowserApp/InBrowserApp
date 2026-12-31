export const initial = { minutes: "10", seconds: "0", warning: "60" }
export type Field = keyof typeof initial
const digits = "０１２３４５６７８９٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙"

function read(value: string) {
  const text = value
    .trim()
    .replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (d) => String(digits.indexOf(d) % 10))
  return /^\d+$/.test(text) ? Number(text) : NaN
}
export function settings(input: typeof initial) {
  const minutes = read(input.minutes)
  const seconds = read(input.seconds)
  const warning = read(input.warning)
  const total = minutes * 60 + seconds
  const errors: Partial<
    Record<
      Field,
      "minutesError" | "secondsError" | "durationError" | "warningError"
    >
  > = {}
  if (!(minutes <= 180)) errors.minutes = "minutesError"
  if (!(seconds < 60)) errors.seconds = "secondsError"
  if (!errors.minutes && !errors.seconds) {
    if (total === 0 || total > 10800) errors.minutes = "durationError"
    else if (!(warning < total)) errors.warning = "warningError"
  }
  return { total, warning, errors, valid: !Object.keys(errors).length }
}
export function display(total: number, warning: number, elapsed: number) {
  const left = total - Math.floor(elapsed / 1000)
  const phase = left <= 0 ? "over" : left <= warning ? "wrap" : "remaining"
  const seconds = Math.abs(left)
  const parts = [Math.floor(seconds / 60) % 60, seconds % 60]
  if (seconds >= 3600) parts.unshift(Math.floor(seconds / 3600))
  return {
    phase,
    clock:
      (left <= 0 ? "+" : "") +
      parts.map((n) => String(n).padStart(2, "0")).join(":"),
    fraction: Math.max(0, left / total),
  } as const
}
