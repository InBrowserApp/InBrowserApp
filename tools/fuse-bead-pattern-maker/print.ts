import { gridPath } from "@workspace/grid-drawing"
import { PEGS, colorName, usedColors, type Pattern } from "./pattern"
import type { Messages } from "./messages"

const SVG = "http://www.w3.org/2000/svg"

function buildBoard(
  doc: Document,
  pattern: Pattern,
  column: number,
  row: number
) {
  const svg = doc.createElementNS(SVG, "svg")
  svg.setAttribute("width", "145mm")
  svg.setAttribute("height", "145mm")
  svg.setAttribute("viewBox", `0 0 ${PEGS} ${PEGS}`)
  svg.setAttribute("direction", "ltr")
  const grid = doc.createElementNS(SVG, "path")
  grid.setAttribute("d", `M0 0H${PEGS}V${PEGS}H0Z${gridPath(PEGS, PEGS)}`)
  grid.setAttribute("fill", "none")
  grid.setAttribute("stroke", "#999")
  grid.setAttribute("stroke-width", ".04")
  svg.append(grid)
  const width = pattern.columns * PEGS
  for (let y = 0; y < PEGS; y++) {
    for (let x = 0; x < PEGS; x++) {
      const bead = pattern.cells[(row * PEGS + y) * width + column * PEGS + x]!
      if (bead === 0) continue
      const circle = doc.createElementNS(SVG, "circle")
      circle.setAttribute("cx", String(x + 0.5))
      circle.setAttribute("cy", String(y + 0.5))
      circle.setAttribute("r", ".30")
      circle.setAttribute("fill", "none")
      circle.setAttribute("stroke", pattern.palette[bead - 1]!.hex)
      circle.setAttribute("stroke-width", ".25")
      const border = doc.createElementNS(SVG, "circle")
      border.setAttribute("cx", String(x + 0.5))
      border.setAttribute("cy", String(y + 0.5))
      border.setAttribute("r", ".43")
      border.setAttribute("fill", "none")
      border.setAttribute("stroke", "#333")
      border.setAttribute("stroke-width", ".035")
      svg.append(circle, border)
    }
  }
  return svg
}

export function buildPrintDocument(
  doc: Document,
  pattern: Pattern,
  messages: Messages,
  title: string,
  lang: string
) {
  doc.title = title
  doc.documentElement.lang = lang
  doc.documentElement.dir = /^(ar|he)$/.test(lang) ? "rtl" : "ltr"
  const style = doc.createElement("style")
  style.textContent = `
    @page { margin: 12mm; }
    body { font: 14px system-ui,sans-serif; color: #111; max-width: 178mm; margin: auto; }
    section + section { break-before: page; }
    section { break-inside: avoid; }
    h1 { font-size: 20px; margin: 0 0 3mm; }
    p { margin: 0 0 4mm; }
    svg { display: block; max-width: 100%; }
    .guide { width: 50mm; border-block-start: 1px solid black; text-align: center; margin-block: 5mm; }
    th,td { text-align: start; border-bottom: 1px solid #bbb; padding: 1.5mm 5mm 1.5mm 0; }
    @media screen { body { padding: 12mm; } section + section { padding-block-start: 8mm; } }
  `
  doc.head.append(style)
  const numbers = new Intl.NumberFormat(lang)
  for (let row = 0; row < pattern.rows; row++) {
    for (let column = 0; column < pattern.columns; column++) {
      const section = doc.createElement("section")
      const heading = doc.createElement("h1")
      heading.textContent = title
      const label = doc.createElement("p")
      label.textContent = messages.boardPosition
        .replace("{column}", numbers.format(column + 1))
        .replace("{row}", numbers.format(row + 1))
      const guide = doc.createElement("p")
      guide.className = "guide"
      guide.dir = "ltr"
      guide.textContent = "50 mm"
      const note = doc.createElement("p")
      note.textContent = messages.printScale
      section.append(
        heading,
        label,
        buildBoard(doc, pattern, column, row),
        guide,
        note
      )
      doc.body.append(section)
    }
  }
  const legend = doc.createElement("section")
  const heading = doc.createElement("h1")
  heading.textContent = messages.legend
  legend.append(heading)
  const colors = usedColors(pattern)
  if (colors.length === 0) {
    const empty = doc.createElement("p")
    empty.textContent = messages.empty
    legend.append(empty)
  } else {
    const table = doc.createElement("table")
    const header = table.createTHead().insertRow()
    for (const label of [messages.color, messages.beads]) {
      const th = doc.createElement("th")
      th.textContent = label
      header.append(th)
    }
    for (const { color, count } of colors) {
      const row = table.insertRow()
      const swatch = doc.createElement("span")
      swatch.style.cssText = `display:inline-block;width:9px;height:9px;margin-inline-end:6px;border:1px solid #666;background:${color.hex};print-color-adjust:exact`
      const code = doc.createElement("bdi")
      code.textContent = colorName(color)
      row.insertCell().append(swatch, code)
      row.insertCell().textContent = numbers.format(count)
    }
    legend.append(table)
  }
  doc.body.append(legend)
}

export function printPattern(
  pattern: Pattern,
  messages: Messages,
  title: string,
  lang: string
) {
  const tab = window.open("", "_blank")
  if (!tab) return false
  tab.opener = null
  buildPrintDocument(tab.document, pattern, messages, title, lang)
  tab.focus()
  tab.print()
  return true
}
