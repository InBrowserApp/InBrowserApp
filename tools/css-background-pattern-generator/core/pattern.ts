export const patterns = [
  "dots",
  "staggered",
  "grid",
  "diamonds",
  "stripes",
  "checker",
] as const
export type Pattern = (typeof patterns)[number]
export const initial = {
  pattern: "dots" as Pattern,
  ink: "#6366f1",
  paper: "#eef2ff",
  transparent: false,
  spacing: 24,
  width: 4,
  angle: 45,
}

export function hex(raw: string) {
  const digits = raw.trim().replace(/^#/, "")
  if (!/^(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(digits)) return
  return "#" + (digits.length === 3 ? digits.replace(/./g, "$&$&") : digits)
}

export function background({
  pattern,
  spacing,
  width,
  angle,
  ink,
  paper,
  transparent,
}: typeof initial) {
  const color = hex(ink)
  const base = transparent ? "transparent" : hex(paper)
  if (!color || !base) return ""
  const tile = (gradient: string, size = spacing) =>
    gradient + " 0 0 / " + size + "px " + size + "px"
  const line = (deg: number) =>
    `repeating-linear-gradient(${deg}deg, ${color} 0 ${width}px, transparent ${width}px ${spacing}px)`
  const dot = (position: string) =>
    tile(
      `radial-gradient(circle at ${position}, ${color} ${width / 2 - 0.5}px, transparent ${width / 2 + 0.5}px)`
    )
  function layers() {
    switch (pattern) {
      case "dots":
        return [dot("center")]
      case "staggered":
        return [dot("25% 25%"), dot("75% 75%")]
      case "grid":
        return [line(180), line(90)]
      case "diamonds":
        return [line(45), line(-45)]
      case "stripes":
        return [line(angle)]
      case "checker":
        return [
          tile(
            `conic-gradient(${color} 25%, transparent 0 50%, ${color} 0 75%, transparent 0)`,
            2 * spacing
          ),
        ]
    }
  }
  return [...layers(), base].join(",\n  ")
}
