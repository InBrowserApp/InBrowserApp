type Size = { width: number; height: number }
export const sides = ["top", "bottom", "left", "right"] as const
export type Mode = "uniform" | "custom" | "square"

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
  const fields =
    mode === "uniform" ? ["width" as const] : mode === "custom" ? sides : []
  if (fields.some((k) => !/^\d+$/.test(settings[k]))) return "pixels"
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
  if (!transparent && !/^#?[a-f\d]{6}$/i.test(color.trim())) return "invalid"
  return {
    ...result,
    fill: transparent ? null : "#" + color.trim().replace(/^#/, ""),
  }
}
