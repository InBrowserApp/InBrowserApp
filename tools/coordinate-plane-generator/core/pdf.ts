import { PDFDocument, PageSizes, StandardFonts, rgb } from "pdf-lib"
import { strokes, type Plane } from "./plane"

export async function worksheet(
  d: Plane,
  paper: string,
  copies: number,
  title: string
) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  const page = pdf.addPage(paper === "A4" ? PageSizes.A4 : PageSizes.Letter)
  const { width, height } = page.getSize()
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const columns = copies === 4 ? 2 : 1
  const rows = copies / columns
  const w = (width - 48) / columns
  const h = (height - 48) / rows
  const scale = Math.min(w, h) / 720
  const size = 16 * scale
  for (let i = 0; i < copies; i++) {
    const cx = 24 + w * ((i % columns) + 0.5)
    const cy = height - 24 - h * (Math.floor(i / columns) + 0.5)
    const at = (x: number, y: number) => ({
      x: cx + (x - 360) * scale,
      y: cy + (360 - y) * scale,
    })
    for (const {
      key,
      width,
      color: [r, g, b],
    } of strokes) {
      const color = rgb(r / 255, g / 255, b / 255)
      for (const [x, y, u, v] of d[key])
        page.drawLine({
          start: at(x, y),
          end: at(u, v),
          thickness: width * scale,
          color,
        })
    }
    for (const label of d.labels) {
      const value = label.text.replace("−", "-")
      const p = at(label.x, label.y)
      const span = font.widthOfTextAtSize(value, size)
      const x = p.x - span * (label.end ? 1 : 0.5)
      page.drawRectangle({
        x: x - scale,
        y: p.y - 2 * scale,
        width: span + 2 * scale,
        height: 16 * scale,
        color: rgb(1, 1, 1),
      })
      page.drawText(value, { font, size, x, y: p.y })
    }
  }
  return (await pdf.save()).slice()
}
