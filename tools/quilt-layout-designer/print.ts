import { gridPath } from "@workspace/grid-drawing"
import {
  decodeBlock,
  fabricCode,
  fabricCounts,
  finishedSize,
  type Pattern,
} from "./pattern"
import { ink, patches } from "./patches"
import type { Messages } from "./messages"

const SVG = "http://www.w3.org/2000/svg"

function svg<K extends keyof SVGElementTagNameMap>(
  doc: Document,
  tag: K,
  attributes: Record<string, number | string>
) {
  const element = doc.createElementNS(SVG, tag)
  for (const [key, value] of Object.entries(attributes))
    element.setAttribute(key, String(value))
  return element
}

function layout(doc: Document, pattern: Pattern) {
  const { width, height, palette } = pattern
  const chart = svg(doc, "svg", {
    width: `${Math.min(170, width * 15)}mm`,
    viewBox: `0 0 ${width} ${height}`,
    direction: "ltr",
  })
  pattern.cells.forEach((value, index) => {
    const block = decodeBlock(value)
    if (!block) return
    const group = svg(doc, "g", {
      transform: `translate(${index % width} ${Math.floor(index / width)})`,
    })
    for (const { fabric, points, x, y } of patches(block)) {
      const hex = palette[fabric]!
      const label = svg(doc, "text", {
        x,
        y,
        fill: ink(hex),
        "font-size": ".30",
        "font-weight": 700,
        "text-anchor": "middle",
        "dominant-baseline": "central",
      })
      label.textContent = fabricCode(fabric)
      group.append(
        svg(doc, "polygon", {
          points,
          fill: hex,
          stroke: "#493b2f",
          "stroke-width": ".035",
        }),
        label
      )
    }
    chart.append(group)
  })
  chart.append(
    svg(doc, "path", {
      d: gridPath(width, height),
      fill: "none",
      stroke: "#493b2f",
      "stroke-width": ".035",
    }),
    svg(doc, "rect", {
      width,
      height,
      fill: "none",
      stroke: "#493b2f",
      "stroke-width": ".07",
    })
  )
  return chart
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
    body { font: 14px system-ui, sans-serif; color: #151515; max-width: 182mm; margin: auto; }
    h1 { font-size: 20px; margin: 0 0 3mm; }
    h2 { font-size: 16px; break-after: avoid; }
    p { margin: 0 0 4mm; }
    section { break-inside: avoid; }
    svg { display: block; height: auto; max-width: 100%; max-height: 150mm; }
    table { border-collapse: collapse; }
    th, td { border: 1px solid #aaa; padding: 1.3mm 3mm; text-align: start; }
    @media print { svg { max-height: min(150mm, calc(100vh - 48mm)); } }
    @media screen { body { padding: 12mm; } }
  `
  doc.head.append(style)
  const chart = doc.createElement("section")
  const heading = doc.createElement("h1")
  heading.textContent = title
  const dimensions = doc.createElement("p")
  dimensions.textContent = finishedSize(pattern, lang)
  chart.append(heading, dimensions, layout(doc, pattern))
  doc.body.append(chart)
  const legend = doc.createElement("div")
  const key = doc.createElement("h2")
  key.textContent = messages.legend
  legend.append(key)
  const counts = fabricCounts(pattern)
  if (!counts.length) {
    const empty = doc.createElement("p")
    empty.textContent = messages.empty
    legend.append(empty)
  } else {
    const table = doc.createElement("table")
    const numbers = new Intl.NumberFormat(lang)
    const header = table.createTHead().insertRow()
    for (const name of [
      messages.fabrics,
      messages.squares,
      messages.triangles,
    ]) {
      const th = doc.createElement("th")
      th.textContent = name
      header.append(th)
    }
    for (const { index, hex, squares, triangles } of counts) {
      const row = table.insertRow()
      const chip = doc.createElement("span")
      chip.style.cssText = `display:inline-block;width:10px;height:10px;border:1px solid #777;vertical-align:middle;margin-inline-end:6px;background:${hex};print-color-adjust:exact`
      row
        .insertCell()
        .append(chip, messages.fabric.replace("{id}", fabricCode(index)))
      row.insertCell().textContent = numbers.format(squares)
      row.insertCell().textContent = numbers.format(triangles)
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
  const popup = window.open("", "_blank")
  if (!popup) return false
  popup.opener = null
  buildPrintDocument(popup.document, pattern, messages, title, lang)
  popup.focus()
  popup.print()
  return true
}
