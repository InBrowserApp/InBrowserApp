import { SYMBOLS, countThreads, gridPath, type Pattern } from "./pattern"
import type { Messages } from "./messages"

type PrintOptions = { messages: Messages; title: string; lang: string }

// These page dimensions accommodate 5 mm cells on A4 and US Letter.
const PAGE_COLUMNS = 34
const PAGE_ROWS = 40

function printChart(
  pattern: Pattern,
  startX: number,
  startY: number,
  width: number,
  height: number
) {
  let labels = ""
  let marks = ""
  for (let y = 0; y < height; y++) {
    if (y === 0 || (y + startY + 1) % 5 === 0) {
      labels += `<text x="-.55" y="${y + 0.5}">${y + startY + 1}</text>`
    }
    for (let x = 0; x < width; x++) {
      const thread = pattern.cells[(y + startY) * pattern.width + x + startX]!
      if (thread) {
        marks += `<text x="${x + 0.5}" y="${y + 0.5}">${SYMBOLS[thread - 1]}</text>`
      }
    }
  }
  for (let x = 0; x < width; x++) {
    if (x === 0 || (x + startX + 1) % 5 === 0) {
      labels += `<text x="${x + 0.5}" y="-.48">${x + startX + 1}</text>`
    }
  }
  return `<svg viewBox="-1.1 -1 ${width + 1.2} ${height + 1.1}" width="${(width + 1.2) * 5}mm"
    xmlns="http://www.w3.org/2000/svg" direction="ltr" style="display:block;max-width:100%">
    <path d="${gridPath(width, height)}" stroke="#555" stroke-width=".045"/>
    <path d="${gridPath(width, height, 10, { x: startX, y: startY })}" stroke="#222" stroke-width=".09"/>
    <rect width="${width}" height="${height}" fill="none" stroke="#000" stroke-width=".075"/>
    <g text-anchor="middle" dominant-baseline="central" font-family="sans-serif">
      <g font-size=".4">${labels}</g><g font-size=".68" font-weight="bold">${marks}</g>
    </g>
  </svg>`
}

export function buildPrintDocument(
  doc: Document,
  pattern: Pattern,
  { messages, title, lang }: PrintOptions
) {
  doc.title = title
  doc.documentElement.lang = lang
  doc.documentElement.dir = /^(ar|he)$/.test(lang) ? "rtl" : "ltr"
  const style = doc.createElement("style")
  style.textContent = `
    @page { margin: 12mm; }
    body { font: 14px system-ui, sans-serif; color: #111; background: #fff; max-width: 184mm; margin: auto; }
    h1 { font-size: 20px; margin: 0 0 4mm; }
    h2 { font-size: 16px; }
    p { margin: 0 0 3mm; }
    section { break-inside: avoid; }
    section + section { break-before: page; margin-block-start: 6mm; }
    table { border-collapse: collapse; }
    th, td { padding: 1.5mm 3mm; text-align: start; border: 1px solid #aaa; }
    @media screen { body { padding: 12mm; } section + section { border-top: 1px solid #ddd; padding-top: 6mm; } }
  `
  doc.head.append(style)
  const numbers = new Intl.NumberFormat(lang)
  for (let y = 0; y < pattern.height; y += PAGE_ROWS) {
    const endY = Math.min(y + PAGE_ROWS, pattern.height)
    for (let x = 0; x < pattern.width; x += PAGE_COLUMNS) {
      const endX = Math.min(x + PAGE_COLUMNS, pattern.width)
      const section = doc.createElement("section")
      const heading = doc.createElement("h1")
      heading.textContent = title
      const range = doc.createElement("p")
      range.textContent = messages.position
        .replace("{column}", `${numbers.format(x + 1)}–${numbers.format(endX)}`)
        .replace("{row}", `${numbers.format(y + 1)}–${numbers.format(endY)}`)
      section.append(heading, range)
      section.insertAdjacentHTML(
        "beforeend",
        printChart(pattern, x, y, endX - x, endY - y)
      )
      doc.body.append(section)
    }
  }
  const counts = countThreads(pattern)
  const legend = doc.createElement(
    pattern.width <= PAGE_COLUMNS && pattern.height <= 30 ? "div" : "section"
  )
  const label = doc.createElement("h2")
  label.textContent = messages.legend
  legend.append(label)
  const table = doc.createElement("table")
  const header = table.createTHead().insertRow()
  for (const text of [messages.symbols, messages.thread, messages.count]) {
    const th = doc.createElement("th")
    th.textContent = text
    header.append(th)
  }
  pattern.palette.forEach((thread, index) => {
    const count = counts[index + 1]!
    if (count === 0) return
    const row = table.insertRow()
    row.insertCell().textContent = SYMBOLS[index]!
    const name = row.insertCell()
    name.dir = "ltr"
    name.textContent = thread.code ? `DMC ${thread.code}` : thread.hex
    row.insertCell().textContent = numbers.format(count)
  })
  legend.append(table)
  doc.body.append(legend)
}

export function printPattern(pattern: Pattern, options: PrintOptions) {
  const popup = window.open("", "_blank")
  if (!popup) return false
  popup.opener = null
  buildPrintDocument(popup.document, pattern, options)
  popup.focus()
  popup.print()
  return true
}
