import type { Term } from "./core/words"
export const palettes = {
  ocean: ["#104e85", "#00787c", "#5542aa", "#1670b6", "#00705a", "#82285b"],
  sunset: ["#94234d", "#bc4220", "#68358c", "#a35a00", "#cb2855", "#703726"],
  forest: ["#12513f", "#578123", "#13627a", "#82501e", "#117266", "#455f20"],
}
export type Palette = keyof typeof palettes
const width = 1600,
  height = 1000
type Box = { x: number; y: number; w: number; h: number }
function position(w: number, h: number, placed: Box[]) {
  // Follow an elliptical spiral out from the most frequent word.
  for (let i = 0; i < 4800; i++) {
    const angle = Math.sqrt(i) * 0.6
    const radius = angle * 16
    const x = width / 2 + Math.cos(angle) * radius * 1.6
    const y = height / 2 + Math.sin(angle) * radius
    if (x < w + 20 || x > width - w - 20 || y < h + 20 || y > height - h - 20)
      continue
    if (
      !placed.some(
        (box) =>
          Math.abs(x - box.x) < w + box.w && Math.abs(y - box.y) < h + box.h
      )
    )
      return { x, y, w, h }
  }
  return undefined
}

export function draw(
  canvas: HTMLCanvasElement,
  terms: Term[],
  palette: Palette
) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return null
  ctx.fillStyle = "white"
  ctx.fillRect(0, 0, width, height)
  ctx.textAlign = "center"
  ctx.textBaseline = "alphabetic"
  const colors = palettes[palette]
  const shown: Term[] = []
  const boxes: Box[] = []
  const font = (px: number) => "bold " + px + "px sans-serif"
  ctx.font = font(100)
  const sized = terms
    .filter((t) => t.word.length <= 120)
    .map((t) => {
      const weight = (t.count / terms[0]!.count) ** 0.65
      const ratio = ctx.measureText(t.word).width / 100
      return { term: t, weight, ratio }
    })
  // Scale the whole cloud to its estimated ink area before fitting long labels.
  const area = sized.reduce((sum, t) => sum + t.ratio * t.weight * t.weight, 0)
  const scale = Math.min(245, Math.sqrt((width * height * 0.67) / area))
  for (const { term, weight, ratio } of sized) {
    const px = Math.floor(Math.min(1450 / ratio, Math.max(30, scale * weight)))
    if (px < 20) continue
    ctx.font = font(px)
    const m = ctx.measureText(term.word)
    const w = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 2
    const h = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / 2
    const box = position(w + 10, h + 10, boxes)
    if (!box) continue
    ctx.fillStyle = colors[shown.length % colors.length]!
    ctx.fillText(
      term.word,
      box.x + m.actualBoundingBoxLeft - w,
      box.y + m.actualBoundingBoxAscent - h
    )
    boxes.push(box)
    shown.push(term)
  }
  return shown
}
