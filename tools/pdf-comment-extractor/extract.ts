import { openPdfDocument } from "@workspace/pdf-reader/document"
export type Note = {
  page: number
  type: string
  author: string
  comment: string
  reply: boolean
}
export type Result = Note[] | "failed" | "locked" | "limit"
type Annotation = {
  subtype: string
  titleObj?: { str: string }
  contentsObj?: { str: string }
  richText?: { str: string }
  replyType?: string
  inReplyTo?: string
}
const markup = new Set([
  "Text",
  "FreeText",
  "Line",
  "Square",
  "Circle",
  "Polygon",
  "PolyLine",
  "Highlight",
  "Underline",
  "Squiggly",
  "StrikeOut",
  "Stamp",
  "Caret",
  "Ink",
  "Redact",
])

export async function extract(
  file: File,
  signal: AbortSignal
): Promise<Result> {
  if (file.size > 64 * 1024 * 1024) return "limit"
  const bytes = await file.arrayBuffer()
  signal.throwIfAborted()
  const task = openPdfDocument(new Uint8Array(bytes))
  const close = () => void task.destroy().catch(() => {})
  signal.addEventListener("abort", close, { once: true })
  try {
    const pdf = await task.promise
    if (pdf.numPages > 2000) return "limit"
    const notes: Note[] = []
    let length = 0
    for (let page = 1; page <= pdf.numPages; page++) {
      signal.throwIfAborted()
      const source = await pdf.getPage(page)
      const annotations: Annotation[] = await source.getAnnotations({
        intent: "any",
      })
      source.cleanup()
      for (const data of annotations) {
        // Group members inherit the primary annotation's text. Popups mirror it too.
        if (!markup.has(data.subtype) || data.replyType === "Group") continue
        const plain = data.contentsObj?.str
        const comment = plain?.trim() ? plain : data.richText?.str
        if (!comment?.trim()) continue
        const author = data.titleObj?.str ?? ""
        length += comment.length + author.length
        if (length > 2000000 || notes.length >= 10000) return "limit"
        notes.push({
          page,
          type: data.subtype,
          author,
          comment,
          reply: !!data.inReplyTo,
        })
      }
    }
    return notes
  } catch (error) {
    return error instanceof Error && error.name === "PasswordException"
      ? "locked"
      : "failed"
  } finally {
    signal.removeEventListener("abort", close)
    if (!signal.aborted) close()
  }
}
