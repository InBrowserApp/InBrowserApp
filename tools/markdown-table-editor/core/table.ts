import { Marked, type Tokens } from "marked"
import Papa from "papaparse"

export type Alignment = "default" | "left" | "center" | "right"
export type InputFormat = "markdown" | "csv" | "tsv"
export type Table = {
  alignments: Alignment[]
  header: string[]
  rows: string[][]
}

const markdown = new Marked({ gfm: true })
const separator: Record<Alignment, string> = {
  default: "---",
  left: ":---",
  center: ":---:",
  right: "---:",
}

export function importTable(source: string, format: InputFormat) {
  if (!source.trim()) return { error: "emptyImport" } as const

  if (format === "markdown") {
    const table = markdown
      .lexer(source)
      .find((token): token is Tokens.Table => token.type === "table")
    if (!table) return { error: "invalidMarkdown" } as const

    return {
      table: {
        alignments: table.align.map((alignment) => alignment ?? "default"),
        header: table.header.map((cell) => cell.text),
        rows: table.rows.map((row) => row.map((cell) => cell.text)),
      } satisfies Table,
    }
  }

  const { data, errors, meta } = Papa.parse<string[]>(source, {
    delimiter: format === "csv" ? "," : "\t",
  })
  if (errors.length) return { error: "invalidDelimited" } as const
  // Papa Parse returns an extra record after a final line ending.
  if (source.endsWith(meta.linebreak)) data.pop()
  const [header, ...rows] = data

  const width = data.reduce((maximum, row) => Math.max(maximum, row.length), 0)
  const formatRow = (row: string[]) =>
    Array.from({ length: width }, (_, column) =>
      (row[column] ?? "")
        .replace(/[\\`*_[\]<>~&]/g, "\\$&")
        .replace(/\r\n?|\n/g, "<br>")
    )
  return {
    table: {
      alignments: Array<Alignment>(width).fill("default"),
      header: formatRow(header!),
      rows: rows.map(formatRow),
    } satisfies Table,
  }
}

export function formatTable({ alignments, header, rows }: Table) {
  const formatRow = (cells: string[]) =>
    "| " +
    cells
      .map((cell) =>
        cell
          .trim()
          .replace(/(\\*)\|/g, (pipe, slashes: string) =>
            slashes.length % 2 ? pipe : slashes + "\\|"
          )
      )
      .join(" | ") +
    " |"

  return [
    formatRow(header),
    formatRow(alignments.map((alignment) => separator[alignment])),
    ...rows.map(formatRow),
  ].join("\n")
}
