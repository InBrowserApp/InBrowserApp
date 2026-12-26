import {
  decode,
  limit,
  partPath,
  withWorkbook,
} from "@workspace/spreadsheet-export/parts"
import { cellAddress, parseRange } from "@workspace/spreadsheet-export/range"
import type { Feedback } from "./types"

export function extract(file: File) {
  return withWorkbook(file, async ({ sheets, relationships, xml, has }) => {
    const people = new Map<string, string>()
    const workbook = "xl/workbook.xml"
    for (const path of (await relationships(workbook, "person")).values()) {
      await xml(partPath(workbook, path), ({ local, attributes: a }) => {
        if (local === "person" && a.id && a.displayName) {
          limit(people.size >= 100000)
          people.set(a.id.value.toLowerCase(), decode(a.displayName.value))
        }
      })
    }
    const rows: Feedback[] = []
    let length = 0
    for (const [path, sheet] of sheets) {
      if (!has(path)) throw new Error("missing")
      const threads = new Set<string>()
      const entries: { position: number; row: Feedback }[] = []
      // Read modern conversations first. Excel also writes legacy fallback text for the same cells.
      for (const kind of ["threadedComment", "comments"]) {
        const modern = kind === "threadedComment"
        const element = modern ? "threadedComment" : "comment"
        for (const target of (await relationships(path, kind)).values()) {
          const authors: string[] = []
          let author = "",
            body = "",
            ref = "",
            person = "",
            reply = false,
            part = "",
            phonetic = false
          await xml(
            partPath(path, target),
            ({ local, attributes: a }) => {
              if (local === element) {
                ref = a.ref!.value
                person = modern
                  ? (a.personId?.value ?? "")
                  : (a.authorId?.value ?? "")
                reply = !!a.parentId
                body = ""
              } else if (local === "author" && !modern) part = "author"
              else if (local === "rPh") phonetic = true
              else if (local === (modern ? "text" : "t") && !phonetic)
                part = "body"
            },
            ({ local }) => {
              if (local === "rPh") phonetic = false
              if (local === "author" && !modern) {
                limit(authors.length >= 100000)
                authors.push(decode(author))
                author = ""
              }
              part = ""
              if (local !== element) return
              const { r, c } = parseRange(ref)!.s
              const address = cellAddress(r, c)
              if (modern) threads.add(address)
              else if (threads.has(address)) return
              const text = decode(body)
              if (!text.trim()) return
              const name =
                (modern
                  ? people.get(person.toLowerCase())
                  : authors[parseInt(person, 10)]) ?? ""
              length += sheet.length + name.length + text.length
              limit(rows.length + entries.length >= 50000 || length > 4000000)
              entries.push({
                position: r * 16384 + c,
                row: {
                  sheet,
                  address,
                  kind: modern ? (reply ? "reply" : "comment") : "note",
                  author: name,
                  text,
                },
              })
            },
            (value) => {
              if (part === "body") body += value
              if (part === "author") author += value
            }
          )
        }
      }
      entries.sort((a, b) => a.position - b.position)
      for (const { row } of entries) rows.push(row)
    }
    return rows
  })
}
