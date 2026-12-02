export const grids = {
  "3x3": { columns: 3, rows: 3 },
  "4x3": { columns: 4, rows: 3 },
  "4x4": { columns: 4, rows: 4 },
} as const

export type Settings = {
  grid: keyof typeof grids
  timestamps: boolean
}

export function sampleTimes(duration: number, count: number) {
  return Array.from(
    { length: count },
    (_, index) => (duration * (index + 0.5)) / count
  )
}

export function timestamp(seconds: number) {
  const ms = Math.round(seconds * 1000)
  const hours = Math.floor(ms / 3_600_000)
  const minutes = Math.floor(ms / 60_000) % 60
  const wholeSeconds = Math.floor(ms / 1000) % 60
  const fraction = String(ms % 1000)
    .padStart(3, "0")
    .replace(/0+$/, "")
  const clock = [minutes, wholeSeconds]
  if (hours) clock.unshift(hours)
  const time = clock.map((part) => String(part).padStart(2, "0")).join(":")
  return fraction ? `${time}.${fraction}` : time
}

export function sheetLayout(
  videoWidth: number,
  videoHeight: number,
  settings: Settings
) {
  const { columns, rows } = grids[settings.grid]
  const scale = Math.min(400 / videoWidth, 280 / videoHeight, 1)
  const frameWidth = Math.max(1, Math.round(videoWidth * scale))
  const frameHeight = Math.max(1, Math.round(videoHeight * scale))
  const cellWidth = settings.timestamps ? Math.max(frameWidth, 128) : frameWidth
  const cellHeight = frameHeight + (settings.timestamps ? 24 : 0)
  const padding = 12
  const gap = 8
  const width = 2 * padding + columns * cellWidth + (columns - 1) * gap
  const height = 2 * padding + rows * cellHeight + (rows - 1) * gap
  const cells = Array.from({ length: columns * rows }, (_, index) => {
    const column = index % columns
    const row = Math.floor(index / columns)
    const left = padding + column * (cellWidth + gap)
    const top = padding + row * (cellHeight + gap)
    return {
      left,
      top,
      frameLeft: left + Math.floor((cellWidth - frameWidth) / 2),
    }
  })
  return { width, height, frameWidth, frameHeight, cells }
}
