import {
  PDFArray,
  PDFDict,
  PDFHexString,
  PDFName,
  PDFNumber,
  PDFRef,
  PDFString,
  type PDFDocument,
  type PDFObject,
} from "pdf-lib"

const pdfName = PDFName.of

function readText(value: PDFObject | undefined) {
  if (!(value instanceof PDFString || value instanceof PDFHexString)) return ""
  const bytes = value.asBytes()
  // PDF 2.0 also allows a UTF-8 BOM in text strings.
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    return new TextDecoder().decode(bytes)
  }
  return value.decodeText()
}

function namedDestinations(catalog: PDFDict) {
  const destinations = new Map<string, PDFObject>()
  const legacyNames = new Map<string, PDFObject>()
  const legacy = catalog.lookup(pdfName("Dests"))
  if (legacy instanceof PDFDict) {
    for (const [key, value] of legacy.entries())
      legacyNames.set(key.decodeText(), value)
  }

  const names = catalog.lookup(pdfName("Names"))
  const root =
    names instanceof PDFDict ? names.lookup(pdfName("Dests")) : undefined
  const pending = [root]
  const visited = new Set<PDFDict>()
  for (const entry of pending) {
    if (!(entry instanceof PDFDict) || visited.has(entry)) continue
    visited.add(entry)
    const pairs = entry.lookup(pdfName("Names"))
    if (pairs instanceof PDFArray) {
      for (let i = 0; i + 1 < pairs.size(); i += 2) {
        destinations.set(readText(pairs.lookup(i)), pairs.get(i + 1))
      }
    }
    const kids = entry.lookup(pdfName("Kids"))
    if (kids instanceof PDFArray) {
      for (let i = 0; i < kids.size(); i++) pending.push(kids.lookup(i))
    }
  }
  return { destinations, legacyNames }
}

function createPageResolver(document: PDFDocument) {
  const { destinations, legacyNames } = namedDestinations(document.catalog)
  const pages = document.getPages()
  const byRef = new Map(pages.map(({ ref }, index) => [ref, index + 1]))

  return (item: PDFDict): number | null => {
    let destination = item.lookup(pdfName("Dest"))
    if (!destination) {
      const action = item.lookup(pdfName("A"))
      if (
        action instanceof PDFDict &&
        action.lookup(pdfName("S")) === pdfName("GoTo")
      ) {
        destination = action.lookup(pdfName("D"))
      }
    }
    if (
      destination instanceof PDFName ||
      destination instanceof PDFString ||
      destination instanceof PDFHexString
    ) {
      const name =
        destination instanceof PDFName
          ? destination.decodeText()
          : readText(destination)
      // Name objects use /Dests, strings use the /Names tree. Prefer the
      // matching namespace when the same label exists in both.
      const target =
        destination instanceof PDFName
          ? (legacyNames.get(name) ?? destinations.get(name))
          : (destinations.get(name) ?? legacyNames.get(name))
      destination = document.context.lookup(target)
      if (destination instanceof PDFDict)
        destination = destination.lookup(pdfName("D"))
    }

    const page =
      destination instanceof PDFArray && destination.size()
        ? destination.get(0)
        : undefined
    if (page instanceof PDFRef) return byRef.get(page) ?? null
    if (page instanceof PDFNumber) {
      const index = page.asNumber()
      if (Number.isInteger(index) && index >= 0 && index < pages.length)
        return index + 1
    }
    return null
  }
}

export type Bookmark = {
  id: number
  depth: number
  title: string
  page: number | null
}

type SourceBookmark = {
  bookmark: Bookmark
  dictionary: PDFDict
  reference: PDFRef | null
}
export function readBookmarkTree(document: PDFDocument) {
  const outline = document.catalog.lookup(pdfName("Outlines"))
  const source = new Map<number, SourceBookmark>()
  const first =
    outline instanceof PDFDict ? outline.get(pdfName("First")) : undefined
  if (!first)
    return {
      document,
      source,
      bookmarks: [] as Bookmark[],
      pageCount: document.getPageCount(),
    }
  const resolvePage = createPageResolver(document)
  const seen = new Set([outline])
  const pending: { reference: PDFObject | undefined; depth: number }[] = [
    { reference: first, depth: 0 },
  ]
  while (pending.length) {
    const { reference, depth } = pending.pop()!
    const item = document.context.lookup(reference)
    if (!(item instanceof PDFDict) || seen.has(item)) continue
    seen.add(item)
    const bookmark = {
      id: source.size,
      depth,
      title: readText(item.lookup(pdfName("Title"))),
      page: resolvePage(item),
    }
    source.set(bookmark.id, {
      bookmark,
      dictionary: item,
      reference: reference instanceof PDFRef ? reference : null,
    })
    pending.push({ reference: item.get(pdfName("Next")), depth })
    pending.push({ reference: item.get(pdfName("First")), depth: depth + 1 })
  }

  return {
    document,
    source,
    bookmarks: Array.from(source.values(), ({ bookmark }) => bookmark),
    pageCount: document.getPageCount(),
  }
}
