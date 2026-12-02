import type { PDFPageProxy } from "pdfjs-dist"

export async function openEditablePdf(file: File, signal: AbortSignal) {
  const [{ openPdfDocument }, buffer] = await Promise.all([
    import("./document"),
    file.arrayBuffer(),
  ])
  signal.throwIfAborted()
  const task = openPdfDocument(new Uint8Array(buffer))
  const close = () => void task.destroy().catch(() => {})
  signal.addEventListener("abort", close, { once: true })
  try {
    const pdf = await task.promise
    if (!pdf.numPages || (await pdf.getPermissions()) !== null) {
      throw new Error("Expected an unlocked PDF with pages")
    }
    return pdf
  } catch (error) {
    signal.removeEventListener("abort", close)
    if (!signal.aborted) close()
    throw error
  }
}

export async function renderEditablePage(
  page: PDFPageProxy,
  signal: AbortSignal,
  {
    maxEdge = 1200,
    intent = "display",
  }: { maxEdge?: number; intent?: "display" | "print" } = {}
) {
  signal.throwIfAborted()
  const view = page.getViewport({ scale: 1 })
  const scale = Math.min(2, maxEdge / Math.max(view.width, view.height))
  const canvas = document.createElement("canvas")
  canvas.width = Math.max(1, Math.round(view.width * scale))
  canvas.height = Math.max(1, Math.round(view.height * scale))
  const horizontal = view.width / canvas.width
  const vertical = view.height / canvas.height
  const task = page.render({
    canvas,
    viewport: view,
    transform: [1 / horizontal, 0, 0, 1 / vertical, 0, 0],
    background: "#fff",
    intent,
  })
  const cancel = () => task.cancel()
  signal.addEventListener("abort", cancel, { once: true })
  try {
    await task.promise
    signal.throwIfAborted()
    return { canvas, view }
  } finally {
    signal.removeEventListener("abort", cancel)
    page.cleanup()
  }
}

export async function renderAnnotationPng(
  page: PDFPageProxy,
  ids: ReadonlySet<string>,
  signal: AbortSignal,
  {
    region,
    ...options
  }: Pick<
    Parameters<PDFPageProxy["render"]>[0],
    "intent" | "annotationMode"
  > & { region?: [number, number, number, number] }
) {
  const { OPS, Util } = await import("pdfjs-dist")
  signal.throwIfAborted()
  const size = page.getViewport({ scale: 1, rotation: 0 })
  const scale = Math.min(
    3,
    8192 / Math.max(size.width, size.height),
    Math.sqrt(16_000_000 / (size.width * size.height))
  )
  const viewport = page.getViewport({ scale, rotation: 0 })
  const area: [number, number, number, number] = region
    ? [...region]
    : [0, 0, viewport.width, viewport.height]
  if (region) {
    Util.applyTransform(area, viewport.transform)
    Util.applyTransform(area, viewport.transform, 2)
  }
  const [x1, y1, x2, y2] = area
  const width = Math.abs(x2 - x1)
  const height = Math.abs(y2 - y1)
  const canvas = document.createElement("canvas")
  canvas.width = Math.ceil(width)
  canvas.height = Math.ceil(height)
  const canvasContext = canvas.getContext("2d", { alpha: true })
  if (!canvasContext) throw new Error("Could not create an annotation layer")
  const sx = canvas.width / width
  const sy = canvas.height / height
  let insideAnnotation = false
  try {
    const task = page.render({
      ...options,
      canvas: null,
      canvasContext,
      viewport,
      transform: [sx, 0, 0, sy, -Math.min(x1, x2) * sx, -Math.min(y1, y2) * sy],
      background: "transparent",
      operationsFilter: (index, { fnArray, argsArray }) => {
        if (fnArray[index] === OPS.beginAnnotation) {
          insideAnnotation = ids.has(argsArray[index][0])
        }
        const include = insideAnnotation
        if (fnArray[index] === OPS.endAnnotation) insideAnnotation = false
        return include
      },
    })
    const cancel = () => task.cancel()
    signal.addEventListener("abort", cancel, { once: true })
    try {
      await task.promise
      signal.throwIfAborted()
    } finally {
      signal.removeEventListener("abort", cancel)
    }
    const png = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob)
        else reject(new Error("Could not render annotations"))
      }, "image/png")
    })
    return png.arrayBuffer()
  } finally {
    canvas.width = canvas.height = 0
  }
}
