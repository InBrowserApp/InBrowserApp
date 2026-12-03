import { expect, test } from "vitest"
import { encodeDxf } from "./dxf"
import { readDrawing } from "@workspace/svg-drawing/outlines"

function svg(content: string, attributes = 'width="96" height="96"') {
  return `<svg xmlns="http://www.w3.org/2000/svg" ${attributes}>${content}</svg>`
}

test("writes a physically equivalent DXF in millimeters and inches", () => {
  const value = readDrawing(svg('<path d="M0 0 H96 V96 Z M10 80 L40 60" />'))!
  const mm = encodeDxf(value, "mm")
  const inches = encodeDxf(value, "in")

  expect(value.outlines.map((outline) => outline.closed)).toEqual([true, false])
  expect(value.bounds).toEqual({ minX: 0, maxX: 25.4, minY: 0, maxY: 25.4 })
  expect(mm).toMatch(/\$INSUNITS\n70\n4\n/)
  expect(inches).toMatch(/\$INSUNITS\n70\n1\n/)
  const startY = /\n70\n1\n43\n0\n38\n0\n39\n0\n10\n0\n20\n([^\n]+)/
  expect(Number(startY.exec(mm)?.[1])).toBeCloseTo(25.4)
  expect(Number(startY.exec(inches)?.[1])).toBeCloseTo(1)
  expect(inches.match(/\n0\nLWPOLYLINE\n/g)).toHaveLength(2)
  expect(inches).toMatch(/\n90\n2\n70\n0\n/)
})

test("applies viewport alignment, origin, and group transforms", () => {
  const content = '<g transform="translate(10 5)"><path d="M20 30L40 50"/></g>'
  expect(
    readDrawing(
      svg(content, 'width="80mm" height="40mm" viewBox="20 30 40 40"')
    )!.outlines[0]!.vertices.map((point) => point.map(Math.round))
  ).toEqual([
    [30, 35],
    [50, 15],
  ])
  expect(
    readDrawing(
      svg(
        content,
        'width="80mm" height="40mm" viewBox="20 30 40 40" preserveAspectRatio="none"'
      )
    )!.outlines[0]!.vertices.map((point) => point.map(Math.round))
  ).toEqual([
    [20, 35],
    [60, 15],
  ])

  const align = 'width="80mm" height="40mm" viewBox="0 0 40 40"'
  const line = '<line x1="10" y1="15" x2="20" y2="20"/>'
  expect(
    readDrawing(
      svg(line, `${align} preserveAspectRatio="defer xMaxYMin meet"`)
    )!.bounds.minX
  ).toBeCloseTo(50)
  expect(
    readDrawing(svg(line, `${align} preserveAspectRatio="xMinYMax slice"`))!
      .bounds.maxY
  ).toBeCloseTo(50)
})

test("interprets the SVG quarter-millimeter unit in shape dimensions", () => {
  const { bounds } = readDrawing(svg('<rect width="80q" height="40q"/>'))!
  expect(bounds.maxX - bounds.minX).toBeCloseTo(20)
  expect(bounds.maxY - bounds.minY).toBeCloseTo(10)
})

test("keeps basic shape and contour semantics while approximating curves", () => {
  const drawing = readDrawing(
    svg(`
      <circle cx="50%" cy="50%" r="10%" />
      <ellipse cx="50" cy="50" rx="30" ry="20" />
      <rect x="10" y="10" width="30%" height="20%" rx="2"/>
      <polygon points="12,2    55,11, 21,16"/>
      <polyline points="15-3 10,12 4,30"/>
      <path d="M10 20 C 21 2 45 60 70 25 A 5 5 0 0 0 80 25" />
    `)
  )!
  expect(drawing.outlines.map(({ closed }) => closed)).toEqual([
    true,
    true,
    true,
    true,
    false,
    false,
  ])
  const circle = drawing.outlines[0]!.vertices
  expect(circle.length).toBeGreaterThan(8)
  for (const [x, y] of circle) {
    expect(Math.hypot(x - 12.7, y - 12.7)).toBeCloseTo(2.54)
  }
  expect(drawing.outlines.at(-1)!.vertices.length).toBeGreaterThan(5)
})

