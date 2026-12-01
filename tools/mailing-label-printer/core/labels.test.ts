import { describe, expect, it } from "vitest"

import {
  addressesFromCsv,
  capacity,
  labelPosition,
  layouts,
  makeSheets,
  parseAddresses,
} from "./labels"

describe("mailing address data", () => {
  it("reads address blocks in user-entered line order", () => {
    expect(
      parseAddresses(
        "\r\n Ada \r\n 10 Main St \r\n \t\r\n\r\n Sam\n200 Oak Rd\n"
      )
    ).toEqual(["Ada\n10 Main St", "Sam\n200 Oak Rd"])
    expect(parseAddresses(" \n\n ")).toEqual([])
  })

  it("keeps quoted CSV values, cell line breaks and leading postal zeroes", () => {
    const csv =
      '\uFEFFName,Address,Locality,Country\r\n"Alex, Rivera","10 Main St\r\nUnit 2","Springfield, IL 62704",US\r\nTaro,Street,00123,JP'
    expect(addressesFromCsv(csv)).toEqual([
      "Alex, Rivera\n10 Main St\nUnit 2\nSpringfield, IL 62704\nUS",
      "Taro\nStreet\n00123\nJP",
    ])
    expect(addressesFromCsv("Name,Address\n,,,\nAda,Main Street")).toEqual([
      "Ada\nMain Street",
    ])
    expect(addressesFromCsv('Address\n"One\n\nTwo"')).toEqual(["One\nTwo"])
  })

  it("detects CSV structural errors and a missing address row", () => {
    expect(addressesFromCsv(",,\nA,B,C")).toEqual([])
    expect(addressesFromCsv("First,Address")).toEqual([])
    expect(() => addressesFromCsv('Name,Address\n"Ada,Main')).toThrow(
      /Invalid CSV row/
    )
    expect(() => addressesFromCsv("Name,Address\nAda,Main,two")).toThrow(
      /row 2/
    )
  })
})

describe("label sheet geometry", () => {
  it("matches the Letter and A4 sheet dimensions and keeps each label inside the sheet", () => {
    expect(capacity("letter")).toBe(30)
    expect(capacity("a4")).toBe(14)
    for (const layout of ["letter", "a4"] as const) {
      const stock = layouts[layout]
      const first = labelPosition(layout, 0)
      const nextRow = labelPosition(layout, stock.columns)
      const last = labelPosition(layout, capacity(layout) - 1)
      expect(nextRow.x).toEqual(first.x)
      expect(nextRow.y - first.y).toBeCloseTo(stock.pitchY)
      expect(last.x + stock.width + first.x).toBeCloseTo(stock.paperWidth)
      expect(last.y + stock.height + first.y).toBeCloseTo(stock.paperHeight)
    }
    expect(labelPosition("letter", 1).x / 25.4).toBeCloseTo(2.9375)
    expect(labelPosition("a4", 1)).toEqual({ x: 106.27, y: 15.15 })
  })

  it("fills the physical slots once and reuses only the first sheet offset", () => {
    expect(makeSheets([], "letter", 30)).toEqual([])
    const records = Array.from(
      { length: 32 },
      (_, index) => "Address " + (index + 1)
    )
    const sheets = makeSheets(records, "letter", 30)
    expect(sheets.map((sheet) => sheet.length)).toEqual([1, 30, 1])
    expect(sheets[0]![0]).toEqual({ address: "Address 1", index: 0, slot: 29 })
    expect(sheets[1]![0]?.slot).toBe(0)
    expect(sheets[2]![0]?.slot).toBe(0)
    expect(sheets.flat().map(({ address }) => address)).toEqual(records)
  })
})
