import { DOMParser } from "@xmldom/xmldom"
import {
  PatchType,
  TextRun,
  patchDetector,
  patchDocument,
  type IPatch,
} from "docx"
import { strFromU8, unzipSync, zipSync } from "fflate"
import { readCsv } from "./csv"

type Failure =
  | "invalidTemplate"
  | "noPlaceholders"
  | "unsupportedPlaceholders"
  | "invalidCsv"
  | "failed"
export type Result =
  | { kind: "ready"; archive: Blob }
  | { kind: "missingFields"; fields: string[] }
  | { kind: Failure }
export type Update = Result | { kind: "progress"; done: number; total: number }

const zipMime = "application/zip"
const mainType =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"
const editableTypes = new Set([
  mainType,
  "application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml",
])
const contentTypes = "[Content_Types].xml"
const contentTypeNamespace =
  "http://schemas.openxmlformats.org/package/2006/content-types"

function textPatch(value: string): IPatch {
  const children = value
    .split(/\r\n|\r|\n/)
    .map(
      (text, index) => new TextRun({ text, break: index > 0 ? 1 : undefined })
    )
  return { type: PatchType.PARAGRAPH, children }
}

async function openTemplate(file: File) {
  if (!/\.docx$/i.test(file.name)) return null
  try {
    const original = unzipSync(new Uint8Array(await file.arrayBuffer()))
    const manifest = original[contentTypes]
    if (!manifest) return null
    const xml = new DOMParser({
      onError: (_level, message) => {
        throw new Error(message)
      },
    }).parseFromString(strFromU8(manifest), "application/xml")
    const overrides = Array.from(
      xml.getElementsByTagNameNS(contentTypeNamespace, "Override")
    )
    const names = new Map<string, string>()
    const editable: Record<string, Uint8Array> = {}
    let hasMain = false
    for (const part of overrides) {
      const kind = part.getAttribute("ContentType") ?? ""
      const name = part.getAttribute("PartName")?.slice(1)
      const bytes = name && original[name]
      if (!editableTypes.has(kind) || !name || !bytes) continue
      const scopedName = `word/template-part-${names.size}.xml`
      names.set(scopedName, name)
      editable[scopedName] = bytes
      if (kind === mainType) hasMain = true
    }
    if (!hasMain) return null

    // Work on a copy of editable parts and carry other package parts through verbatim.
    const data = zipSync(editable, { level: 0 })
    return {
      data,
      names,
      original,
      fields: await patchDetector({ data, trimPlaceholders: true }),
    }
  } catch {
    return null
  }
}

export async function fillBatch(
  template: File,
  csv: File,
  report: (done: number, total: number) => void
): Promise<Result> {
  const input = await openTemplate(template)
  if (!input) return { kind: "invalidTemplate" }
  const { data, names, original, fields } = input
  if (!fields.length) return { kind: "noPlaceholders" }

  const table = await readCsv(csv)
  if (!table) return { kind: "invalidCsv" }
  const missing = fields.filter((field) => !table.columns.includes(field))
  if (missing.length) return { kind: "missingFields", fields: missing }

  // Unique markers keep literal braces in CSV cells from becoming template fields.
  const marker = { start: `__word_fill_${crypto.randomUUID()}_`, end: "__" }
  const ids = fields.map((_field, index) => index.toString(36))
  const prepared = await patchDocument({
    data,
    outputType: "uint8array",
    keepOriginalStyles: true,
    trimPlaceholders: true,
    patches: Object.fromEntries(
      fields.map((field, index) => [
        field,
        textPatch(marker.start + ids[index] + marker.end),
      ])
    ),
  })
  if ((await patchDetector({ data: prepared, trimPlaceholders: true })).length)
    return { kind: "unsupportedPlaceholders" }

  const indices = fields.map((field) => table.columns.indexOf(field))
  const files: Record<string, Uint8Array> = {}
  for (const [index, row] of table.rows.entries()) {
    const patches = Object.fromEntries(
      ids.map((id, field) => [id, textPatch(row[indices[field]!]!)])
    )
    const name = `document-${String(index + 1).padStart(Math.max(3, String(table.rows.length).length), "0")}.docx`
    const patched = await patchDocument({
      data: prepared,
      outputType: "uint8array",
      keepOriginalStyles: true,
      placeholderDelimiters: marker,
      patches,
    })
    const next = unzipSync(patched)
    const output = { ...original }
    for (const [scopedName, originalName] of names) {
      const bytes = next[scopedName]
      if (!bytes) throw new Error("Filled document part missing")
      output[originalName] = bytes
    }
    files[name] = zipSync(output)
    report(index + 1, table.rows.length)
  }
  const zip = zipSync(files, { level: 0 })
  return {
    kind: "ready",
    archive: new Blob([zip.slice().buffer], { type: zipMime }),
  }
}
