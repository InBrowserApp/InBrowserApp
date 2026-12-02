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
      {
        str: "ﻋ",
        dir: "rtl",
        width: 5,
        height: 8,
        transform: [10, 0, 0, 10, 60, 70],
      },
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
    { text: "ع", left: 60, right: 65, y: 26, height: 8, rtl: true },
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

test("preserves a sparse middle column instead of merging adjacent gaps", () => {
  const text = [
    box("Item", 10, 25, 16),
    box("Qty", 41, 52, 16),
    box("Total", 72, 86, 16),
    box("Case", 10, 24, 27),
    box("2", 46, 49, 27),
    box("12", 72, 80, 27),
    box("Kit", 10, 22, 39),
    box("8", 72, 77, 39),
    box("Towel", 10, 24, 51),
    box("3", 72, 76, 51),
  ]
  const columns = suggestColumns(text, area, noGrid)
  expect(columns).toHaveLength(2)
  expect(buildTable(text, columns, noGrid)).toEqual([
    ["Item", "Qty", "Total"],
    ["Case", "2", "12"],
    ["Kit", "", "8"],
    ["Towel", "", "3"],
  ])
})

test("separates merged runs across dividers and joins styled decimals and RTL glyphs", () => {
  const text = [
    box("Item Qty", 10, 65, 20),
    box("31", 62, 69, 20),
    box(".", 69.01, 70, 20),
    box("70", 70, 89, 20),
    { ...box("كم ١", 10, 65, 44), rtl: true },
    box("EUR", 66, 71, 44),
    { ...box("ع", 73, 77, 44), rtl: true },
    { ...box("م", 77, 80, 44), rtl: true },
  ]
  expect(buildTable(text, [39, 64], noGrid)).toEqual([
    ["Item", "Qty", "31.70"],
    ["١", "كم", "مع EUR"],
  ])
})

test("preserves empty ruled cells and rows while splitting records inside a ledger band", () => {
  const grid = { columns: [5, 35, 65, 95], rows: [9, 30, 78, 88] }
  const text = [
    box("Item", 42, 56, 18),
    box("Amount", 73, 87, 18),
    box("Cleaning", 42, 60, 38),
    box("4", 73, 80, 38),
    box("Supplies", 42, 62, 51),
    box("11", 73, 82, 51),
    box("Equipment", 42, 62, 65),
    box("23", 73, 80, 65),
    box("Hire", 42, 52, 72),
  ]
  const columns = suggestColumns(text, area, grid)
  expect(columns).toEqual([35, 65])
  expect(buildTable(text, columns, grid)).toEqual([
    ["", "Item", "Amount"],
    ["", "Cleaning", "4"],
    ["", "Supplies", "11"],
    ["", "Equipment\nHire", "23"],
    ["", "", ""],
  ])
})

test("preserves the surrounding LTR order when an inline RTL word has many glyph runs", () => {
  const text = [
    box("INV", 10, 18, 20),
    ...["ة", "ز", "ه", "ج", "أ", "ل", "ا"].map((glyph, index) => ({
      ...box(glyph, 21 + index * 2, 23 + index * 2, 20),
      rtl: true,
    })),
    box("24", 44, 52, 20),
  ]
  expect(buildTable(text, [], noGrid)).toEqual([["INV الأجهزة 24"]])
})

test("keeps two wrapped columns together within a ruled row", () => {
  const grid = { columns: [5, 45, 95], rows: [10, 23, 52, 78] }
  const text = [
    box("Company", 10, 30, 17),
    box("Address", 55, 80, 17),
    { ...box("Rockwood", 10, 32, 31), height: 6 },
    { ...box("210 River Avenue", 55, 87, 31), height: 6 },
    { ...box("Services", 10, 30, 41), height: 6 },
    { ...box("Suite 14", 55, 77, 41), height: 6 },
    box("Hillside", 10, 30, 58),
    box("West Street", 55, 84, 58),
    box("Electric", 10, 29, 64),
    box("Floor 2", 55, 75, 64),
  ]
  expect(buildTable(text, [45], grid)).toEqual([
    ["Company", "Address"],
    ["Rockwood\nServices", "210 River Avenue\nSuite 14"],
    ["Hillside\nElectric", "West Street\nFloor 2"],
  ])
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
