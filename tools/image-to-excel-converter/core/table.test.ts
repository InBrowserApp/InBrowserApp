import { describe, expect, it } from "vitest"
import { buildTable, type Word } from "./table"

function word(text: string, left: number, top: number, width = 20): Word {
  return { text, left, top, right: left + width, bottom: top + 10 }
}

const noGrid = { rows: [], columns: [] }

describe("table reconstruction", () => {
  it("preserves ruled rows, empty cells, and multiline text inside the table", () => {
    expect(
      buildTable(
        [
          word("A quote", 5, 0),
          word("Item", 10, 25),
          word("Cost", 120, 25),
          word("Desk", 10, 55),
          word("lamp", 10, 70),
          word("45.00", 120, 55),
          word("Total", 10, 125),
        ],
        { columns: [0, 100, 200], rows: [20, 40, 95, 115, 145] }
      )
    ).toEqual([
      ["Item", "Cost"],
      ["Desk\nlamp", "45.00"],
      ["", ""],
      ["Total", ""],
    ])
  })

  it("uses recurring gutters and keeps multiword cells and a missing middle value", () => {
    const text = [
      word("Item", 5, 10),
      word("Qty", 123, 10),
      word("Price", 175, 10),
      word("Desk", 5, 35),
      word("lamp", 29, 35),
      word("2", 135, 34, 6),
      word("45.00", 180, 35),
      word("Stand", 5, 60, 25),
      word("32.50", 180, 60),
      word("Cable", 5, 85),
      word("5", 135, 85, 6),
      word("8.40", 185, 85),
    ]
    expect(buildTable(text, noGrid)).toEqual([
      ["Item", "Qty", "Price"],
      ["Desk lamp", "2", "45.00"],
      ["Stand", "", "32.50"],
      ["Cable", "5", "8.40"],
    ])
  })

  it("supports a single line, mixed languages and a grid outside the OCR text", () => {
    expect(buildTable([], noGrid)).toEqual([])
    expect(
      buildTable(
        [
          word("明", 1, 20, 5),
          word("细", 6, 20, 5),
          word("שלום", 120, 20),
          word("עולם", 98, 20),
        ],
        { rows: [200, 300], columns: [200, 300] }
      )
    ).toEqual([["明细", "שלום עולם"]])
  })

  it("keeps a single column when details are divided only by word spaces", () => {
    expect(
      buildTable(
        [word("First", 5, 10), word("item", 29, 10), word("Next", 5, 40)],
        noGrid
      )
    ).toEqual([["First item"], ["Next"]])
  })
})

it("infers missing gutters inside an outer frame or a partially ruled table", () => {
  const words = [
    word("Item", 10, 20),
    word("Price", 85, 20),
    word("Lamp", 10, 50),
    word("45.00", 85, 50),
  ]
  const cells = [
    ["Item", "Price"],
    ["Lamp", "45.00"],
  ]
  expect(buildTable(words, { rows: [10, 70], columns: [0, 115] })).toEqual(
    cells
  )
  expect(buildTable(words, { rows: [10, 40, 70], columns: [0, 115] })).toEqual(
    cells
  )
  expect(buildTable(words, { rows: [10, 70], columns: [0, 55, 115] })).toEqual(
    cells
  )
})

it("uses the strongest part of a gutter when row boundaries vary", () => {
  const words = [
    word("Item", 5, 10),
    word("Cost", 120, 10),
    word("Lamp", 5, 30, 30),
    word("45.00", 110, 30),
    word("Desk", 5, 50, 40),
    word("80.00", 100, 50),
    word("Screws", 5, 70, 50),
    word("4.00", 90, 70),
  ]
  expect(buildTable(words, noGrid)).toEqual([
    ["Item", "Cost"],
    ["Lamp", "45.00"],
    ["Desk", "80.00"],
    ["Screws", "4.00"],
  ])
})

it("keeps distant words in the same row when a table photo is tilted", () => {
  const words = [
    word("Item", 10, 30),
    word("Price", 760, 17),
    word("Lamp", 10, 75),
    word("45.00", 760, 62),
  ]
  expect(buildTable(words, noGrid, -13 / 750)).toEqual([
    ["Item", "Price"],
    ["Lamp", "45.00"],
  ])
})
