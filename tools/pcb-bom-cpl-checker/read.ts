import { readCsv } from "@workspace/record-csv/table"
import { readAssembly } from "./compare"
import type { InputKind } from "./compare"

function kiCadPositionRows(text: string) {
  const lines = text.split(/\r\n|\r|\n/)
  const heading = /^\s*#\s+Ref\s+.+\bPosX\s+PosY\s+Rot\s+Side\s*$/i
  if (!lines.some((line) => heading.test(line))) return null
  return lines.map((line) => {
    if (heading.test(line)) return ["Ref", "PosX", "PosY"]
    const body = line.trim()
    if (!body || body.startsWith("#")) return []
    const fields = body.split(/\s+/)
    return [fields[0] ?? "", fields.at(-4) ?? "", fields.at(-3) ?? ""]
  })
}

export async function readAssemblyFile(file: File, kind: InputKind) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  if (/\.xlsx$/i.test(file.name)) {
    if (bytes[0] !== 0x50 || bytes[1] !== 0x4b)
      throw new Error("Invalid workbook")
    const { read, utils } = await import("xlsx")
    const workbook = read(bytes, { dense: true, cellHTML: false })
    for (const name of workbook.SheetNames) {
      const sheet = workbook.Sheets[name]
      if (!sheet || (sheet["!type"] && sheet["!type"] !== "sheet")) continue
      const rows = (sheet["!data"] ?? []).map((row) =>
        Array.from(row ?? [], (cell) =>
          cell?.v == null
            ? ""
            : cell.t === "n"
              ? String(cell.v)
              : utils.format_cell(cell)
        )
      )
      const table = readAssembly(
        Array.from(rows, (row) => row ?? []),
        kind
      )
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
