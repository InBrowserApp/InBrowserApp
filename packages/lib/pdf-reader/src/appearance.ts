import type { PDFContext, PDFStream } from "pdf-lib"

type Rectangle = { x: number; y: number; width: number; height: number }
type Engine = Pick<
  typeof import("pdf-lib"),
  "PDFArray" | "PDFName" | "PDFNumber"
>

export function appearanceTransform(
  context: PDFContext,
  stream: PDFStream,
  target: Rectangle,
  engine: Engine
) {
  const { PDFArray, PDFName, PDFNumber } = engine
  const bbox = stream.dict.lookupMaybe(PDFName.of("BBox"), PDFArray)
  if (!bbox) return undefined
  const bounds = bbox.asRectangle()
  const x = Math.min(bounds.x, bounds.x + bounds.width)
  const y = Math.min(bounds.y, bounds.y + bounds.height)
  const width = Math.abs(bounds.width)
  const height = Math.abs(bounds.height)
  const matrix = stream.dict.lookupMaybe(PDFName.of("Matrix"), PDFArray)
  const [a = 1, b = 0, c = 0, d = 1, e = 0, f = 0] =
    matrix
      ?.asArray()
      .map((value) => context.lookup(value, PDFNumber).asNumber()) ?? []
  const transformedWidth = Math.abs(a * width) + Math.abs(c * height)
  const transformedHeight = Math.abs(b * width) + Math.abs(d * height)
  if (!transformedWidth || !transformedHeight) return undefined
  const left =
    a * x + c * y + e + Math.min(0, a * width) + Math.min(0, c * height)
  const bottom =
    b * x + d * y + f + Math.min(0, b * width) + Math.min(0, d * height)
  const sx = target.width / transformedWidth
  const sy = target.height / transformedHeight
  return { sx, sy, tx: target.x - sx * left, ty: target.y - sy * bottom }
}
