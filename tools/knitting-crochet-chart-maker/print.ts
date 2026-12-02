import { gridPath } from "@workspace/grid-drawing"
import {
  chartPanels,
  glyphAttributes,
  rowLabels,
  SIDE_GUTTER,
} from "./chart-geometry"
import { symbols, type Mode, type Pattern } from "./pattern"
import type { Messages } from "./messages"

const SVG = "http://www.w3.org/2000/svg"

function svg<K extends keyof SVGElementTagNameMap>(
  doc: Document,
  tag: K,
  attributes: Record<string, string | number>
) {
  const node = doc.createElementNS(SVG, tag)
  for (const [name, value] of Object.entries(attributes))
    node.setAttribute(name, String(value))
  return node
}

function glyph(doc: Document, mode: Mode, value: number, x = 0, y = 0) {
  const { fill, d, stroke, strokeLinecap, strokeWidth } = glyphAttributes(
    mode,
    value
  )
  return svg(doc, "path", {
    d,
    fill,
    stroke,
    "stroke-width": strokeWidth,
    "stroke-linecap": strokeLinecap,
    transform: `translate(${x} ${y})`,
  })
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
    body { font: 14px system-ui,sans-serif; color: #111; margin: auto; max-width: 183mm; }
    h1 { font-size: 20px; margin: 0 0 3mm; }
    p { margin: 0 0 4mm; }
    section + section { break-before: page; }
    svg { display: block; max-width: 100%; height: auto; }
    table { border-collapse: collapse; }
    th, td { border: 1px solid #888; padding: 1.2mm 3mm; text-align: start; }
    @media print { section { break-inside: avoid; } section > svg { max-height: calc(100vh - 48mm); } }
    @media screen { body { padding: 12mm; } section + section { padding-block-start: 8mm; } }
  `
  doc.head.append(style)

  const formatter = new Intl.NumberFormat(lang)
  function range(start: number, count: number) {
    return count === 1
      ? formatter.format(start)
      : `${formatter.format(start)}–${formatter.format(start + count - 1)}`
  }

  const panels = chartPanels(pattern)
  for (const panel of panels) {
    const { width, height, x, y } = panel
    const pad = 2 * SIDE_GUTTER
    const section = doc.createElement("section")
    const heading = doc.createElement("h1")
    heading.textContent = `${title} · ${messages[pattern.mode]}`
    const label = doc.createElement("p")
    label.textContent = messages.printRange
      .replace("{column}", range(pattern.width - x - width + 1, width))
      .replace("{row}", range(pattern.height - y - height + 1, height))
    const chart = svg(doc, "svg", {
      width: `${(width + pad) * 5}mm`,
      viewBox: `${-SIDE_GUTTER} 0 ${width + pad} ${height + 0.1}`,
      direction: "ltr",
    })
    chart.append(
      svg(doc, "path", {
        d: gridPath(width, height),
        stroke: "#555",
        "stroke-width": ".045",
      }),
      svg(doc, "rect", {
        width,
        height,
        fill: "none",
        stroke: "#111",
        "stroke-width": ".07",
      })
    )
    for (const label of rowLabels(pattern, panel)) {
      const text = svg(doc, "text", {
        x: label.x,
        y: label.y,
        "font-size": ".47",
        "text-anchor": "middle",
        "dominant-baseline": "central",
      })
      text.textContent = formatter.format(label.row)
      chart.append(text)
    }
    for (let row = 0; row < height; row++) {
      for (let column = 0; column < width; column++) {
        const value = pattern.cells[(row + y) * pattern.width + x + column]!
        if (value > 0)
          chart.append(glyph(doc, pattern.mode, value, column, row))
      }
    }
    section.append(heading, label, chart)
    doc.body.append(section)
  }

  const legend = doc.createElement(
    panels.length === 1 && pattern.height <= 28 ? "div" : "section"
  )
  const heading = doc.createElement("h1")
  heading.textContent = messages.legend
  const table = doc.createElement("table")
  const wrongSide = pattern.mode === "knitting" && !pattern.inRound
  const headers = table.createTHead().insertRow()
  const labels = [
    messages.symbol,
    pattern.mode === "knitting" ? messages.rightSide : messages.meshPalette,
  ]
  if (wrongSide) labels.push(messages.wrongSide)
  for (const label of labels) {
    const th = doc.createElement("th")
    th.textContent = label
    headers.append(th)
  }
  for (const [index, mark] of symbols(pattern.mode).entries()) {
    if (!pattern.cells.includes(index)) continue
    const row = table.insertRow()
    const icon = svg(doc, "svg", {
      width: "6mm",
      viewBox: "0 0 1 1",
      direction: "ltr",
    })
    icon.append(
      svg(doc, "rect", {
        x: 0.03,
        y: 0.03,
        width: 0.94,
        height: 0.94,
        fill: "none",
        stroke: "#999",
        "stroke-width": ".06",
      }),
      glyph(doc, pattern.mode, index)
    )
    row.insertCell().append(icon)
    row.insertCell().textContent = messages[mark.right]
    if (wrongSide) row.insertCell().textContent = messages[mark.wrong]
  }
  legend.append(heading, table)
  doc.body.append(legend)
}

export function printPattern(
  pattern: Pattern,
  messages: Messages,
  title: string,
  lang: string
) {
  const popup = window.open("", "_blank")
  if (!popup) return false
  popup.opener = null
  buildPrintDocument(popup.document, pattern, messages, title, lang)
  popup.focus()
  popup.print()
  return true
}
