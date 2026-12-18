import { PDFDocument, PageSizes, StandardFonts } from "pdf-lib"
import type { Diagram } from "./ticks"
export async function worksheet(
  d: Diagram,
  paper: string,
  copies: number,
  title: string
) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  const page = pdf.addPage(paper === "A4" ? PageSizes.A4 : PageSizes.Letter)
  const { width, height } = page.getSize()
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const scale = (width - 72) / 1100
  const size = d.size * scale
  for (let i = 0; i < copies; i++) {
    const center = height - 24 - ((i + 0.5) * (height - 48)) / copies
    const at = (x: number, y: number) => ({
      x: 36 + x * scale,
      y: center + (80 - y) * scale,
    })
    for (const [x, y, u, v] of d.lines)
      page.drawLine({ start: at(x, y), end: at(u, v), thickness: 1.2 })
    for (const { x, y, label } of d.text) {
      const value = label.replace("−", "-")
      const pos = at(x, y)
      page.drawText(value, {
        font,
        size,
        x: pos.x - font.widthOfTextAtSize(value, size) / 2,
        y: pos.y,
      })
    }
  }
  return (await pdf.save()).slice()
}
