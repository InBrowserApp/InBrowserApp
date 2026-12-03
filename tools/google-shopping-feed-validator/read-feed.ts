import Papa from "papaparse"

import { fields } from "./feed-types"
import type { Finding, Location, ParsedFeed, Product } from "./feed-types"

const google = "http://base.google.com/ns/1.0"
const atom = "http://www.w3.org/2005/Atom"
const rss1 = "http://purl.org/rss/1.0/"
const rdf = "http://www.w3.org/1999/02/22-rdf-syntax-ns#"

function readXml(source: string): ParsedFeed {
  const document = new DOMParser().parseFromString(source, "application/xml")
  const root = document.documentElement
  if (!root || document.getElementsByTagName("parsererror").length > 0) {
    return { products: [], findings: [{ code: "invalidXml" }] }
  }

  const isAtom = root.localName === "feed" && root.namespaceURI === atom
  const isRss1 = root.localName === "RDF" && root.namespaceURI === rdf
  const isRss2 = root.localName === "rss" && root.namespaceURI === null
  if (!isAtom && !isRss1 && !isRss2)
    return { products: [], findings: [{ code: "unsupportedXml" }] }

  const itemsHost = isRss2
    ? Array.from(root.children).find(
        (child) => child.localName === "channel" && child.namespaceURI === null
      )
    : root
  const itemName = isAtom ? "entry" : "item"
  const itemNamespace = isAtom ? atom : isRss1 ? rss1 : null
  const items = Array.from(itemsHost?.children ?? []).filter(
    (child) =>
      child.localName === itemName && child.namespaceURI === itemNamespace
  )
  return {
    products: items.map((item, index) => {
      const product = new Map<string, string[]>()
      const googleFields = new Set<string>()
      for (const node of Array.from(item.children)) {
        let key = node.localName
        let value = node.textContent?.trim() ?? ""
        if (node.namespaceURI === google) {
          if (key === "structured_title" || key === "structured_description") {
            value =
              Array.from(node.children)
                .find(
                  (child) =>
                    child.localName === "content" &&
                    (child.namespaceURI === google ||
                      child.namespaceURI === null)
                )
                ?.textContent?.trim() ?? ""
          }
          if (!fields.has(key)) continue
          if (!googleFields.has(key)) {
            googleFields.add(key)
            product.delete(key)
          }
        } else {
          if (node.namespaceURI !== itemNamespace) continue
          if (isAtom && key === "summary") key = "description"
          if (isAtom && key === "link") {
            const rel = node.getAttribute("rel")
            if (rel && rel !== "alternate") continue
            value = node.getAttribute("href")?.trim() ?? ""
          }
          if (
            !["title", "description", "link"].includes(key) &&
            !(isAtom && key === "id")
          )
            continue
          if (googleFields.has(key)) continue
        }
        const values = product.get(key)
        if (values) values.push(value)
        else product.set(key, [value])
      }
      return { location: { kind: "item", number: index + 1 }, fields: product }
    }),
    findings: [],
  }
}

function readDelimited(source: string): ParsedFeed {
  let parsed = Papa.parse<string[]>(source, {
    delimitersToGuess: ["\t", ",", ";", "|"],
  })
  if (parsed.errors.some((error) => error.code === "UndetectableDelimiter")) {
    const header = Papa.parse<string[]>(source, { delimiter: "\t", preview: 1 })
    if ((header.data[0]?.length ?? 0) > 1)
      parsed = Papa.parse<string[]>(source, { delimiter: "\t" })
  }
  const findings: Finding[] = []
  const header: Location = { kind: "row", number: 1 }
  if (parsed.meta.delimiter !== "\t" && parsed.data[0]?.length !== 1)
    findings.push({ code: "delimitedFormat", warning: true })

  const quoteRows = new Set(
    parsed.errors
      .filter((error) => error.type === "Quotes")
      .map((error) => (error.row ?? 0) + 1)
  )
  if (quoteRows.size) {
    return {
      products: [],
      findings: [
        ...findings,
        ...Array.from(quoteRows, (number) => ({
          location: { kind: "row" as const, number },
          code: "invalidQuotes" as const,
        })),
      ],
    }
  }

  const [raw = [], ...records] = parsed.data
  const headers = new Map<string, number>()
  for (const [index, original] of raw.entries()) {
    const field = original
      .trim()
      .toLowerCase()
      .replace(/^(?:g:)/, "")
      .replace(/[ -]+/g, "_")
    if (!fields.has(field)) continue
    if (headers.has(field)) {
      findings.push({
        location: header,
        code: "duplicateHeader",
        params: { field },
      })
      continue
    }
    headers.set(field, index)
    if (field !== original)
      findings.push({
        location: header,
        code: "renameHeader",
        warning: true,
        params: { field, original },
      })
  }

  const products: Product[] = []
  for (const [index, row] of records.entries()) {
    if (row.every((cell) => !cell.trim())) continue
    const location = { kind: "row", number: index + 2 } as const
    if (row.length !== raw.length) {
      findings.push({
        location,
        code: "rowWidth",
        params: { actual: row.length, expected: raw.length },
      })
      continue
    }
    products.push({
      location,
      fields: new Map(
        [...headers].map(([field, col]) => [field, [row[col]!.trim()]])
      ),
    })
  }
  return { products, findings, headers: new Set(headers.keys()) }
}

export function readFeed(source: string): ParsedFeed {
  const text = source.replace(/^\uFEFF/, "")
  return text.trimStart().startsWith("<")
    ? readXml(text.trim())
    : readDelimited(text)
}
