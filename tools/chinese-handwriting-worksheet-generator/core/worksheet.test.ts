import { describe, expect, it } from "vitest"
import { practiceRows, worksheets } from "./worksheet"

describe("Chinese handwriting practice rows", () => {
  it("uses contextual readings while keeping the original characters", () => {
    const rows = practiceRows("重庆银行，行走\n重慶銀行")
    expect(rows.map(({ character }) => character).join("")).toBe(
      "重庆银行行走重慶銀行"
    )
    expect(rows.map(({ reading }) => reading)).toEqual([
      "chóng",
      "qìng",
      "yín",
      "háng",
      "xíng",
      "zǒu",
      "chóng",
      "qìng",
      "yín",
      "háng",
    ])
  })

  it("keeps unfamiliar Han characters and attached variation selectors", () => {
    const rows = practiceRows("A𠮷\u{E0100}口\uFE00型\u{1f389}\uFE0F，女儿2026")
    expect(rows.map(({ character, reading }) => [character, reading])).toEqual([
      ["𠮷\u{E0100}", ""],
      ["口\uFE00", "kǒu"],
      ["型", "xíng"],
      ["女", "nǚ"],
      ["儿", "ér"],
    ])
    expect(practiceRows("English 123 🎉\uFE0F")).toEqual([])
  })

  it("has stable identifiers for repeated characters and their contextual readings", () => {
    const rows = practiceRows("银行行走银行")
    const readings = rows.filter(({ character }) => character === "行")
    expect(readings.map(({ reading }) => reading)).toEqual([
      "háng",
      "xíng",
      "háng",
    ])
    expect(new Set(readings.map(({ id }) => id)).size).toBe(3)
    expect(practiceRows("字、银行行走银行").slice(1)).toEqual(rows)
  })

  it("keeps the same row order across all sheets without adding blank pages", () => {
    const rows = practiceRows("一二三四五六七八九十")
    expect(worksheets(rows).map((sheet) => sheet.length)).toEqual([8, 2])
    expect(worksheets(rows).flat()).toEqual(rows)
    expect(worksheets(rows.slice(0, 8))).toEqual([rows.slice(0, 8)])
    expect(worksheets([])).toEqual([])
  })
})
