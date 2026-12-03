import { parseInvoice } from "./parse"
import type { Invoice } from "./model"

type OpenError = "unsupported" | "invalid" | "missingXml" | "protectedPdf"
type OpenResult = { invoice: Invoice; pdf: boolean } | { error: OpenError }

const invoiceFilename =
  /(?:^|[/\\])(?:factur-x|zugferd(?:-invoice)?|xrechnung)\.xml$/i

async function readPdf(
  bytes: Uint8Array,
  signal: AbortSignal
): Promise<OpenResult> {
  const { openPdfDocument } = await import("@workspace/pdf-reader/document")
  signal.throwIfAborted()
  const task = openPdfDocument(bytes)
  try {
    const pdf = await task.promise
    signal.throwIfAborted()
    const attachments = await pdf.getAttachments()
    const candidates = [...(attachments ?? [])]
      .filter(
        ([id, attachment]) =>
          /\.xml$/i.test(id) || /\.xml$/i.test(attachment.filename)
      )
      .sort(
        ([idA, a], [idB, b]) =>
          Number(
            invoiceFilename.test(idB) || invoiceFilename.test(b.filename)
          ) -
          Number(invoiceFilename.test(idA) || invoiceFilename.test(a.filename))
      )
    for (const [id] of candidates) {
      signal.throwIfAborted()
      try {
        const bytes = await pdf.getAttachmentContent(id)
        const invoice = bytes && parseInvoice(bytes)
        if (invoice) return { invoice, pdf: true }
      } catch {
        // Other attachments can contain unrelated or unreadable XML.
      }
    }
    return { error: "missingXml" }
  } finally {
    await task.destroy()
  }
}

export async function openInvoice(
  file: File,
  signal: AbortSignal
): Promise<OpenResult> {
  try {
    const bytes = new Uint8Array(await file.arrayBuffer())
    signal.throwIfAborted()
    const header = new TextDecoder().decode(bytes.subarray(0, 1024))
    if (
      header.trimStart().startsWith("%PDF-") ||
      /\.pdf$/i.test(file.name) ||
      file.type === "application/pdf"
    ) {
      return await readPdf(bytes, signal)
    }
    if (
      !/\.xml$/i.test(file.name) &&
      !/^(application|text)\/xml$/.test(file.type) &&
      !header.replaceAll("\0", "").trimStart().startsWith("<")
    ) {
      return { error: "unsupported" }
    }
    const invoice = parseInvoice(bytes)
    return invoice ? { invoice, pdf: false } : { error: "unsupported" }
  } catch (error) {
    return {
      error:
        error instanceof Error && error.name === "PasswordException"
          ? "protectedPdf"
          : "invalid",
    }
  }
}
