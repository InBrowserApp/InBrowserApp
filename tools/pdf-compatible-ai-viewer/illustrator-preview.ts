import { openPdfDocument } from "@workspace/pdf-reader/document"
import { openReader } from "@workspace/pdf-reader"

export type PreviewError = "invalid" | "noPreview" | "locked"

function hasPdfHeader(bytes: Uint8Array) {
  return /%PDF-\d\.\d/.test(new TextDecoder().decode(bytes.subarray(0, 1024)))
}

function isIllustratorNotice(text: string) {
  const normalized = text
    .toLowerCase()
    .replace(/[®™]/g, "")
    .replace(/\s+/g, " ")
  return (
    normalized.includes("this is an adobe illustrator file") &&
    normalized.includes("saved without pdf content") &&
    normalized.includes("create pdf compatible file")
  )
}

export async function openIllustratorPreview(
  file: File,
  options: Pick<
    Parameters<typeof openReader>[0],
    "container" | "signal" | "onChange"
  >,
  onFailure: (error: PreviewError) => void
) {
  const { signal } = options
  signal.throwIfAborted()
  const bytes = new Uint8Array(await file.arrayBuffer())
  signal.throwIfAborted()
  if (!hasPdfHeader(bytes)) {
    onFailure("noPreview")
    return
  }

  const task = openPdfDocument(bytes)
  signal.addEventListener("abort", () => void task.destroy().catch(() => {}), {
    once: true,
  })
  task.onPassword = () => onFailure("locked")
  const pdf = await task.promise
  if (pdf.numPages === 1) {
    const page = await pdf.getPage(1)
    const text = await page.getTextContent().catch(() => null)
    signal.throwIfAborted()
    const renderedText =
      text?.items.map((item) => ("str" in item ? item.str : "")).join(" ") ?? ""
    if (isIllustratorNotice(renderedText)) {
      onFailure("noPreview")
      return
    }
  }
  const reader = await openReader({
    ...options,
    pdf,
    onPassword: () => onFailure("locked"),
    onError: () => onFailure("invalid"),
  })
  signal.throwIfAborted()
  reader.zoom("page-fit")
  return reader
}
