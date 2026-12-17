export const minuteMs = 60000
// Walk actual minutes so skipped and repeated wall-clock times are handled in order.
export function nextAlarm(now: number, hour: number, minute: number) {
  const date = new Date(Math.floor(now / minuteMs) * minuteMs)
  do {
    date.setTime(date.getTime() + minuteMs)
  } while (date.getHours() !== hour || date.getMinutes() !== minute)
  return date.getTime()
}

export function format(...parts: number[]) {
  return parts.map((v) => String(v).padStart(2, "0")).join(":")
}
export function remaining(ms: number) {
  const seconds = Math.ceil(ms / 1000)
  return format(
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60
  )
}
