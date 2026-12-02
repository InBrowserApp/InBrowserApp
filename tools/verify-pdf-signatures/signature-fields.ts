import {
  PDFArray,
  PDFDict,
  PDFHexString,
  PDFName,
  PDFNumber,
  PDFString,
  type PDFDocument,
  type PDFObject,
} from "pdf-lib"

export type SignatureField = {
  field?: string
  format?: string
  date?: Date
  range: number[]
  content?: Uint8Array
}

function text(value?: PDFObject) {
  if (!(value instanceof PDFString || value instanceof PDFHexString))
    return undefined

  const bytes = value.asBytes()
  // PDF 2.0 permits a UTF-8 text string when it starts with a byte-order mark.
  const decoded =
    bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf
      ? new TextDecoder().decode(bytes)
      : value.decodeText()
  return decoded.trim() || undefined
}

function date(value?: PDFObject) {
  if (!(value instanceof PDFString || value instanceof PDFHexString)) {
    return undefined
  }
  try {
    return value.decodeDate()
  } catch {
    return undefined
  }
}

function readSignature(value: PDFObject, field?: string): SignatureField {
  if (!(value instanceof PDFDict)) return { field, range: [] }
  const raw = value.lookup(PDFName.of("ByteRange"))
  const range =
    raw instanceof PDFArray
      ? raw.asArray().map((item) => {
          const number = value.context.lookup(item)
          return number instanceof PDFNumber ? number.asNumber() : NaN
        })
      : []
  const format = value.lookup(PDFName.of("SubFilter"))
  const contents = value.lookup(PDFName.of("Contents"))
  return {
    field,
    format: format instanceof PDFName ? format.decodeText() : undefined,
    date: date(value.lookup(PDFName.of("M"))),
    range,
    content: contents instanceof PDFHexString ? contents.asBytes() : undefined,
  }
}

type Branch = { fields: PDFArray; parentName?: string; parentType?: PDFObject }

export function signatureFields(pdf: PDFDocument): SignatureField[] {
  const fields = pdf.catalog.AcroForm()?.lookup(PDFName.of("Fields"))
  const branches: Branch[] = fields instanceof PDFArray ? [{ fields }] : []
  const visited = new Set<PDFDict>()
  const seenValues = new Set<PDFObject>()
  const signatures: SignatureField[] = []

  function add(value: PDFObject, name?: string) {
    if (seenValues.has(value)) return
    seenValues.add(value)
    signatures.push(readSignature(value, name))
  }

  while (branches.length) {
    const { fields, parentName, parentType } = branches.pop()!
    for (let index = 0; index < fields.size(); index++) {
      const field = fields.lookup(index)
      if (!(field instanceof PDFDict) || visited.has(field)) continue
      visited.add(field)
      const type = field.lookup(PDFName.of("FT")) ?? parentType
      const label = text(field.lookup(PDFName.of("T")))
      const name =
        label && parentName ? `${parentName}.${label}` : (label ?? parentName)
      const value = field.lookup(PDFName.of("V"))
      if (type === PDFName.of("Sig") && value) add(value, name)

      const kids = field.lookup(PDFName.of("Kids"))
      if (kids instanceof PDFArray) {
        branches.push({ fields: kids, parentName: name, parentType: type })
      }
    }
  }
  const permissions = pdf.catalog.lookup(PDFName.of("Perms"))
  if (permissions instanceof PDFDict) {
    const certification = permissions.lookup(PDFName.of("DocMDP"))
    if (certification) add(certification)
  }
  return signatures
}
