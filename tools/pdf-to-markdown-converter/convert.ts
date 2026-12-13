import { isNumberedScan, withLoadedPdf } from "@workspace/pdf-reader/conversion"
import { openPdfDocument } from "@workspace/pdf-reader/document"
import { reflowPdfText } from "@workspace/pdf-reader/text-layout"
import { pageMarkdown, startsItem } from "./core/markdown"

export async function convert(
  file: File,
  signal: AbortSignal,
  progress: (page: number, total: number) => void
) {
  signal.throwIfAborted()
  const data = new Uint8Array(await file.arrayBuffer())
  signal.throwIfAborted()
  return withLoadedPdf(openPdfDocument(data), signal, async (pdf, wait) => {
    const pages: string[] = []
    const skipped: number[] = []
    for (let i = 1; i <= pdf.numPages; i++) {
      signal.throwIfAborted()
      progress(i, pdf.numPages)
      const page = await wait(pdf.getPage(i))
      try {
        const content = await wait(page.getTextContent())
        const viewport = page.getViewport({ scale: 1 })
        const blocks = reflowPdfText(content, viewport, startsItem)
        // A solitary year on a cover with a logo is still meaningful text.
        const numberedScan =
          (await isNumberedScan(page, blocks, wait)) &&
          content.items.some((item) => {
            if (!("str" in item) || !item.str.trim()) return false
            const y = viewport.convertToViewportPoint(
              item.transform[4]!,
              item.transform[5]!
            )[1]!
            return y < viewport.height * 0.12 || y > viewport.height * 0.88
          })
        if (!blocks.length || numberedScan) {
          skipped.push(i)
          pages.push("")
        } else pages.push(pageMarkdown(blocks, pages.length === skipped.length))
      } finally {
        page.cleanup()
      }
    }
    return { pages, skipped }
  })
}
