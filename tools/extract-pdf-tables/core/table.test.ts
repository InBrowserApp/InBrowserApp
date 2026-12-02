import { expect, test } from "vitest"
import type { PDFPageProxy } from "pdfjs-dist"
import { readGrid } from "./grid"
import {
  buildTable,
  insertDivider,
  suggestColumns,
  tokensInArea,
} from "./table"
import { readTextBoxes } from "./text-boxes"
import type { Area, PageView, TextBox } from "../types"

const area: Area = { x: 5, y: 10, width: 90, height: 70 }
const noGrid = { columns: [], rows: [] }

function box(text: string, left: number, right: number, y: number): TextBox {
  return { text, left, right, y, height: 4 }
}

test("reads positioned Unicode text in the same coordinates as the PDF preview", () => {
  type Content = Awaited<ReturnType<PDFPageProxy["getTextContent"]>>
  const content = {
    items: [
      { type: "beginMarkedContent" },
      { str: " ", width: 10, height: 10, transform: [1, 0, 0, 1, 0, 0] },
      {
        str: " 支出 ",
        width: 24,
        height: 8,
        transform: [10, 0, 0, 10, 12, 70],
      },
      { str: "–", width: 0, height: 0, transform: [0, 0, 0, 0, 50, 50] },
    ],
  } as unknown as Content
  const viewport = {
    width: 100,
    height: 100,
    convertToViewportPoint: (x: number, y: number) => [x, 100 - y],
  } as PageView
  expect(readTextBoxes(content, viewport)).toEqual([
    { text: "支出", left: 12, right: 36, y: 26, height: 8 },
    { text: "–", left: 50, right: 50, y: 50, height: 0.1 },
  ])
})

test("finds borderless column gaps, preserves blank cells, and excludes page text outside the selection", () => {
  const page = [
    box("Company ABC", 12, 60, 5),
    box("Product", 10, 28, 20),
    box("Qty", 47, 54, 20),
    box("Total", 75, 85, 20),
    box("Kit", 10, 16, 30),
    box("2", 49, 51, 31),
    box("12.50", 75, 86, 30),
    box("Case", 10, 22, 40),
    box("8.25", 75, 83, 40),
    box("outside at right", 97, 100, 40),
    box("outside at left", 0, 2, 40),
    box("Footer", 10, 25, 95),
  ]
  const chosen = tokensInArea(page, area)
  const cuts = suggestColumns(chosen, area, noGrid)
  expect(cuts).toHaveLength(2)
  expect(buildTable(chosen, cuts, noGrid)).toEqual([
    ["Product", "Qty", "Total"],
    ["Kit", "2", "12.50"],
    ["Case", "", "8.25"],
  ])
  expect(suggestColumns([], area, noGrid)).toEqual([])
  expect(buildTable([], [], noGrid)).toEqual([])
})

test("recognizes grid lines and joins wrapped text within the original row", () => {
  const width = 100
  const height = 100
  const data = new Uint8ClampedArray(width * height * 4).fill(255)
  for (let y = 10; y < 80; y++) {
    for (let x = 5; x < 95; x++) {
      if ([5, 45, 95 - 1].includes(x) || [10, 35, 60, 79].includes(y)) {
        data[(y * width + x) * 4] = 20
        data[(y * width + x) * 4 + 1] = 20
        data[(y * width + x) * 4 + 2] = 20
      }
    }
  }
  const grid = readGrid({ data, width, height } as ImageData, area)
  expect(grid).toEqual({ columns: [5, 45, 94], rows: [10, 35, 60, 79] })
  const text = [
    box("Item", 12, 27, 20),
    box("Amount", 60, 82, 20),
    box("Cable model", 12, 42, 45),
    box("number 3", 12, 32, 51),
    box("8", 62, 64, 48),
    box("Case", 12, 24, 66),
    box("12", 62, 68, 66),
  ]
  const columns = suggestColumns(text, area, grid)
  expect(columns).toEqual([45])
  expect(buildTable(text, columns, grid)).toEqual([
    ["Item", "Amount"],
    ["Cable model\nnumber 3", "8"],
    ["Case", "12"],
  ])
})

test("keeps tightly spaced words in the same cell", () => {
  const text = [box("Fiscal", 10, 20, 22), box("year", 20.5, 28, 22)]
  const columns = suggestColumns(text, area, noGrid)
  expect(columns).toEqual([])
  expect(buildTable(text, columns, noGrid)).toEqual([["Fiscal year"]])
})

test("discards thick background bars and detects rules in large selections", () => {
  const width = 240
  const height = 360
  const data = new Uint8ClampedArray(width * height * 4).fill(255)
  data.fill(0, 0, width * height * 4)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      const gray = y >= 25 && x !== 100 ? 255 : 30
      data[i] = data[i + 1] = data[i + 2] = gray
      data[i + 3] = x === 160 ? 0 : 255
    }
  }
  const full = { x: 0, y: 0, width: 100, height: 100 }
  const grid = readGrid({ data, width, height } as ImageData, full)
  expect(grid.rows).toEqual([])
  expect(grid.columns).toEqual([expect.closeTo((100 / 240) * 100)])
  expect(insertDivider([], area)).toEqual([50])
  expect(insertDivider([20, 35], area)).toEqual([20, 35, 65])
})