test("omits non-outlines, hidden content, masks and metadata", () => {
  const drawing = readDrawing(
    svg(`
      <defs><path id="symbol" d="M1 1H90" /></defs>
      <style>.p { fill: red; }</style>
      <text x="9" y="9">Text</text>
      <image href="remote.png" />
      <use href="#symbol" />
      <svg><line x2="96" /></svg>
      <g clip-path="url(#not-exported)"><line x2="96" /></g>
      <rect width="80" height="70" style="mask: url(#not-exported)" />
      <g display="none"><line x2="96" /></g>
      <line x2="96" style="opacity: 0" />
      <line x2="96" xmlns="urn:unknown" />
      <g visibility="hidden"><line x2="96" /><line visibility="visible" x2="24" /></g>
      <circle r="0" />
      <rect width="50" />
      <polyline points="2 3 4" />
      <polygon />
    `)
  )!
  expect(drawing.skipped).toBe(true)
  expect(drawing.outlines).toHaveLength(1)
  expect(drawing.bounds.maxX).toBeCloseTo(6.35)
})

test("handles empty artwork and malformed input", () => {
  expect(readDrawing(svg("<text>Not outlines</text>"))).toBeUndefined()
  expect(readDrawing(svg('<line x2="96"/>', 'display="none"'))).toBeUndefined()
  expect(
    readDrawing(svg('<line x2="96"/>', 'clip-path="url(#page)"'))
  ).toBeUndefined()
  expect(readDrawing(svg('<path d="M10 10 L10 10 Z"/>'))).toBeUndefined()
  expect(() => readDrawing("this is not SVG")).toThrow("Invalid SVG")
  expect(() => readDrawing(svg('<line x2="invalid"/>'))).toThrow(
    "Invalid SVG coordinates"
  )
})

test("bounds subdivision work for an unusually large arc", () => {
  expect(
    readDrawing(svg('<circle r="1000000000"/>', 'width="1" height="1"'))!
      .outlines[0]!.vertices.length
  ).toBe(16384)
})

test("omits shapes controlled by unsupported stylesheet geometry instead of emitting incorrect outlines", () => {
  const drawing = readDrawing(
    svg(`
      <style>
        @font-face { font-family: unused; }
        .paint { fill: red; transform: none; }
        .absent { d: none; }
        .hidden { display: none; }
        @media screen { .moved { transform: translateX(20px); } }
      </style>
      <g style="transform: translateX(25px)"><rect x="40" width="10" height="10" /></g>
      <rect class="hidden" x="70" width="10" height="10" />
      <rect class="moved" x="50" width="10" height="10" />
      <path class="absent" d="M25 25H90" />
      <rect style="translate: 30px 0" x="45" width="10" height="10" />
      <rect class="paint" width="10" height="10" />
    `)
  )!
  expect(drawing.skipped).toBe(true)
  expect(drawing.outlines).toHaveLength(1)
  expect(drawing.bounds.maxX).toBeCloseTo((25.4 * 10) / 96)

  expect(
    readDrawing(svg('<style>svg { display: none; }</style><line x2="96" />'))
  ).toBeUndefined()
})

test("caps rounded corners at the rectangle edges", () => {
  const drawing = readDrawing(
    svg(
      `
        <rect width="20" height="10" rx="30" ry="30" />
        <rect y="20" width="20" height="10" ry="10%" />
        <rect y="40" width="20" height="10" rx="2mm" ry="0" />
        <rect y="60" width="20" height="10" rx="-1" />
      `,
      'width="100mm" height="100mm" viewBox="0 0 100 100"'
    )
  )!
  expect(drawing.bounds.maxX).toBeCloseTo(20)
  expect(drawing.outlines[0]!.vertices[0]![0]).toBeCloseTo(10)
  expect(drawing.outlines[1]!.vertices[0]![0]).toBeCloseTo(10)
  expect(drawing.outlines[2]!.vertices).toHaveLength(4)
  expect(drawing.outlines[3]!.vertices).toHaveLength(4)
})

test("normalizes the SVG transform-list separators and function whitespace", () => {
  const drawing = readDrawing(
    svg(
      '<g transform="translate (30 0), scale (2)"><rect width="20" height="20"/></g>',
      'width="100mm" height="100mm" viewBox="0 0 100 100"'
    )
  )!
  expect(drawing.bounds.minX).toBeCloseTo(30)
  expect(drawing.bounds.maxX).toBeCloseTo(70)
})
