import {
  decodePDFRawStream,
  PDFArray,
  PDFDict,
  PDFDocument,
  PDFHexString,
  PDFName,
  PDFRawStream,
  PDFString,
} from "pdf-lib"

const Names = PDFName.of("Names")
const EmbeddedFiles = PDFName.of("EmbeddedFiles")
const Kids = PDFName.of("Kids")
const AF = PDFName.of("AF")
const Annots = PDFName.of("Annots")
const Subtype = PDFName.of("Subtype")
const FileAttachment = PDFName.of("FileAttachment")
const FS = PDFName.of("FS")
const EF = PDFName.of("EF")
const Desc = PDFName.of("Desc")
const fileKeys = ["UF", "F", "Unix", "Mac", "DOS"].map(PDFName.of)

type Candidate = {
  name: string
  description: string
  document: boolean
  pages: Set<number>
}

function text(value: unknown) {
  return value instanceof PDFString || value instanceof PDFHexString
    ? value.decodeText()
    : ""
}

function filename(value: string, fallback: string) {
  const basename = (value.split(/[/\\]/).at(-1) ?? "")
    .normalize("NFC")
    .replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069<>:"|?*]/gu, "_")
    .trim()
    .replace(/^[. ]+|[. ]+$/g, "")
  if (!basename) return fallback
  return /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(basename)
    ? `_${basename}`
    : basename
}

function uniqueName(name: string, used: Set<string>) {
  const dot = name.lastIndexOf(".")
  const base = dot > 0 ? name.slice(0, dot) : name
  const extension = dot > 0 ? name.slice(dot) : ""
  let result = name
  let suffix = 2
  while (used.has(result.toLowerCase())) {
    result = `${base} (${suffix++})${extension}`
  }
  used.add(result.toLowerCase())
  return result
}

function eachArray(value: unknown, visit: (entry: unknown) => void) {
  if (!(value instanceof PDFArray)) return
  for (let index = 0; index < value.size(); index++) visit(value.lookup(index))
}

function collectAttachments(pdf: PDFDocument) {
  const files = new Map<PDFRawStream, Candidate>()
  function add(spec: unknown, page?: number, fallback = "") {
    if (!(spec instanceof PDFDict)) return
    const embedded = spec.lookup(EF)
    if (!(embedded instanceof PDFDict)) return
    const stream = fileKeys
      .map((key) => embedded.lookup(key))
      .find((value) => value instanceof PDFRawStream)
    if (!stream) return
    let entry = files.get(stream)
    if (!entry) {
      const name = fileKeys.map((key) => text(spec.lookup(key))).find(Boolean)
      entry = {
        name: name || fallback,
        description: text(spec.lookup(Desc)),
        document: false,
        pages: new Set(),
      }
      files.set(stream, entry)
    }
    if (page === undefined) entry.document = true
    else entry.pages.add(page)
  }

  const names = pdf.catalog.lookup(Names)
  const nodes = names instanceof PDFDict ? [names.lookup(EmbeddedFiles)] : []
  const visited = new Set<PDFDict>()
  while (nodes.length) {
    const node = nodes.pop()
    if (!(node instanceof PDFDict) || visited.has(node)) continue
    visited.add(node)
    const entries = node.lookup(Names)
    if (entries instanceof PDFArray) {
      for (let index = 0; index + 1 < entries.size(); index += 2) {
        add(entries.lookup(index + 1), undefined, text(entries.lookup(index)))
      }
    }
    const children = node.lookup(Kids)
    if (children instanceof PDFArray) {
      for (let index = children.size() - 1; index >= 0; index--) {
        nodes.push(children.lookup(index))
      }
    }
  }

  eachArray(pdf.catalog.lookup(AF), (spec) => add(spec))
  for (const [index, page] of pdf.getPages().entries()) {
    const pageNumber = index + 1
    eachArray(page.node.lookup(AF), (spec) => add(spec, pageNumber))
    eachArray(page.node.lookup(Annots), (annotation) => {
      if (!(annotation instanceof PDFDict)) return
      if (annotation.lookup(Subtype) === FileAttachment) {
        add(annotation.lookup(FS), pageNumber)
      }
      eachArray(annotation.lookup(AF), (spec) => add(spec, pageNumber))
    })
  }
  return files
}

export type Attachment = {
  file: File
  description: string
  document: boolean
  pages: number[]
}

export async function extractAttachments(
  file: File,
  signal: AbortSignal
): Promise<
  | { attachments: Attachment[]; unreadable: number }
  | { error: "protectedError" }
> {
  const bytes = await file.arrayBuffer()
  signal.throwIfAborted()
  const pdf = await PDFDocument.load(bytes, {
    ignoreEncryption: true,
    updateMetadata: false,
  })
  if (pdf.isEncrypted) return { error: "protectedError" }
  signal.throwIfAborted()
  const attachments: Attachment[] = []
  const used = new Set<string>()
  let unreadable = 0
  for (const [stream, entry] of collectAttachments(pdf)) {
    signal.throwIfAborted()
    try {
      const data = decodePDFRawStream(stream).decode()
      const name = uniqueName(
        filename(entry.name, `attachment-${attachments.length + 1}`),
        used
      )
      attachments.push({
        file: new File([data.slice()], name, {
          lastModified: file.lastModified,
        }),
        description: entry.description,
        document: entry.document,
        pages: [...entry.pages],
      })
    } catch {
      unreadable++
    }
  }
  return { attachments, unreadable }
}
