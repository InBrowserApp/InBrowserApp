import { openPdfDocument } from "@workspace/pdf-reader/document"
export type Link = { url: string; pages: number[] }
export type Result = Link[] | "failed" | "locked" | "limit"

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
    const links = new Map<string, Link>()
    let count = 0
    let length = 0
    for (let page = 1; page <= pdf.numPages; page++) {
      signal.throwIfAborted()
      const source = await pdf.getPage(page)
      const annotations: { subtype: string; url?: string }[] =
        await source.getAnnotations({
          intent: "any",
        })
      source.cleanup()
      for (const { subtype, url } of annotations) {
        // Use PDF.js's normalized destination, never the raw action or unsafeUrl.
        if (subtype !== "Link" || !url || !/^https?:\/\//.test(url)) continue
        length += url.length
        if (++count > 10000 || length > 2000000) return "limit"
        const link = links.get(url)
        if (!link) links.set(url, { url, pages: [page] })
        else if (link.pages.at(-1) !== page) link.pages.push(page)
      }
    }
    return [...links.values()]
  } catch (error) {
    return error instanceof Error && error.name === "PasswordException"
      ? "locked"
      : "failed"
  } finally {
    signal.removeEventListener("abort", close)
    if (!signal.aborted) close()
  }
}
