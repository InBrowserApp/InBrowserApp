import { parseDecimalText } from "@workspace/localized-number"
import type { Rectangle, Size } from "@workspace/raster-image/gif-size"

export type Fields = Record<keyof Rectangle, string>
export function fields({ x, y, width, height }: Rectangle): Fields {
  return {
    x: String(x),
    y: String(y),
    width: String(width),
    height: String(height),
  }
}
export function centered({ width, height }: Size, square = false) {
  const side = Math.min(width, height)
  const w = square ? side : Math.max(1, Math.floor(width * 0.8))
  const h = square ? side : Math.max(1, Math.floor(height * 0.8))
  return fields({
    x: Math.floor((width - w) / 2),
    y: Math.floor((height - h) / 2),
    width: w,
    height: h,
  })
}
export function rectangle(size: Size, values: Fields, lang: string) {
  function pixel(value: string) {
    const parsed = parseDecimalText(value, lang, { allowGrouping: false })
    return parsed.kind === "valid" && /^\p{Nd}+$/u.test(value)
      ? Number(parsed.value)
      : NaN
  }
  const x = pixel(values.x),
    y = pixel(values.y),
    width = pixel(values.width),
    height = pixel(values.height)
  if (!(x < size.width)) return "x"
  if (!(y < size.height)) return "y"
  if (!(width >= 1 && x + width <= size.width)) return "width"
  if (!(height >= 1 && y + height <= size.height)) return "height"
  return { x, y, width, height }
}
export function percent(size: Size, crop: Rectangle) {
  return {
    unit: "%" as const,
    x: (crop.x * 100) / size.width,
    y: (crop.y * 100) / size.height,
    width: (crop.width * 100) / size.width,
    height: (crop.height * 100) / size.height,
  }
}
export function selection(size: Size, crop: Rectangle) {
  function axis(length: number, start: number, span: number) {
    const offset = Math.min(length - 1, Math.round((start * length) / 100))
    const end = Math.min(length, Math.round(((start + span) * length) / 100))
    return [offset, Math.max(1, end - offset)] as const
  }
  const [x, width] = axis(size.width, crop.x, crop.width)
  const [y, height] = axis(size.height, crop.y, crop.height)
  return fields({ x, y, width, height })
}
