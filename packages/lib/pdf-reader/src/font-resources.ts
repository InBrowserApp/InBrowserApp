import { PDFArray, PDFDict, PDFDocument, PDFName, PDFStream } from "pdf-lib"

const key = PDFName.of
type Status = "embedded" | "missing" | "unknown"
export type Font = {
  name: string
  type: string
  status: Status
  subset: boolean
  unicode: boolean
  pages: number[]
}
export type FontError = "failed" | "limit" | "locked"
type Resource = Font & { program?: PDFStream }

const utf8 = new TextDecoder("utf-8", { fatal: true })

function nameOf(dict: PDFDict, field: string) {
  const name = dict.lookupMaybe(key(field), PDFName)
  if (!name) return
  try {
    return utf8
      .decode(name.asBytes())
      .replace(/[\p{Cc}\p{Cf}]/gu, " ")
      .trim()
  } catch {
    // A PDF name can contain arbitrary bytes. Preserve legacy names as escapes.
    return name.toString().slice(1)
  }
}

function isNonEmptyStream(stream: unknown): stream is PDFStream {
  return stream instanceof PDFStream && stream.getContentsSize() > 0
}

function embedding(
  font: PDFDict,
  type: string
): Pick<Resource, "status" | "program"> {
  if (type === "Type3") {
    const glyphs = font.lookupMaybe(key("CharProcs"), PDFDict)
    return glyphs?.keys().some((name) => isNonEmptyStream(glyphs.lookup(name)))
      ? { status: "embedded" }
      : { status: "unknown" }
  }
  const face =
    type === "Type0"
      ? font.lookupMaybe(key("DescendantFonts"), PDFArray)?.lookup(0)
      : font
  if (
    !(face instanceof PDFDict) ||
    !["Type0", "Type1", "MMType1", "TrueType"].includes(type)
  )
    return { status: "unknown" }
  const descriptor = face.lookupMaybe(key("FontDescriptor"), PDFDict)
  if (!descriptor) return { status: "missing" }
  const files = ["FontFile", "FontFile2", "FontFile3"]
  for (const field of files) {
    const program = descriptor.lookup(key(field))
    if (isNonEmptyStream(program)) return { status: "embedded", program }
  }
  return {
    status: files.some((field) => descriptor.has(key(field)))
      ? "unknown"
      : "missing",
  }
}

export async function readFontResources(
  file: File
): Promise<Resource[] | FontError> {
  if (file.size > 32 * 1024 * 1024) return "limit"
  const doc = await PDFDocument.load(await file.arrayBuffer(), {
    ignoreEncryption: true,
    updateMetadata: false,
  })
  if (doc.isEncrypted) return "locked"
  const pages = doc.getPages()
  if (!pages.length) return "failed"
  if (pages.length > 2000) return "limit"
  const fonts = new Map<PDFDict, Resource>()
  let remaining = 100000
  for (const [i, page] of pages.entries()) {
    const resources = page.node.Resources()
    if (!resources) continue
    // A Form XObject can be shared or cyclic. Count each resource once per page.
    const pending = new Set([resources])
    function addForm(object: unknown) {
      if (
        object instanceof PDFStream &&
        object.dict.lookup(key("Subtype")) === key("Form")
      ) {
        const nested = object.dict.lookupMaybe(key("Resources"), PDFDict)
        if (nested) pending.add(nested)
      }
    }
    for (const dict of pending) {
      for (const kind of ["Font", "ExtGState", "XObject"]) {
        const entries = dict.lookupMaybe(key(kind), PDFDict)
        for (const [alias, ref] of entries?.entries() ?? []) {
          if (--remaining < 0) return "limit"
          if (kind === "XObject") {
            addForm(doc.context.lookup(ref))
            continue
          }
          const resource = doc.context.lookup(ref, PDFDict)
          if (kind === "ExtGState") {
            const mask = resource.lookup(key("SMask"))
            if (mask instanceof PDFDict) addForm(mask.lookup(key("G")))
          }
          // Graphics states can select a font with a [font, size] pair.
          const font =
            kind === "Font"
              ? resource
              : resource.lookupMaybe(key("Font"), PDFArray)?.lookup(0, PDFDict)
          if (!font) continue
          let row = fonts.get(font)
          if (!row) {
            const name =
              nameOf(font, "BaseFont") ||
              nameOf(font, "Name") ||
              alias.toString()
            const type = nameOf(font, "Subtype") ?? ""
            if (fonts.size >= 5000 || name.length > 512 || type.length > 64)
              return "limit"
            row = {
              name,
              type,
              ...embedding(font, type),
              subset: /^[A-Z]{6}\+./.test(name),
              unicode: isNonEmptyStream(font.lookup(key("ToUnicode"))),
              pages: [],
            }
            fonts.set(font, row)
          }
          if (row.pages.at(-1) !== i + 1) row.pages.push(i + 1)
        }
      }
    }
  }
  const order = { missing: 0, unknown: 1, embedded: 2 }
  return [...fonts.values()].sort((a, b) => order[a.status] - order[b.status])
}

export function normalizeFontNamesInWorker() {
  // pdf-lib only decodes uppercase hex. Normalize before it interns names so
  // #2b (+) and #232b (literal #2b) stay distinct inside this dedicated worker.
  const originalName = PDFName.of
  PDFName.of = (name) =>
    originalName(
      name.replace(/#[0-9a-f]{2}/gi, (escape) => escape.toUpperCase())
    )
}
