import {
  openEditablePdf,
  renderEditablePage,
} from "@workspace/pdf-reader/editing"
import { hasColor } from "./core/color"
export type Page = { number: number; color: boolean; image: string }

function inspect(canvas: HTMLCanvasElement, number: number): Page {
  const { width, height } = canvas
  const pixels = canvas.getContext("2d")!.getImageData(0, 0, width, height).data
  const thumb = document.createElement("canvas")
  const scale = 240 / Math.max(width, height)
  thumb.width = Math.max(1, Math.round(width * scale))
  thumb.height = Math.max(1, Math.round(height * scale))
  thumb.getContext("2d")!.drawImage(canvas, 0, 0, thumb.width, thumb.height)
  const image = thumb.toDataURL("image/jpeg", 0.85)
  thumb.width = thumb.height = 0
  return { number, color: hasColor(pixels), image }
}

export async function scan(
  file: File,
  signal: AbortSignal,
  progress: (current: number, total: number) => void
) {
  if (file.size > 64 * 1024 ** 2) return "limit"
  const pdf = await openEditablePdf(file, signal)
  if (pdf.numPages > 500) return "limit"
  const pages: Page[] = []
  for (let n = 1; n <= pdf.numPages; n++) {
    signal.throwIfAborted()
    progress(n, pdf.numPages)
    const page = await pdf.getPage(n)
    const { canvas } = await renderEditablePage(page, signal, {
      maxEdge: 900,
      intent: "print",
    })
    try {
      pages.push(inspect(canvas, n))
    } finally {
      canvas.width = canvas.height = 0
    }
  }
  return pages
}
