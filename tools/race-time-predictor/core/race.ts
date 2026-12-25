const mile = 1.609344
export const courses = [
  ["mile", mile],
  ["five", 5],
  ["ten", 10],
  ["tenMiles", 10 * mile],
  ["half", 21.0975],
  ["full", 42.195],
] as const

function whole(value: string) {
  const digits = value
    .trim()
    .replace(/[０-９٠-٩۰-۹๐-๙]/g, (d) => String(d.charCodeAt(0) & 15))
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x966))
  return /^\d*$/.test(digits) ? Number(digits) : NaN
}

export function elapsed(fields: {
  hours: string
  minutes: string
  seconds: string
}) {
  const seconds = whole(fields.seconds)
  const total =
    whole(fields.hours) * 3600 + whole(fields.minutes) * 60 + seconds
  // The largest projection (one mile to a marathon) is just under 32×.
  return seconds < 60 && total >= 60 && Number.isSafeInteger(total * 32)
    ? total
    : null
}

function clock(raw: number, pace = false) {
  const seconds = Math.round(raw)
  const minutes = Math.floor(seconds / 60)
  const pad = (n: number) => String(n).padStart(2, "0")
  const prefix = pace
    ? minutes
    : Math.floor(minutes / 60) + ":" + pad(minutes % 60)
  return prefix + ":" + pad(seconds % 60)
}

export function predict(seconds: number, distance: number, perMile: boolean) {
  return courses.map(([race, km]) => {
    const finish = seconds * (km / distance) ** 1.06
    return {
      race,
      actual: km === distance,
      time: clock(finish),
      pace: clock(finish / (perMile ? km / mile : km), true),
    }
  })
}
