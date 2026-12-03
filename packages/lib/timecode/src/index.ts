type FrameRate = Readonly<{
  id: string
  fps: string
  nominal: number
  drop: number
  mode?: "DF" | "NDF"
}>

const DEFAULT_RATE: FrameRate = {
  id: "29.97-df",
  fps: "29.97",
  nominal: 30,
  drop: 2,
  mode: "DF",
}

const FRAME_RATES: readonly FrameRate[] = [
  { id: "23.976", fps: "23.976", nominal: 24, drop: 0 },
  { id: "24", fps: "24", nominal: 24, drop: 0 },
  { id: "25", fps: "25", nominal: 25, drop: 0 },
  DEFAULT_RATE,
  { id: "29.97-ndf", fps: "29.97", nominal: 30, drop: 0, mode: "NDF" },
  { id: "30", fps: "30", nominal: 30, drop: 0 },
  { id: "50", fps: "50", nominal: 50, drop: 0 },
  { id: "59.94-df", fps: "59.94", nominal: 60, drop: 4, mode: "DF" },
  { id: "59.94-ndf", fps: "59.94", nominal: 60, drop: 0, mode: "NDF" },
  { id: "60", fps: "60", nominal: 60, drop: 0 },
]

function frameCountPerDay({ nominal, drop }: FrameRate) {
  return nominal * 86_400 - drop * 9 * 6 * 24
}

function padField(value: number) {
  return String(value).padStart(2, "0")
}

function normalizeDigits(input: string) {
  return input
    .trim()
    .normalize("NFKC")
    .replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (digit) =>
      String(digit.charCodeAt(0) % 16)
    )
}

function parseFrameCount(input: string, rate: FrameRate) {
  const value = normalizeDigits(input)
  if (!/^(?:\d+|\d{1,3}(?:[, \u066c]\d{3})+)$/.test(value)) return null
  const frames = Number(value.replace(/[, \u066c]/g, ""))
  return frames < frameCountPerDay(rate) ? frames : null
}

function framesToTimecode(frames: number, { nominal, drop }: FrameRate) {
  let label = frames
  if (drop > 0) {
    const framesPerMinute = nominal * 60 - drop
    const framesPerTenMinutes = framesPerMinute * 10 + drop
    const tenMinuteBlocks = Math.floor(frames / framesPerTenMinutes)
    const remainingFrames = frames % framesPerTenMinutes
    // The first minute of each block keeps its leading labels.
    const shortMinutes = Math.max(
      0,
      Math.floor((remainingFrames - drop) / framesPerMinute)
    )
    label += drop * (tenMinuteBlocks * 9 + shortMinutes)
  }

  const seconds = Math.floor(label / nominal)
  const clock = [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ]
    .map(padField)
    .join(":")
  return `${clock}${drop > 0 ? ";" : ":"}${padField(label % nominal)}`
}

type TimecodeResult =
  | { frames: number }
  | { error: "invalidTimecode" | "wrongSeparator" }
  | { error: "skippedTimecode"; next: string }

function timecodeToFrames(
  input: string,
  { nominal, drop }: FrameRate
): TimecodeResult {
  const frameSeparator = drop > 0 ? ";" : ":"
  const value = normalizeDigits(input).replace(
    /^(\d{2})(\d{2})(\d{2})(\d{2})$/,
    `$1:$2:$3${frameSeparator}$4`
  )
  const parts = /^(\d{2}):(\d{2}):(\d{2})([:;])(\d{2})$/.exec(value)
  if (!parts) return { error: "invalidTimecode" }

  const [, hours, minutes, seconds, separator, frames] = parts
  const h = Number(hours)
  const m = Number(minutes)
  const s = Number(seconds)
  const f = Number(frames)
  if (h > 23 || m > 59 || s > 59 || f >= nominal) {
    return { error: "invalidTimecode" }
  }
  if (separator !== frameSeparator) return { error: "wrongSeparator" }
  if (drop > 0 && m % 10 !== 0 && s === 0 && f < drop) {
    return {
      error: "skippedTimecode",
      next: `${hours}:${minutes}:00;${padField(drop)}`,
    }
  }

  const totalMinutes = h * 60 + m
  const skippedLabels = drop * (totalMinutes - Math.floor(totalMinutes / 10))
  return { frames: (totalMinutes * 60 + s) * nominal + f - skippedLabels }
}

export type { FrameRate }

export {
  DEFAULT_RATE,
  FRAME_RATES,
  frameCountPerDay,
  framesToTimecode,
  parseFrameCount,
  timecodeToFrames,
}
