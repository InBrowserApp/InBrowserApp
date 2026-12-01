import { describe, expect, it } from "vitest"

import {
  areaAt,
  areaNameFor,
  createArea,
  flexibleTrack,
  gapCss,
  gapValue,
  gridCode,
  presets,
  resizeGrid,
  trackList,
  trackValue,
} from "./grid"

describe("CSS track sizes and spacing", () => {
  it("accepts individual lengths, keywords, flex sizes, and minmax tracks", () => {
    for (const value of [
      "0",
      "1fr",
      "1.25fr",
      ".5rem",
      "40%",
      "MIN-CONTENT",
      "max-content",
      "auto",
      "minmax(100px, 1fr)",
    ]) {
      expect(trackValue(` ${value} `)).toBe(value)
    }
    for (const invalid of [
      "",
      "-1px",
      "1",
      "1fr 2fr",
      "minmax(1fr, 2fr)",
      "minmax(0,\u00a01fr)",
      "repeat(3, 1fr)",
      "4px; color:red",
    ]) {
      expect(trackValue(invalid)).toBeUndefined()
    }
  })

  it("formats equal and separate nonnegative gaps", () => {
    expect(gapValue("")).toBe(0)
    expect(gapValue("0")).toBe(0)
    expect(gapValue(".5")).toBe(0.5)
    expect(gapValue("-1")).toBeUndefined()
    expect(gapValue("10px")).toBeUndefined()
    expect(gapValue("9".repeat(400))).toBeUndefined()
    expect(gapCss(12, 12)).toBe("12px")
    expect(gapCss(12, 16)).toBe("12px 16px")
  })

  it("compresses repeated tracks without losing mixed track order", () => {
    expect(trackList(["1fr"])).toBe("1fr")
    expect(trackList(["1fr", "1fr", "1fr"])).toBe("repeat(3, 1fr)")
    expect(trackList(["1fr", "12px", "1fr"])).toBe("1fr 12px 1fr")
  })
})

describe("named grid areas", () => {
  it("normalizes reversed corners and generates an unused name", () => {
    const first = createArea([], { row: 2, column: 1 }, { row: 1, column: 2 })!
    expect(first).toEqual({
      name: "area-1",
      start: { row: 1, column: 1 },
      end: { row: 2, column: 2 },
    })
    const next = createArea(
      [first],
      { row: 3, column: 2 },
      { row: 3, column: 2 }
    )
    expect(next?.name).toBe("area-2")
    expect(areaAt([first], { row: 2, column: 1 })).toBe(first)
    expect(areaAt([first], { row: 0, column: 1 })).toBeUndefined()
    expect(areaAt([first], { row: 3, column: 1 })).toBeUndefined()
    expect(areaAt([first], { row: 1, column: 0 })).toBeUndefined()
    expect(areaAt([first], { row: 1, column: 3 })).toBeUndefined()
  })

  it("rejects selections covering an occupied cell and allows adjacent ones", () => {
    const cell = { row: 2, column: 2 }
    const existing = [createArea([], cell, cell)!]
    expect(
      createArea(existing, { row: 1, column: 1 }, { row: 3, column: 3 })
    ).toBeUndefined()
    expect(
      createArea(existing, { row: 1, column: 1 }, { row: 1, column: 1 })
    ).toBeDefined()
    expect(
      createArea(existing, { row: 3, column: 1 }, { row: 3, column: 2 })
    ).toBeDefined()
    expect(
      createArea(existing, { row: 1, column: 1 }, { row: 3, column: 1 })
    ).toBeDefined()
    expect(
      createArea(existing, { row: 1, column: 3 }, { row: 3, column: 3 })
    ).toBeDefined()
  })

  it("accepts CSS identifiers and rejects ambiguous keywords or duplicate names", () => {
    const areas = presets.pagePreset.areas
    expect(areaNameFor(" 主内容 ", areas, "main")).toBe("主内容")
    expect(areaNameFor("_section-2", areas, "main")).toBe("_section-2")
    expect(areaNameFor("main", areas, "main")).toBe("main")
    for (const invalid of [
      "",
      "2main",
      "side bar",
      "revert-layer",
      "SPAN",
      "auto",
      "header",
      "<img>",
    ]) {
      expect(areaNameFor(invalid, areas, "main")).toBeUndefined()
    }
  })

  it("preserves surviving areas when the grid is resized", () => {
    const fewerColumns = resizeGrid(presets.pagePreset, "columns", 1)
    expect(fewerColumns.columns).toEqual([flexibleTrack])
    expect(fewerColumns.areas.map(({ name }) => name)).toEqual([
      "header",
      "sidebar",
      "footer",
    ])
    expect(fewerColumns.areas[0]?.end).toEqual({ row: 1, column: 1 })
    const extraRows = resizeGrid(fewerColumns, "rows", 4)
    expect(extraRows.areas[1]?.end).toEqual({ row: 2, column: 1 })
    expect(extraRows.rows).toEqual([...presets.pagePreset.rows, flexibleTrack])
  })
})

describe("grid snippets", () => {
  it("uses a shared name in the template, item rule, and corresponding HTML", () => {
    const code = gridCode(presets.pagePreset)!
    expect(code.css).toContain(
      '    "header header header"\n    "sidebar main main"\n    "footer footer footer";'
    )
    expect(code.css).toContain(
      "grid-template-columns: repeat(3, minmax(0, 1fr));"
    )
    expect(code.css).toContain(".layout__main { grid-area: main; }")
    expect(code.html).toContain('<div class="layout__main">main</div>')
  })

  it("outputs areas in visual order and writes a dot for each unoccupied cell", () => {
    const areas = [
      { name: "b", start: { row: 2, column: 1 }, end: { row: 2, column: 1 } },
      { name: "c", start: { row: 1, column: 3 }, end: { row: 1, column: 3 } },
      { name: "a", start: { row: 1, column: 1 }, end: { row: 1, column: 1 } },
    ]
    const code = gridCode({ ...presets.emptyPreset, rowGap: "8", areas })!
    expect(code.css).toContain('    "a . c"\n    "b . ."\n    ". . .";')
    expect(code.css).toContain("gap: 8px 12px;")
    expect(
      [...code.html.matchAll(/layout__(\w+)/g)].map((match) => match[1])
    ).toEqual(["a", "c", "b"])
  })

  it("omits area rules for an empty grid and blocks invalid CSS output", () => {
    expect(gridCode(presets.emptyPreset)?.css).not.toContain(
      "grid-template-areas"
    )
    expect(gridCode({ ...presets.emptyPreset, rows: [""] })).toBeUndefined()
    expect(
      gridCode({ ...presets.emptyPreset, columns: ["red"] })
    ).toBeUndefined()
    expect(gridCode({ ...presets.emptyPreset, rowGap: "-1" })).toBeUndefined()
    expect(
      gridCode({ ...presets.emptyPreset, columnGap: "-1" })
    ).toBeUndefined()
  })
})
