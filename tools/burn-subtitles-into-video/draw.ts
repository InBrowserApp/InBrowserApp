import { wrapCaption } from "./core/captions"

export type Style = {
  position: "top" | "bottom"
  size: "small" | "medium" | "large"
}

const sizes = { small: 0.044, medium: 0.06, large: 0.078 }

export function drawCaption(
  ctx: CanvasRenderingContext2D,
  text: string,
  style: Style
) {
  const { width, height } = ctx.canvas
  const size = Math.min(height, width) * sizes[style.size]
  ctx.font = "600 " + size + "px sans-serif"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  const lines = wrapCaption(
    text,
    (line) => ctx.measureText(line).width <= width * 0.88
  )
  const spacing = size * 1.36
  const block = spacing * lines.length
  const top =
    style.position === "top"
      ? height * 0.09
      : height * 0.91 - Math.min(block, height * 0.82)
  ctx.save()
  ctx.translate(width / 2, top)
  if (block > height * 0.82) {
    const scale = (height * 0.82) / block
    ctx.scale(scale, scale)
  }
  for (const [index, line] of lines.entries()) {
    const w = ctx.measureText(line).width + size * 0.72
    ctx.fillStyle = "rgba(0,0,0,0.76)"
    ctx.fillRect(-w / 2, index * spacing, w, spacing)
    ctx.fillStyle = "white"
    ctx.fillText(line, 0, (index + 0.5) * spacing)
  }
  ctx.restore()
}
