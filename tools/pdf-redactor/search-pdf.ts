import type { PageViewport, PDFDocumentProxy } from "pdfjs-dist"
import type {
  NativeMatch,
  NativeReply,
  NativeRequest,
  PdfBox,
} from "./pdfium-search"
import type { KeywordMatch, Region } from "./types"

function unit(value: number) {
  return Math.max(0, Math.min(1, value))
}

function lineBoxes(boxes: PdfBox[]) {
  const lines: PdfBox[] = []
  for (const box of boxes) {
    if (box.right <= box.left || box.top <= box.bottom) continue
    const last = lines.at(-1)
    if (last) {
      const height = Math.min(last.top - last.bottom, box.top - box.bottom)
      const overlap =
        Math.min(last.top, box.top) - Math.max(last.bottom, box.bottom)
      const gap =
        Math.max(last.left, box.left) - Math.min(last.right, box.right)
      if (overlap >= height * 0.65 && gap <= height * 0.75) {
        lines[lines.length - 1] = {
          left: Math.min(last.left, box.left),
          right: Math.max(last.right, box.right),
          bottom: Math.min(last.bottom, box.bottom),
          top: Math.max(last.top, box.top),
        }
        continue
      }
    }
    lines.push(box)
  }
  return lines
}

function project(box: PdfBox, view: PageViewport): Region | undefined {
  // Keep a small margin for raster antialiasing at the actual glyph boundary.
  const pad = Math.max(
    1,
    Math.min(box.right - box.left, box.top - box.bottom) * 0.08
  )
  const [x1, y1] = view.convertToViewportPoint(box.left - pad, box.top + pad)
  const [x2, y2] = view.convertToViewportPoint(
    box.right + pad,
    box.bottom - pad
  )
  const left = unit(Math.min(x1!, x2!) / view.width)
  const top = unit(Math.min(y1!, y2!) / view.height)
  const right = unit(Math.max(x1!, x2!) / view.width)
  const bottom = unit(Math.max(y1!, y2!) / view.height)
  return right > left && bottom > top ? { left, top, right, bottom } : undefined
}

async function searchInWorker(
  request: NativeRequest,
  signal: AbortSignal,
  progress: (page: number) => void
) {
  const worker = new Worker(new URL("./search.worker.ts", import.meta.url), {
    type: "module",
  })
  let cancel: (() => void) | undefined
  try {
    return await new Promise<NativeMatch[]>((resolve, reject) => {
      cancel = () => reject(signal.reason)
      signal.addEventListener("abort", cancel, { once: true })
      worker.onmessage = ({ data }: MessageEvent<NativeReply>) => {
        if ("progress" in data) progress(data.progress)
        else if ("matches" in data) resolve(data.matches)
        else reject(new Error("Could not search the PDF"))
      }
      worker.onerror = ({ message }) => reject(new Error(message))
      worker.onmessageerror = () =>
        reject(new Error("Could not read the search results"))
      worker.postMessage(request, [request.bytes.buffer as ArrayBuffer])
    })
  } finally {
    if (cancel) signal.removeEventListener("abort", cancel)
    worker.terminate()
  }
}

export async function searchPdf(
  pdf: PDFDocumentProxy,
  input: string,
  matchCase: boolean,
  signal: AbortSignal,
  progress: (page: number) => void
) {
  const bytes = (await pdf.getData()).slice()
  signal.throwIfAborted()
  const found = await searchInWorker(
    { bytes, pages: pdf.numPages, input, matchCase },
    signal,
    progress
  )
  const matches: KeywordMatch[] = []
  const views = new Map<number, PageViewport>()
  for (const { page, text, boxes } of found) {
    signal.throwIfAborted()
    let view = views.get(page)
    if (!view) {
      view = (await pdf.getPage(page)).getViewport({ scale: 1 })
      views.set(page, view)
    }
    const regions = lineBoxes(boxes)
      .map((box) => project(box, view))
      .filter((item) => item !== undefined)
    if (regions.length) matches.push({ page, text, regions })
  }
  return matches
}
