import type { PDFPageProxy } from "pdfjs-dist"
import { normalizeGlyphs } from "@workspace/pdf-reader/text-layout"
import type { PageView, TextBox } from "../types"

type TextContent = Awaited<ReturnType<PDFPageProxy["getTextContent"]>>

export function readTextBoxes(content: TextContent, view: PageView): TextBox[] {
  const boxes: TextBox[] = []
  for (const item of content.items) {
    if (!("str" in item) || !item.str.trim()) continue
    const [a, b, c, d, x, y] = item.transform as [
      number,
      number,
      number,
      number,
      number,
      number,
    ]
    const advance = Math.hypot(a, b) || 1
    const up = Math.hypot(c, d) || 1
    // Measure the visible text on the same viewport as the page preview.
    const [left, baseline] = view.convertToViewportPoint(x, y)
    const [right] = view.convertToViewportPoint(
      x + (a / advance) * item.width,
      y + (b / advance) * item.width
    )
    const [, top] = view.convertToViewportPoint(
      x + (c / up) * item.height,
      y + (d / up) * item.height
    )
    boxes.push({
      text: normalizeGlyphs(item.str.trim()),
      left: (Math.min(left, right) / view.width) * 100,
      right: (Math.max(left, right) / view.width) * 100,
      y: ((baseline + top) / 2 / view.height) * 100,
      height: Math.max(0.1, (Math.abs(baseline - top) / view.height) * 100),
      ...(item.dir === "rtl" && { rtl: true }),
    })
  }
  return boxes
}
