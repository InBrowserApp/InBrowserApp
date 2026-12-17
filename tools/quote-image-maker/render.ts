import {
  quoteLimit,
  creditLimit,
  wrap,
  type Theme,
  type Font,
} from "./core/quote"
type Context = CanvasRenderingContext2D
function backdrop(ctx: Context, theme: Theme) {
  const { width: w, height: h } = ctx.canvas
  const edge = Math.min(w, h)
  if (theme === "dawn") {
    const sky = ctx.createLinearGradient(0, 0, 0, h)
    sky.addColorStop(0, "#fff4df")
    sky.addColorStop(0.56, "#ffdfc1")
    sky.addColorStop(1, "#ee9680")
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = "#ffedbd"
    ctx.beginPath()
    ctx.arc(w * 0.69, h * 0.884, edge * 0.105, 0, Math.PI * 2)
    ctx.fill()
    // Draw overlapping ridges across the lower edge of the card.
    for (const [layer, color] of [
      "#ca7763",
      "#a45351",
      "#71394a",
      "#392d45",
    ].entries()) {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(0, h)
      for (let x = 0; x <= w; x += 2) {
        const t = x / w
        const y =
          0.837 +
          layer * 0.051 +
          0.048 * Math.sin(t * 5 + layer * 2.4 - 1.35) +
          0.012 * Math.sin(t * 15 + layer) +
          0.004 * Math.cos(t * 39 + layer * 8)
        ctx.lineTo(x, h * y)
      }
      ctx.lineTo(w, h)
      ctx.fill()
    }
    return { ink: "#442733", accent: "#a75541" }
  }
  const dark = theme === "ink"
  ctx.fillStyle = dark ? "#142635" : "#fffdf5"
  ctx.fillRect(0, 0, w, h)
  const accent = dark ? "#edcb8e" : "#897444"
  ctx.strokeStyle = accent
  ctx.lineWidth = edge * 0.002
  const pad = edge * 0.045
  ctx.strokeRect(pad, pad, w - 2 * pad, h - 2 * pad)
  if (dark) {
    for (const x of [pad, w - pad])
      for (const y of [pad, h - pad]) {
        ctx.beginPath()
        ctx.arc(x, y, pad * 0.53, 0, Math.PI * 2)
        ctx.stroke()
      }
  }
  return { ink: dark ? "#fff8e8" : "#1e3f35", accent }
}

function paragraphs(text: string) {
  const probe = document.createElement("bdi")
  probe.dir = "auto"
  return text
    .trim()
    .split("\n")
    .map((value) => {
      probe.textContent = value
      const direction: CanvasDirection = probe.matches(":dir(rtl)")
        ? "rtl"
        : "ltr"
      return { value, direction }
    })
}

function block(
  ctx: Context,
  text: ReturnType<typeof paragraphs>,
  px: number,
  font: string,
  width: number
) {
  ctx.font = px + "px " + font
  const lines = text.flatMap(({ value, direction }) => {
    ctx.direction = direction
    return wrap(value, (line) => ctx.measureText(line).width <= width).map(
      (line) => ({
        line,
        direction,
        metrics: ctx.measureText(line),
      })
    )
  })
  const metrics = lines.map((l) => l.metrics)
  const asc = Math.max(
    0.8 * px,
    ...metrics.map((t) => t.actualBoundingBoxAscent)
  )
  const desc = Math.max(
    0.2 * px,
    ...metrics.map((t) => t.actualBoundingBoxDescent)
  )
  const step = asc + desc + 0.24 * px
  return {
    height: step * lines.length - 0.24 * px,
    wide: metrics.some(
      (t) =>
        Math.max(t.actualBoundingBoxLeft, t.actualBoundingBoxRight) * 2 >
        width + px * 0.08
    ),
    paint(top: number) {
      ctx.font = px + "px " + font
      lines.forEach(({ line, direction }, i) => {
        ctx.direction = direction
        ctx.fillText(line, ctx.canvas.width / 2, top + asc + i * step)
      })
    },
  }
}

export function draw(
  canvas: HTMLCanvasElement,
  quote: string,
  credit: string,
  theme: Theme,
  font: Font
) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return "failed"
  if (!quote.trim()) return "empty"
  if (quote.length > quoteLimit || credit.length > creditLimit) return "long"
  const body = paragraphs(quote)
  const source = credit.trim() ? paragraphs(credit) : null
  const { width: w, height: h } = canvas
  const edge = Math.min(w, h)
  const width = w * 0.78
  const gap = edge * 0.074
  const center = theme === "dawn" ? h * 0.433 : h * 0.5
  ctx.textAlign = "center"
  ctx.textBaseline = "alphabetic"
  const min = Math.ceil(edge * 0.03)
  for (
    let px = Math.round(edge * 0.094);
    ;
    px = Math.max(min, Math.floor(px * 0.92))
  ) {
    const main = block(
      ctx,
      body,
      px,
      font === "serif"
        ? 'Georgia,"Times New Roman",serif'
        : "system-ui,sans-serif",
      width
    )
    const by = source
      ? block(
          ctx,
          source,
          Math.max(edge * 0.028, px * 0.46),
          "system-ui,sans-serif",
          width
        )
      : null
    const total = main.height + (by ? gap + by.height : 0)
    if (
      !main.wide &&
      !by?.wide &&
      total < h * (theme === "dawn" ? 0.64 : 0.74)
    ) {
      const { ink, accent } = backdrop(ctx, theme)
      const top = center - total / 2
      ctx.fillStyle = ink
      main.paint(top)
      if (by) {
        ctx.fillStyle = accent
        ctx.fillRect(
          w / 2 - edge * 0.056,
          top + main.height + gap / 2,
          edge * 0.112,
          edge * 0.003
        )
        ctx.fillStyle = ink
        by.paint(top + main.height + gap)
      }
      return null
    }
    if (px === min) return "long"
  }
}
