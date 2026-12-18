type Size = { width: number; height: number }
export const fieldsByMode = {
  uniform: ["width"],
  custom: ["top", "bottom", "left", "right"],
  square: [],
} as const
export type Mode = keyof typeof fieldsByMode
export const isPixels = (s: string) => /^\d+$/.test(s)
export function hex(value: string) {
  const digits = value.trim().replace(/^#/, "")
  return /^[a-f\d]{6}$/i.test(digits) ? "#" + digits : null
}

export function fits({ width, height }: Size) {
  return Math.max(width, height) <= 8192 && width * height <= 24_000_000
}

export function defaults({ width, height }: Size) {
  let n = 20
  while (n > 0 && !fits({ width: width + 2 * n, height: height + 2 * n })) n--
  const value = String(n)
  return {
    mode: "uniform" as Mode,
    width: value,
    left: value,
    right: value,
    top: value,
    bottom: value,
    color: "#FFFFFF",
    transparent: false,
  }
}

export function layout(
  { width, height }: Size,
  settings: ReturnType<typeof defaults>
) {
  const { mode, color, transparent } = settings
  if (fieldsByMode[mode].some((k) => !isPixels(settings[k]))) return "pixels"
  const w = Number(settings.width)
  const size = Math.max(width, height)
  const custom = mode === "custom"
  const left = custom ? Number(settings.left) : w
  const top = custom ? Number(settings.top) : w
  const result =
    mode === "square"
      ? {
          width: size,
          height: size,
          x: Math.floor((size - width) / 2),
          y: Math.floor((size - height) / 2),
        }
      : {
          width: width + left + (custom ? Number(settings.right) : w),
          height: height + top + (custom ? Number(settings.bottom) : w),
          x: left,
          y: top,
        }
  if (!fits(result)) return "limit"
  const fill = transparent ? null : hex(color)
  if (!transparent && !fill) return "invalid"
  return { ...result, fill }
}
