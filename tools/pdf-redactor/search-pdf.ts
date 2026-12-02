import { loadViewerStyles } from "@workspace/pdf-reader/viewer-styles"
import { TextLayer } from "pdfjs-dist"
import type { PageViewport, PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist"
import { keywordQueries, matchRuns } from "./match-text"
import type { KeywordMatch, Region } from "./types"

function unit(value: number) {
  return Math.max(0, Math.min(1, value))
}

function includeLineBox(boxes: DOMRect[], box: DOMRect) {
  if (box.width <= 0 || box.height <= 0) return
  const last = boxes.at(-1)
  if (last) {
    const height = Math.min(last.height, box.height)
    const overlap =
      Math.min(last.bottom, box.bottom) - Math.max(last.top, box.top)
    const gap = Math.max(last.left, box.left) - Math.min(last.right, box.right)
    if (overlap >= height * 0.65 && gap <= height * 0.75) {
      const x = Math.min(last.left, box.left)
      const y = Math.min(last.top, box.top)
      boxes[boxes.length - 1] = DOMRect.fromRect({
        x,
        y,
        width: Math.max(last.right, box.right) - x,
        height: Math.max(last.bottom, box.bottom) - y,
      })
      return
    }
  }
  boxes.push(box)
}

function project(
  box: DOMRect,
  origin: DOMRect,
  source: PageViewport,
  target: PageViewport
): Region | undefined {
  if (box.width <= 0 || box.height <= 0) return
  const pad = Math.max(1, Math.min(box.width, box.height) * 0.1)
  const first = source.convertToPdfPoint(
    box.left - origin.left - pad,
    box.top - origin.top - pad
  )
  const last = source.convertToPdfPoint(
    box.right - origin.left + pad,
    box.bottom - origin.top + pad
  )
  const [x1, y1] = target.convertToViewportPoint(first[0]!, first[1]!)
  const [x2, y2] = target.convertToViewportPoint(last[0]!, last[1]!)
  const left = unit(Math.min(x1!, x2!) / target.width)
  const top = unit(Math.min(y1!, y2!) / target.height)
  const right = unit(Math.max(x1!, x2!) / target.width)
  const bottom = unit(Math.max(y1!, y2!) / target.height)
  return right > left && bottom > top ? { left, top, right, bottom } : undefined
}

async function findOnPage(
  page: PDFPageProxy,
  queries: string[],
  matchCase: boolean,
  host: HTMLDivElement,
  signal: AbortSignal
) {
  const content = await page.getTextContent({ disableNormalization: true })
  signal.throwIfAborted()
  const runs = content.items.filter((item) => "str" in item)
  const matches = matchRuns(runs, queries, matchCase)
  if (!matches.length) return []

  // Lay out the selectable text in reading order at rotation zero, then
  // project its client rectangles into the same viewport as the preview.
  const source = page.getViewport({ scale: 1, rotation: 0 })
  const target = page.getViewport({ scale: 1 })
  host.style.width = `${source.width}px`
  host.style.height = `${source.height}px`
  host.style.setProperty("--total-scale-factor", String(page.userUnit))
  const container = document.createElement("div")
  container.className = "textLayer"
  host.replaceChildren(container)
  const layer = new TextLayer({
    textContentSource: content,
    container,
    viewport: source,
  })
  const cancel = () => layer.cancel()
  signal.addEventListener("abort", cancel, { once: true })
  try {
    await layer.render()
    signal.throwIfAborted()
    const origin = host.getBoundingClientRect()
    const range = document.createRange()
    return matches.flatMap(({ parts, text }) => {
      const boxes: DOMRect[] = []
      for (const { run, start, end } of parts) {
        const node = layer.textDivs[run]?.firstChild
        if (!(node instanceof Text)) continue
        range.setStart(node, start)
        range.setEnd(node, end)
        includeLineBox(boxes, range.getBoundingClientRect())
      }
      const regions = boxes
        .map((box) => project(box, origin, source, target))
        .filter((region) => region !== undefined)
      return regions.length ? [{ page: page.pageNumber, text, regions }] : []
    })
  } finally {
    signal.removeEventListener("abort", cancel)
    host.replaceChildren()
  }
}

export async function searchPdf(
  pdf: PDFDocumentProxy,
  input: string,
  matchCase: boolean,
  signal: AbortSignal,
  progress: (page: number) => void
) {
  const queries = keywordQueries(input, matchCase)
  if (!queries.length) return []
  await loadViewerStyles()
  signal.throwIfAborted()
  const host = document.createElement("div")
  host.dir = "ltr"
  host.setAttribute("aria-hidden", "true")
  host.style.cssText =
    "position:fixed;inset:0 auto auto 0;visibility:hidden;pointer-events:none;--scale-factor:1;"
  document.body.append(host)
  try {
    const matches: KeywordMatch[] = []
    for (let index = 1; index <= pdf.numPages; index++) {
      signal.throwIfAborted()
      progress(index)
      const page = await pdf.getPage(index)
      const found = await findOnPage(page, queries, matchCase, host, signal)
      for (const match of found) matches.push(match)
    }
    return matches
  } finally {
    host.remove()
  }
}
