import type { LoadedImageSource } from "@workspace/raster-image/browser-canvas"

export const keys = ["headline", "name", "details", "seen", "contact"] as const
export type Field = (typeof keys)[number]
export type Text = Record<Field, string>
export const width = 1500
export const height = 2000
const ink = "#12161c"
const red = "#ae1726"

export function visible(s: string) {
  return /[^\s\p{Cc}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)
}
export function draw(
  canvas: HTMLCanvasElement,
  photo: LoadedImageSource | undefined,
  text: Text,
  seenLabel: string,
  rtl: boolean
) {
  const ctx = canvas.getContext("2d")!
  const errors: Field[] = []
  ctx.fillStyle = "white"
  ctx.fillRect(0, 0, width, height)
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  function line(field: Field, y: number, max: number, min: number) {
    let value = text[field].trim()
    if (!visible(value)) return
    // Arabic-Indic digit groups can reverse order in the canvas even in LTR.
    if (field === "contact") {
      value = value.replace(/\p{Bidi_Control}/gu, "")
      if (!value.includes("@"))
        value = value.replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 15))
    }
    if (field === "seen") value = seenLabel + " · " + value
    ctx.direction = rtl && field !== "contact" ? "rtl" : "ltr"
    const font = (size: number) => "bold " + size + "px sans-serif"
    ctx.font = font(max)
    const size = Math.min(
      max,
      Math.floor((max * 1370) / ctx.measureText(value).width)
    )
    ctx.font = font(size)
    if (size < min || ctx.measureText(value).width > 1400) {
      errors.push(field)
      return
    }
    ctx.fillStyle = field === "headline" ? red : ink
    ctx.fillText(value, width / 2, y)
  }
  line("headline", 145, 185, 70)
  line("contact", 1850, 145, 48)
  ctx.fillStyle = red
  ctx.fillRect(45, 1708, 1410, 14)
  let bottom = 1685
  for (const field of ["seen", "details", "name"] as const) {
    if (!visible(text[field])) continue
    const name = field === "name"
    const space = name ? 190 : 140
    line(field, bottom - space / 2, name ? 116 : 76, name ? 48 : 38)
    bottom -= space
  }
  const top = 280
  const h = bottom - top - 12
  if (photo) {
    const scale = Math.min(1410 / photo.width, h / photo.height)
    const w = photo.width * scale
    const ph = photo.height * scale
    ctx.drawImage(photo.image, (width - w) / 2, top + (h - ph) / 2, w, ph)
  } else {
    ctx.fillStyle = "#f0f1f3"
    ctx.fillRect(45, top, 1410, h)
  }
  return errors
}
