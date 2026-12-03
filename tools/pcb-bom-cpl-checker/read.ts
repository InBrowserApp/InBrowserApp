import { readCsv } from "@workspace/record-csv/table"
import { readAssembly } from "./compare"
import type { InputKind } from "./compare"

function kiCadPositionRows(text: string) {
  const lines = text.split(/\r\n|\r|\n/)
  const headerIndex = lines.findIndex((line) =>
    /^\s*#\s+Ref\s+.+\bPosX\s+PosY\s+Rot\s+Side\s*$/i.test(line)
  )
  const heading = lines[headerIndex]
  if (!heading) return null

  // KiCad right-aligns PosX and PosY in fixed-width fields.
  const xEnd = heading.search(/\bPosX\b/i) + 4
  const yEnd = heading.search(/\bPosY\b/i) + 4
  const sideStart = heading.search(/\bSide\s*$/i)
  const width = yEnd - xEnd - 2
  if (width < 9) return null

  return lines.map((line, index) => {
    if (index === headerIndex) return ["Ref", "PosX", "PosY"]
    const body = line.trim()
    if (!body || body.startsWith("#") || index < headerIndex) return []
    const actualSide = /\b(?:top|bottom)\s*$/i.exec(line)?.index ?? sideStart
    // The tail stays aligned even when a long footprint shifts earlier fields.
    const shift = actualSide - sideStart
    return [
      body.split(/\s+/, 1)[0] ?? "",
      line.slice(xEnd - width + shift, xEnd + shift),
      line.slice(yEnd - width + shift, yEnd + shift),
    ]
  })
}

export async function readAssemblyFile(file: File, kind: InputKind) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  if (/\.xlsx$/i.test(file.name)) {
    if (bytes[0] !== 0x50 || bytes[1] !== 0x4b)
      throw new Error("Invalid workbook")
    const { read } = await import("xlsx")
    const workbook = read(bytes, {
      dense: true,
      cellHTML: false,
      cellDates: true,
    })
    for (const name of workbook.SheetNames) {
      const sheet = workbook.Sheets[name]
      if (!sheet || (sheet["!type"] && sheet["!type"] !== "sheet")) continue
      const rows = Array.from(sheet["!data"] ?? [], (row) =>
        Array.from(row ?? [], (cell) =>
          cell?.t === "e" ? "" : String(cell?.v ?? "")
        )
      )
      const table = readAssembly(rows, kind)
      if (table) return { name: `${file.name} · ${name}`, table }
    }
    return null
  }

  if (kind === "CPL" && /\.(pos|txt)$/i.test(file.name)) {
    const rows = kiCadPositionRows(new TextDecoder().decode(bytes))
    if (rows) {
      const table = readAssembly(rows, kind)
      return table && { name: file.name, table }
    }
  }
  const parsed = readCsv(bytes, file.name)
  const table = readAssembly(parsed.rows, kind, parsed.format.directive ? 1 : 0)
  return table && { name: file.name, table }
}
