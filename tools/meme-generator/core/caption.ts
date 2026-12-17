import {
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"

export async function openImage(file?: File): Promise<LoadedImageSource> {
  if (!file) {
    const image = new Image()
    image.src = new URL("../assets/cat.svg", import.meta.url).href
    await image.decode()
    return { image, width: image.naturalWidth, height: image.naturalHeight }
  }
  const source = await loadStillPhotoSource(file)
  const { width, height } = source
  if (
    width * height > 24000000 ||
    Math.max(width, height) > 8192 ||
    Math.min(width, height) < 128
  ) {
    source.cleanup?.()
    throw new Error("Unsupported dimensions")
  }
  return source
}
export const sizes = { small: 0.06, medium: 0.09, large: 0.13 }
export type Size = keyof typeof sizes
const graphemes = new Intl.Segmenter()

function wrap(text: string, fits: (line: string) => boolean) {
  const lines: string[] = []
  for (const paragraph of text.split("\n")) {
    let line = ""
    for (const word of paragraph.trim().split(/\s+/)) {
      const next = line ? line + " " + word : word
      if (fits(next)) {
        line = next
        continue
      }
      if (line) {
        lines.push(line)
        if (fits(word)) {
          line = word
          continue
        }
      }
      line = ""
      for (const { segment } of graphemes.segment(word)) {
        if (line && !fits(line + segment)) {
          lines.push(line)
          line = ""
        }
        line += segment
      }
    }
    lines.push(line)
  }
  return lines
}

export function caption(
  ctx: CanvasRenderingContext2D,
  text: string,
  top: boolean,
  size: Size,
  yellow: boolean
) {
  if (!text) return true
  if (text.length > 240) return false
  const { width, height } = ctx.canvas
  const edge = Math.min(width, height)
  const margin = edge * 0.04
  ctx.textAlign = "center"
  ctx.textBaseline = "alphabetic"
  ctx.lineJoin = "round"
  ctx.strokeStyle = "black"
  ctx.fillStyle = yellow ? "#ffdf36" : "white"
  // Keep a clear gap between captions, including for scripts with tall marks.
  const min = Math.max(10, Math.round(edge * 0.026))
  for (
    let px = Math.max(min, Math.round(edge * sizes[size]));
    px >= min;
    px = px === min ? 0 : Math.max(min, Math.floor(px * 0.9))
  ) {
    ctx.font = "900 " + px + 'px Impact, "Arial Black", sans-serif'
    ctx.lineWidth = px * 0.12
    const limit = width - 2 * margin - ctx.lineWidth
    const lines = wrap(text, (line) => ctx.measureText(line).width <= limit)
    const metrics = lines.map((line) => ctx.measureText(line))
    if (
      metrics.some(
        (t) =>
          Math.max(t.actualBoundingBoxLeft, t.actualBoundingBoxRight) * 2 >
          limit
      )
    )
      continue
    const asc = Math.max(
      px * 0.8,
      ...metrics.map((t) => t.actualBoundingBoxAscent)
    )
    const desc = Math.max(
      px * 0.2,
      ...metrics.map((t) => t.actualBoundingBoxDescent)
    )
    const step = asc + desc + px * 0.2
    const block = (lines.length - 1) * step + asc + desc
    if (block + margin > height * 0.47) continue
    const y = (top ? margin : height - margin - block) + asc
    lines.forEach((line, i) => {
      ctx.strokeText(line, width / 2, y + i * step)
      ctx.fillText(line, width / 2, y + i * step)
    })
    return true
  }
  return false
}
