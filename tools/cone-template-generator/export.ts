import type { Pattern } from "./core/pattern"

export function svgFile({ width, height, cut, join }: Pattern) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}mm" height="${height}mm" viewBox="0 0 ${width} ${height}" fill="none" stroke-width="0.2">
<path id="cut" stroke="#111" d="${cut}"/>
${join ? `<path id="seam" stroke="#2563eb" stroke-dasharray="2 1.5" d="${join}"/>` : ""}
</svg>`
}
export async function pdfFile({ width, height, cut, join }: Pattern) {
  const { PDFDocument, rgb } = await import("pdf-lib")
  const scale = 72 / 25.4
  const document = await PDFDocument.create()
  const page = document.addPage([width * scale, height * scale])
  const style = { y: height * scale, scale, borderWidth: 0.2 }
  page.drawSvgPath(cut, { ...style, borderColor: rgb(0, 0, 0) })
  if (join)
    page.drawSvgPath(join, {
      ...style,
      borderColor: rgb(0.15, 0.39, 0.92),
      borderDashArray: [2, 1.5],
    })
  return new Uint8Array(await document.save())
}
