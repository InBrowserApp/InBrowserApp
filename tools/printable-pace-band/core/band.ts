export const races = { five: 5, ten: 10, half: 21.0975, full: 42.195 }
type Fields = { hours: string; minutes: string; seconds: string }

function whole(text: string) {
  const digits = text
    .trim()
    .replace(/[０-９٠-٩۰-۹๐-๙]/g, (d) => String(d.charCodeAt(0) & 15))
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x966))
  return /^\d*$/.test(digits) ? Number(digits) : NaN
}

function clock(seconds: number, pace = false) {
  const pad = (n: number) => String(n).padStart(2, "0")
  const minutes = Math.floor(seconds / 60)
  return (
    (pace ? minutes : Math.floor(minutes / 60) + ":" + pad(minutes % 60)) +
    ":" +
    pad(seconds % 60)
  )
}

export function plan(
  race: keyof typeof races,
  unit: "km" | "mi",
  fields: Fields
) {
  const h = whole(fields.hours),
    m = whole(fields.minutes),
    s = whole(fields.seconds)
  const total = h * 3600 + m * 60 + s
  const invalid = { hours: !(h < 24), minutes: !(m < 60), seconds: !(s < 60) }
  if (Object.values(invalid).some(Boolean) || total < 60)
    return { invalid, band: null }
  // Integer millimeters keep half-second ties exact, including mile markers.
  const course = Math.round(races[race] * 1_000_000)
  const step = unit === "km" ? 1_000_000 : 1_609_344
  const at = (i: number) => Math.round((total * i * step) / course)
  const splits = []
  for (let i = 1; i * step < course; i++)
    splits.push({ mark: i, time: clock(at(i)) })
  return {
    invalid,
    band: { splits, pace: clock(at(1), true), finish: clock(total) },
  }
}
