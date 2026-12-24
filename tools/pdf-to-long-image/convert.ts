import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist"

export type Format = "PNG" | "JPG"
export type ImageResult = { file: Blob; width: number; height: number }

function layout(ratios: number[], maximum: number) {
  // Find the widest canvas that fits after rounding each page independently.
  let low = 320,
    high = maximum
  let best
  while (low <= high) {
    const width = Math.floor((low + high) / 2)
    const heights = ratios.map((r) => Math.max(1, Math.round(width * r)))
    const height = heights.reduce((a, b) => a + b, 0)
    if (height <= 16384 && width * height <= 16_000_000) {
      best = { width, height, heights }
      low = width + 1
    } else high = width - 1
  }
  return best
}

async function draw(
  page: PDFPageProxy,
  canvas: HTMLCanvasElement,
  signal: AbortSignal
) {
  const viewport = page.getViewport({ scale: 1 })
  const task = page.render({
    canvas,
    viewport,
    background: "#fff",
    transform: [
      canvas.width / viewport.width,
      0,
      0,
      canvas.height / viewport.height,
      0,
      0,
    ],
  })
  const cancel = () => task.cancel()
  signal.addEventListener("abort", cancel, { once: true })
  try {
    await task.promise
    signal.throwIfAborted()
  } finally {
    signal.removeEventListener("abort", cancel)
    page.cleanup()
  }
}

export async function convert(
  pdf: PDFDocumentProxy,
  numbers: number[],
  maximum: number,
  format: Format,
  signal: AbortSignal,
  progress: (n: number) => void
): Promise<ImageResult | null> {
  const pages: PDFPageProxy[] = []
  for (const n of numbers) {
    signal.throwIfAborted()
    pages.push(await pdf.getPage(n))
  }
  signal.throwIfAborted()
  const size = layout(
    pages.map((page) => {
      const { width, height } = page.getViewport({ scale: 1 })
      return height / width
    }),
    maximum
  )
  if (!size) return null
  const { width, height, heights } = size
  const output = document.createElement("canvas")
  const scratch = document.createElement("canvas")
  try {
    output.width = width
    output.height = height
    const ctx = output.getContext("2d")!
    let y = 0
    for (const [i, page] of pages.entries()) {
      progress(i + 1)
      scratch.width = width
      scratch.height = heights[i]!
      await draw(page, scratch, signal)
      ctx.drawImage(scratch, 0, y)
      y += scratch.height
    }
    scratch.width = scratch.height = 0
    const mime = format === "PNG" ? "image/png" : "image/jpeg"
    const file = await new Promise<Blob | null>((resolve) =>
      output.toBlob(resolve, mime, 0.92)
    )
    if (!file || file.type !== mime) throw new Error("Image encoding failed")
    return { file, width, height }
  } finally {
    output.width = output.height = scratch.width = scratch.height = 0
  }
}
