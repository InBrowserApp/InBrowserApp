import { cellAddress, parseRange } from "@workspace/spreadsheet-export/range"
import {
  decode,
  id,
  limit,
  withWorkbook,
} from "@workspace/spreadsheet-export/parts"
import type { Link } from "./types"
type FormulaLink = { target: string; label?: string }
function literal(formula: string): FormulaLink | undefined {
  const match =
    /^\s*(?:_xlfn\.)?HYPERLINK\s*\(\s*"((?:""|[^"])*)"\s*(?:,([\s\S]*))?\)\s*$/i.exec(
      formula
    )
  if (!match) return
  const target = match[1]!.replaceAll('""', '"')
  const expression = match[2]?.trim()
  if (!expression) return { target, label: target }
  const text = /^"((?:""|[^"])*)"$/.exec(expression)
  if (text) return { target, label: text[1]!.replaceAll('""', '"') }
  // A closing parenthesis outside the label means the link is part of another expression.
  let depth = 0
  for (const ch of expression.replace(/"(?:""|[^"])*"|'(?:''|[^'])*'/g, "")) {
    if (ch === "(") depth++
    if (ch === ")" && --depth < 0) return
  }
  if (!depth) return { target }
  return
}
export async function extract(file: File) {
  return withWorkbook(file, async ({ sheets, xml, relationships, has }) => {
    const strings: string[] = []
    if (has("xl/sharedStrings.xml")) {
      let value = "",
        inText = false,
        phonetic = false
      await xml(
        "xl/sharedStrings.xml",
        ({ local }) => {
          if (local === "rPh") phonetic = true
          if (local === "t" && !phonetic) inText = true
        },
        ({ local }) => {
          if (local === "rPh") phonetic = false
          if (local === "t") inText = false
          if (local === "si") {
            limit(strings.length >= 500000)
            strings.push(decode(value))
            value = ""
          }
        },
        (s) => {
          if (inText) value += s
        }
      )
    }
    const rows: Link[] = []
    let size = 0
    for (const [path, sheet] of sheets) {
      const targets = await relationships(path, "hyperlink")
      const labels = new Map<string, string>()
      const shared = new Map<string, FormulaLink>()
      const links: { row: number; column: number; link: Link }[] = []
      function add(
        address: string,
        target: string,
        label: string,
        inserted = false
      ) {
        if (!target) return
        const { r, c } = parseRange(address)!.s
        if (inserted) label = labels.get(cellAddress(r, c)) ?? label
        size += sheet.length + address.length + target.length + label.length
        limit(rows.length + links.length >= 100000 || size > 8000000)
        links.push({
          row: r,
          column: c,
          link: { sheet, address, target, label },
        })
      }
      let rowIndex = -1,
        previous = "",
        address = "",
        type = "",
        value = "",
        formula = "",
        sharedId = "",
        part = "",
        phonetic = false
      await xml(
        path,
        (tag) => {
          const a = tag.attributes
          if (tag.local === "row") {
            rowIndex = a.r ? Number(a.r.value) - 1 : rowIndex + 1
            previous = ""
          } else if (tag.local === "c") {
            // OOXML permits implicit positions. Explicit references can skip columns.
            address =
              a.r?.value ??
              cellAddress(
                rowIndex,
                previous ? parseRange(previous)!.s.c + 1 : 0
              )
            previous = address
            type = a.t?.value ?? ""
            value = formula = sharedId = ""
          } else if (tag.local === "f") {
            if (a.t?.value === "shared") sharedId = a.si?.value ?? ""
            part = "f"
          } else if (tag.local === "hyperlink" && a.ref) {
            // Keep a range as one occurrence, even when it spans an entire column.
            const ref = a.ref.value
            const key = id(tag)
            const target = key ? targets.get(key) : ""
            if (target === undefined) return
            const location = decode(a.location?.value ?? "")
            add(
              ref,
              target + (location ? "#" + location : ""),
              decode(a.display?.value ?? ""),
              true
            )
          } else if (tag.local === "rPh") phonetic = true
          else part = tag.local
        },
        ({ local }) => {
          part = ""
          if (local === "rPh") phonetic = false
          if (local !== "c" || !address) return
          const label =
            type === "s" && value
              ? (strings[Number(value)] ?? "")
              : decode(value)
          if (label) {
            limit(labels.size >= 500000)
            labels.set(address, label)
          }
          if (formula || sharedId) {
            const link = formula ? literal(formula) : shared.get(sharedId)
            if (link) {
              if (sharedId && formula) shared.set(sharedId, link)
              add(address, link.target, link.label ?? label)
            }
          }
          address = ""
        },
        (s) => {
          if (!address || phonetic) return
          if (part === "t" || part === "v") value += s
          if (part === "f") formula += s
        }
      )
      // Formula cells precede the hyperlink list in worksheet XML.
      links.sort((a, b) => a.row - b.row || a.column - b.column)
      for (const item of links) rows.push(item.link)
    }
    return rows
  })
}
