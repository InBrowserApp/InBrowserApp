type PlanImage = { blob: Blob; width: number; height: number }

export type PlanSource = {
  pageCount: number
  renderPage: (page: number, signal: AbortSignal) => Promise<PlanImage>
}

async function readImage(blob: Blob, signal: AbortSignal): Promise<PlanImage> {
  const url = URL.createObjectURL(blob)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    signal.throwIfAborted()
    return { blob, width: image.naturalWidth, height: image.naturalHeight }
  } finally {
    URL.revokeObjectURL(url)
  }
}

async function openPdf(file: File, signal: AbortSignal): Promise<PlanSource> {
  const [{ openPdfDocument }, { renderPdfScan }, bytes] = await Promise.all([
    import("@workspace/pdf-reader/document"),
    import("@workspace/pdf-reader/conversion"),
    file.arrayBuffer(),
  ])
  signal.throwIfAborted()
  const task = openPdfDocument(new Uint8Array(bytes))
  const dispose = () => {
    void task.destroy().catch(() => {})
  }
  signal.addEventListener("abort", dispose, { once: true })
  try {
    const pdf = await task.promise
    return {
      pageCount: pdf.numPages,
      async renderPage(number, renderSignal) {
        const page = await pdf.getPage(number)
        const canvas = document.createElement("canvas")
        await renderPdfScan(page, canvas, renderSignal, {
          includeAnnotations: true,
        })
        const blob = await new Promise<Blob | null>((resolve) => {
          canvas.toBlob(resolve, "image/png")
        })
        renderSignal.throwIfAborted()
        if (!blob) throw new Error("Could not encode the PDF page")
        return { blob, width: canvas.width, height: canvas.height }
      },
    }
  } catch (error) {
    signal.removeEventListener("abort", dispose)
    if (!signal.aborted) dispose()
    throw error
  }
}

export async function openPlan(
  file: File | undefined,
  signal: AbortSignal
): Promise<PlanSource> {
  if (file && (file.type === "application/pdf" || /\.pdf$/i.test(file.name))) {
    return openPdf(file, signal)
  }
  if (
    file &&
    !/\.(?:png|jpe?g|webp)$/i.test(file.name) &&
    !["image/png", "image/jpeg", "image/webp"].includes(file.type)
  ) {
    throw new Error("Unsupported floor plan format")
  }
  const blob =
    file ??
    (await fetch(new URL("./sample.png", import.meta.url), { signal }).then(
      (response) => response.blob()
    ))
  const image = await readImage(blob, signal)
  return { pageCount: 1, renderPage: async () => image }
}
