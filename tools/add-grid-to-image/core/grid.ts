type Size = { width: number; height: number }
export type Mode = "square" | "custom"
export function fits({ width, height }: Size) {
  return Math.max(width, height) <= 8192 && width * height <= 24_000_000
}
export function hex(raw: string) {
  const color = raw.trim().replace(/^#/, "")
  return /^[0-9a-f]{6}$/i.test(color) ? "#" + color : null
}
export function maxCells(length: number) {
  return Math.min(100, Math.floor(length / 2))
}
export function defaults({ width, height }: Size) {
  const longest = Math.max(width, height)
  return {
    mode: "square" as Mode,
    divisions: Math.min(10, maxCells(longest)),
    columns: Math.min(3, maxCells(width)),
    rows: Math.min(3, maxCells(height)),
    width: Math.max(1, Math.round(longest / 600)),
    color: "#FFFFFF",
    opacity: 75,
    transparent: false,
  }
}
export function layout(
  { width, height }: Size,
  settings: ReturnType<typeof defaults>
) {
  const side = Math.max(width, height) / settings.divisions
  const dx = settings.mode === "square" ? side : width / settings.columns
  const dy = settings.mode === "square" ? side : height / settings.rows
  const maxWidth = Math.min(32, Math.floor(Math.min(dx, dy) / 2))
  const thickness = Math.min(settings.width, maxWidth)
  // Round each position independently so uneven pixel divisions never accumulate drift.
  function positions(length: number, step: number) {
    const lines = []
    for (let i = 1; i * step < length - 0.5; i++)
      lines.push(Math.round(i * step - thickness / 2))
    return lines
  }
  return {
    x: positions(width, dx),
    y: positions(height, dy),
    thickness,
    maxWidth,
  }
}
