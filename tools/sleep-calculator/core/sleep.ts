export const defaults = {
  bed: "22:45",
  wake: "07:00",
  hours: "8",
  minutes: "0",
  delay: "15",
}
export type Mode = "bed" | "wake" | "duration"
export type Input = typeof defaults
const day = 1440
function clock(value: string) {
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return NaN
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(3))
}
function integer(raw: string) {
  const text = raw
    .trim()
    .replace(/[０-９٠-٩۰-۹๐-๙]/g, (c) => String(c.charCodeAt(0) & 15))
    .replace(/[०-९]/g, (c) => String(c.charCodeAt(0) - 0x966))
  return /^\d{1,3}$/.test(text) ? Number(text) : NaN
}
export function time(value: number) {
  const minutes = (value + day) % day
  return (
    String(Math.floor(minutes / 60)).padStart(2, "0") +
    ":" +
    String(minutes % 60).padStart(2, "0")
  )
}
export function schedule(mode: Mode, input: Input) {
  let bed = clock(input.bed),
    wake = clock(input.wake)
  const delay = integer(input.delay)
  const hours = integer(input.hours),
    minutes = integer(input.minutes)
  const goal = hours * 60 + minutes
  if (mode !== "bed" && Number.isNaN(bed))
    return { error: "clockError", field: "bed" } as const
  if (mode !== "wake" && Number.isNaN(wake))
    return { error: "clockError", field: "wake" } as const
  if (mode !== "duration") {
    if (Number.isNaN(hours) || hours > 23)
      return { error: "goalError", field: "hours" } as const
    if (Number.isNaN(minutes) || minutes > 59)
      return { error: "goalError", field: "minutes" } as const
    if (goal === 0) return { error: "goalError", field: "goal" } as const
  }
  if (!Number.isFinite(delay) || delay > 180)
    return { error: "delayError", field: "delay" } as const
  // Use the given clock as day zero, keeping signed minutes for day labels.
  if (mode === "duration") {
    if (wake < bed) wake += day
    if (wake - bed <= delay)
      return { error: "shortError", field: "wake" } as const
  } else {
    if (goal + delay >= day)
      return { error: "longError", field: "goal" } as const
    if (mode === "bed") bed = wake - goal - delay
    else wake = bed + goal + delay
  }
  return {
    bed,
    asleep: bed + delay,
    wake,
    duration: wake - bed - delay,
    inBed: wake - bed,
    delay,
  }
}
