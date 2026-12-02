import { PDFDocument, degrees, type PDFImage } from "pdf-lib"
import type { Placement, SignatureImage } from "../types"

export async function signPdf(source: ArrayBuffer, placements: Placement[]) {
  const pdf = await PDFDocument.load(source, { updateMetadata: false })
  const images = new Map<SignatureImage, PDFImage>()
  for (const { page, image, box, view } of placements) {
    let png = images.get(image)
    if (!png) {
      png = await pdf.embedPng(image.url)
      images.set(image, png)
    }
    const bottom = (box.y + box.height) * view.height
    const [x, y] = view.convertToPdfPoint(box.x * view.width, bottom)
    const [rightX, rightY] = view.convertToPdfPoint(
      (box.x + box.width) * view.width,
      bottom
    )
    const width = Math.hypot(rightX - x, rightY - y)
    pdf.getPage(page - 1).drawImage(png, {
      x,
      y,
      width,
      height: width / image.aspect,
      rotate: degrees(view.rotation),
    })
  }
  return pdf.save({ updateFieldAppearances: false })
}
