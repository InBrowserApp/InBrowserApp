import { describe, expect, it } from "vitest"
import { formatTable, importTable } from "./table"

describe("importTable", () => {
  it("imports the first top-level GFM table with formatting and alignments", () => {
    const source = [
      "# Supplies",
      "",
      "```md",
      "| not a table to import |",
      "| --- |",
      "```",
      "",
      "| Item | Code | Quantity | Notes |",
      "| :--- | :---: | ---: | --- |",
      "| **Pen** | `a\\|b` | 2 |",
      "",
      "| Another | Table |",
      "| --- | --- |",
    ].join("\n")

    const result = importTable(source, "markdown")
    const expected = {
      alignments: ["left", "center", "right", "default"],
      header: ["Item", "Code", "Quantity", "Notes"],
      rows: [["**Pen**", "`a|b`", "2", ""]],
    } as const

    expect(result).toEqual({ table: expected })
    expect(importTable(formatTable(result.table!), "markdown")).toEqual(result)
  })

  it("imports quoted CSV with embedded commas and newlines and pads short rows", () => {
    expect(
      importTable('Item,Notes\r\n"Paper, A4","One\r\nTwo"\r\nPen', "csv")
    ).toEqual({
      table: {
        alignments: ["default", "default"],
        header: ["Item", "Notes"],
        rows: [
          ["Paper, A4", "One<br>Two"],
          ["Pen", ""],
        ],
      },
    })
  })

  it("keeps wider spreadsheet rows and treats commas as cell text", () => {
    expect(
      importTable("Item\tQuantity\nPens, blue\t12\tIn stock\n", "tsv")
    ).toEqual({
      table: {
        alignments: ["default", "default", "default"],
        header: ["Item", "Quantity", ""],
        rows: [["Pens, blue", "12", "In stock"]],
      },
    })
  })

  it("preserves blank CSV records and escapes spreadsheet text as Markdown", () => {
    const result = importTable('Name\n""\n*plain* \\| text\n', "csv")
    expect(result).toEqual({
      table: {
        alignments: ["default"],
        header: ["Name"],
        rows: [[""], ["\\*plain\\* \\\\| text"]],
      },
    })
    const slashes = "\\".repeat(3)
    expect(formatTable(result.table!)).toBe(
      "| Name |\n| --- |\n|  |\n| \\*plain\\* " + slashes + "| text |"
    )
  })

  it("reports invalid and empty inputs before replacing the grid", () => {
    expect(importTable("  \r\n", "markdown")).toEqual({ error: "emptyImport" })
    expect(importTable("# Supplies", "markdown")).toEqual({
      error: "invalidMarkdown",
    })
    expect(importTable('Item,Qty\n"unclosed,4', "csv")).toEqual({
      error: "invalidDelimited",
    })
  })
})

describe("formatTable", () => {
  it("escapes literal pipes and preserves pipes already escaped in the grid", () => {
    expect(
      formatTable({
        alignments: ["default", "right"],
        header: ["Item", "Code"],
        rows: [[" A | B ", "x\\|y"]],
      })
    ).toBe("| Item | Code |\n| --- | ---: |\n| A \\| B | x\\|y |")
  })
})
