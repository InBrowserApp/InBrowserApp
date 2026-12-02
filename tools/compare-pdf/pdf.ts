import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist"
import { openPdfDocument } from "@workspace/pdf-reader/document"
import { reflowPdfText } from "@workspace/pdf-reader/text-layout"
import { comparePixels } from "@workspace/raster-image/compare-pixels"
import { alignPages, words } from "./core/align"
import type { Fingerprint, PagePair, Session } from "./types"

async function open(file: File, signal: AbortSignal) {
  const buffer = await file.arrayBuffer()
  signal.throwIfAborted()
  const task = openPdfDocument(new Uint8Array(buffer))
  signal.addEventListener(
    "abort",
    () => {
      void task.destroy().catch(() => {})
    },
    { once: true }
  )
  return task.promise
}

function canvas(width: number, height: number) {
  const element = document.createElement("canvas")
  element.width = Math.max(1, Math.ceil(width))
  element.height = Math.max(1, Math.ceil(height))
  return element
}

async function render(page: PDFPageProxy, scale: number, signal: AbortSignal) {
  signal.throwIfAborted()
  const base = page.getViewport({ scale: 1 })
  const viewport = page.getViewport({ scale })
  const image = canvas(viewport.width, viewport.height)
  const task = page.render({ canvas: image, viewport, background: "#fff" })
  const cancel = () => task.cancel()
  signal.addEventListener("abort", cancel, { once: true })
  try {
    const [content] = await Promise.all([page.getTextContent(), task.promise])
    signal.throwIfAborted()
    const text = reflowPdfText(content, base)
      .map(({ text }) => text)
      .join("\n\n")
    return { image, text }
  } finally {
    signal.removeEventListener("abort", cancel)
    page.cleanup()
  }
}

async function hash(bytes: Uint8Array<ArrayBuffer>) {
  const digest = await crypto.subtle.digest("SHA-256", bytes)
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("")
}

function pageInk(image: HTMLCanvasElement) {
  const edge = 32
  const thumbnail = canvas(edge, edge)
  const context = thumbnail.getContext("2d")!
  context.imageSmoothingQuality = "high"
  context.drawImage(image, 0, 0, edge, edge)
  const { data } = context.getImageData(0, 0, edge, edge)
  thumbnail.width = thumbnail.height = 0
  const ink = new Uint8Array(data.length / 4)
  for (let offset = 0; offset < data.length; offset += 4) {
    const light =
      0.2126 * data[offset]! +
      0.7152 * data[offset + 1]! +
      0.0722 * data[offset + 2]!
    // Treat faint scan background as white when matching page structure.
    ink[offset / 4] = Math.max(0, 246 - Math.round(light))
  }
  return ink
}

async function fingerprints(
  pdf: PDFDocumentProxy,
  signal: AbortSignal,
  tick: () => void
) {
  const result: Fingerprint[] = []
  for (let index = 1; index <= pdf.numPages; index++) {
    signal.throwIfAborted()
    const page = await pdf.getPage(index)
    const { width, height } = page.getViewport({ scale: 1 })
    const { image, text } = await render(
      page,
      Math.min(1.25, 960 / Math.max(width, height)),
      signal
    )
    const pixels = image
      .getContext("2d")!
      .getImageData(0, 0, image.width, image.height)
    const [visual, selectable] = await Promise.all([
      hash(new Uint8Array(pixels.data)),
      hash(new TextEncoder().encode(text)),
    ])
    const blank =
      !text &&
      new Uint32Array(
        pixels.data.buffer,
        pixels.data.byteOffset,
        pixels.data.byteLength / 4
      ).every((pixel) => pixel === 0xffffffff)
    const ink = pageInk(image)
    image.width = image.height = 0
    result.push({
      key: `${width}:${height}:${visual}:${selectable}`,
      terms: words(text),
      ink,
      blank,
    })
    tick()
  }
  return result
}

export async function compareDocuments(
  files: [File, File],
  signal: AbortSignal,
  progress: (done: number, total: number) => void
): Promise<Session> {
  const [original, revised] = await Promise.all([
    open(files[0], signal),
    open(files[1], signal),
  ])
  if (!original.numPages || !revised.numPages)
    throw new Error("Expected two PDFs with pages")
  const total = original.numPages + revised.numPages
  let done = 0
  progress(done, total)
  const tick = () => progress(++done, total)
  const left = await fingerprints(original, signal, tick)
  const right = await fingerprints(revised, signal, tick)
  return { original, revised, pairs: alignPages(left, right) }
}

function paddedPixels(image: HTMLCanvasElement, width: number, height: number) {
  const layer = canvas(width, height)
  const context = layer.getContext("2d")!
  context.drawImage(image, 0, 0)
  const { data } = context.getImageData(0, 0, width, height)
  layer.width = layer.height = 0
  return data
}

export async function readPair(
  session: Session,
  pair: PagePair,
  signal: AbortSignal
) {
  const [a, b] = await Promise.all([
    pair.original ? session.original.getPage(pair.original) : undefined,
    pair.revised ? session.revised.getPage(pair.revised) : undefined,
  ])
  const edge = (page: PDFPageProxy | undefined) => {
    const viewport = page?.getViewport({ scale: 1 })
    return viewport ? Math.max(viewport.width, viewport.height) : 0
  }
  const scale = Math.min(2, 1800 / Math.max(edge(a), edge(b)))
  const [original, revised] = await Promise.all([
    a && render(a, scale, signal),
    b && render(b, scale, signal),
  ])
  if (!original || !revised)
    return { original, revised, mask: original?.image ?? revised?.image }
  const width = Math.max(original.image.width, revised.image.width)
  const height = Math.max(original.image.height, revised.image.height)
  const mask = canvas(width, height)
  const context = mask.getContext("2d")!
  const result = context.createImageData(width, height)
  const changed = comparePixels(
    paddedPixels(original.image, width, height),
    paddedPixels(revised.image, width, height),
    result.data,
    0
  )
  if (changed) context.putImageData(result, 0, 0)
  return { original, revised, mask: changed ? mask : undefined }
}

export type PairPreview = Awaited<ReturnType<typeof readPair>>
