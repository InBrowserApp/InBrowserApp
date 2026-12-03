import { writeCsv } from "@workspace/record-csv"
import { format } from "./model"
import type { Chart, Messages, TableWithGuests } from "./model"

function checkInHeaders(messages: Messages) {
  return [messages.guestName, messages.table, messages.checkedIn]
}

function guestRows(
  chart: Chart,
  tableNames: Map<string, string>,
  messages: Messages,
  language: string
): [string, string][] {
  const collator = new Intl.Collator(language, {
    sensitivity: "base",
    numeric: true,
  })
  return [...chart.guests]
    .sort((a, b) => collator.compare(a.name, b.name))
    .map((guest) => [
      guest.name,
      tableNames.get(guest.tableId ?? "") ?? messages.unassigned,
    ])
}

export function checkInCsv(
  chart: Chart,
  tableNames: Map<string, string>,
  messages: Messages,
  language: string
) {
  return (
    "\uFEFF" +
    writeCsv(
      checkInHeaders(messages),
      guestRows(chart, tableNames, messages, language).map((row) => [
        ...row,
        "",
      ])
    )
  )
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

type Report = {
  chart: Chart
  tables: TableWithGuests[]
  tableNames: Map<string, string>
  messages: Messages
  language: string
}

function layoutReport({ tables, tableNames, messages, language }: Report) {
  const number = new Intl.NumberFormat(language)
  const sections = tables.map((table) => {
    const name = escapeHtml(tableNames.get(table.id) ?? "")
    const occupancy = escapeHtml(
      format(messages.tableOccupancy, {
        seated: number.format(table.guests.length),
        capacity: number.format(table.capacity),
      })
    )
    const shape = table.shape === "round" ? "round" : "rectangle"
    const guests = table.guests
      .map((guest) => `<li><bdi>${escapeHtml(guest.name)}</bdi></li>`)
      .join("")
    return `<section class="seat-table"><div class="table-shape ${shape}"></div><h2><bdi>${name}</bdi></h2><p>${occupancy}</p><ul>${guests}</ul></section>`
  })
  return `<div class="layout">${sections.join("")}</div>`
}

function listReport({ chart, tableNames, messages, language }: Report) {
  const headers = checkInHeaders(messages)
    .map((label) => `<th>${escapeHtml(label)}</th>`)
    .join("")
  const rows = guestRows(chart, tableNames, messages, language)
    .map(
      ([name, table]) =>
        `<tr><td><bdi>${escapeHtml(name)}</bdi></td><td><bdi>${escapeHtml(table)}</bdi></td><td><span class="check-box"></span></td></tr>`
    )
    .join("")
  return `<table><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`
}

export function printDocument(kind: "layout" | "list", report: Report) {
  const { chart, messages, language } = report
  const label = escapeHtml(
    kind === "layout" ? messages.roomLayout : messages.checkInList
  )
  const title = escapeHtml(chart.title.trim())
  const heading = title
    ? `<h1><bdi>${title}</bdi></h1><p class="subtitle">${label}</p>`
    : `<h1>${label}</h1>`
  const direction = language === "ar" || language === "he" ? "rtl" : "ltr"
  return `<!doctype html>
<html lang="${escapeHtml(language)}" dir="${direction}">
<head>
<meta charset="utf-8">
<title>${title ? `${title} · ` : ""}${label}</title>
<style>
  @page { margin: 14mm; }
  * { box-sizing: border-box; }
  body { color: #201c20; font-family: system-ui, sans-serif; font-size: 10pt; margin: 0 auto; max-width: 54rem; padding: 1.5rem; overflow-wrap: anywhere; }
  h1 { font-size: 23pt; margin: 0 0 0.2em; }
  .subtitle { color: #4d454d; font-size: 13pt; margin: 0; }
  header { border-bottom: 2px solid #201c20; padding-bottom: 0.8rem; margin-bottom: 1rem; }
  table { border-collapse: collapse; width: 100%; }
  th, td { border-bottom: 1px solid #bcb5bb; padding: 0.5rem; text-align: start; }
  tr { break-inside: avoid; }
  .check-box { display: inline-block; width: 1rem; height: 1rem; border: 1px solid #4d454d; }
  .layout { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.65rem; }
  .seat-table { border: 1px solid #bcb5bb; border-radius: 0.5rem; padding: 0.65rem; break-inside: avoid; }
  .seat-table h2, .seat-table p { margin: 0.2rem 0; text-align: center; }
  .seat-table h2 { font-size: 12pt; }
  .seat-table p { color: #4d454d; font-size: 9pt; }
  .seat-table ul { padding-inline-start: 1.3em; margin-block: 0.5em 0; }
  .table-shape { margin: 0 auto 0.45rem; width: 3.25rem; height: 2rem; border: 2px solid #644a58; border-radius: 0.3rem; }
  .table-shape.round { width: 2rem; border-radius: 50%; }
  @media print { body { padding: 0; } }
</style>
</head>
<body><header>${heading}</header>${kind === "layout" ? layoutReport(report) : listReport(report)}</body>
</html>`
}

export function openPrintDocument(html: string) {
  const popup = window.open("", "_blank")
  if (!popup) return
  popup.opener = null
  popup.document.open()
  popup.document.write(html)
  popup.addEventListener(
    "load",
    () => {
      popup.focus()
      popup.print()
    },
    { once: true }
  )
  popup.document.close()
}
