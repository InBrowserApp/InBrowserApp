import { expect, test, vi } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { checkInCsv, openPrintDocument, printDocument } from "./reports"
import {
  exampleChart,
  format,
  initialChart,
  moveTable,
  tableName,
  withGuests,
} from "./model"
import m from "./messages/en.json"

function report() {
  const chart = exampleChart()
  chart.title = "<Winter & Spring>"
  chart.guests.push({ id: "custom", name: "=guest()", tableId: null })
  const tables = withGuests(chart)
  const tableNames = new Map(
    tables.map((table) => [
      table.id,
      tableName(table, m, new Intl.NumberFormat("en")),
    ])
  )
  return { chart, tables, tableNames, messages: m, language: "en" }
}

test("escapes spreadsheet formulas and emits a locale-aware name-sorted check-in list", () => {
  const { chart, tableNames } = report()
  const csv = checkInCsv(chart, tableNames, m, "en")
  expect(csv.startsWith("\uFEFF")).toBe(true)
  const rows = readCsvRows(csv)
  expect(rows[1]).toEqual(["'=guest()", m.unassigned, ""])
  expect(rows[3]).toEqual(["Avery Kim", "Table 1", ""])
})

test("formats room and check-in documents, keeps table order, and escapes event text", () => {
  const input = report()
  const layout = printDocument("layout", { ...input, language: "ar" })
  expect(layout).toContain('lang="ar" dir="rtl"')
  expect(layout).toContain("&lt;Winter &amp; Spring&gt;")
  const map = new DOMParser().parseFromString(layout, "text/html")
  expect(map.querySelectorAll(".seat-table")).toHaveLength(6)
  expect(map.querySelector(".seat-table .rectangle")).toBeTruthy()
  expect(map.querySelector(".seat-table li")?.textContent).toBe("Avery Kim")
  const list = printDocument("list", {
    ...input,
    chart: { ...input.chart, title: "" },
  })
  expect(list).toContain("<h1>Check-in list</h1>")
  expect(list).toContain("<bdi>Unassigned</bdi>")
  expect(list).toContain('class="check-box"')
})

test("prints the report after loading the popup and tolerates a blocked popup", () => {
  const print = vi.fn()
  const focus = vi.fn()
  let onLoad: (() => void) | undefined
  const preview = {
    opener: window,
    document: { open: vi.fn(), write: vi.fn(), close: () => onLoad?.() },
    addEventListener: (_name: string, callback: () => void) => {
      onLoad = callback
    },
    print,
    focus,
  }
  const open = vi
    .spyOn(window, "open")
    .mockReturnValueOnce(preview as unknown as Window)
    .mockReturnValueOnce(null)
  openPrintDocument("<p>Report</p>")
  expect(preview.document.write).toHaveBeenCalledWith("<p>Report</p>")
  expect(preview.opener).toBeNull()
  expect(print).toHaveBeenCalledOnce()
  expect(focus).toHaveBeenCalledOnce()
  openPrintDocument("")
  expect(open).toHaveBeenCalledTimes(2)
  open.mockRestore()
})

test("leaves unknown placeholders and an out-of-bounds table move unchanged", () => {
  expect(format("{known} {unknown}", { known: 3 })).toBe("3 {unknown}")
  expect(moveTable(initialChart.tables, "missing", -1)).toBe(
    initialChart.tables
  )
})
