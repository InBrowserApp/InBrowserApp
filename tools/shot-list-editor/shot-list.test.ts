import { describe, expect, it } from "vitest"

import {
  blankShot,
  exportShots,
  importShots,
  initialShots,
  moveShot,
  readDraft,
} from "./shot-list"

const bytes = (text: string) => new TextEncoder().encode(text)

describe("shot list CSV", () => {
  it("preserves shot IDs, quoted notes, UTF-8 and completion when reopened", () => {
    const { id, ...details } = {
      ...blankShot("test"),
      scene: "12A",
      shot: "03",
      size: "大特写",
      description: '  手部，门把手。\n演员说 "等一下"  ',
      captured: true,
    }
    const csv = exportShots([{ id, ...details }])
    expect(
      csv.startsWith("\uFEFFscene,shot,size,description,captured\r\n")
    ).toBe(true)
    expect(importShots(bytes(csv), "list.csv")).toEqual([details])
  })

  it("escapes spreadsheet formula cells and retains literal punctuation", () => {
    const { id, ...details } = {
      ...blankShot("test"),
      scene: "=12+1",
      shot: "'03",
      description: "  @actor at the door",
      size: "-1",
    }
    const csv = exportShots([{ id, ...details }])
    expect(csv).toContain('"\'=12+1"')
    expect(csv).toContain("\"''03\"")
    expect(csv).toContain('"\'  @actor at the door"')
    expect(csv).toContain('"\'-1"')
    expect(importShots(bytes(csv), "list.csv")).toEqual([details])
  })

  it("accepts common headers in a different order and optional values", () => {
    const csv =
      'Shot Description;Filmed;Shot Number\r\n"Wide; window";yes;001\r\nInsert;;002'
    expect(importShots(bytes(csv), "list.csv")).toEqual([
      {
        scene: "",
        shot: "001",
        size: "",
        description: "Wide; window",
        captured: true,
      },
      {
        scene: "",
        shot: "002",
        size: "",
        description: "Insert",
        captured: false,
      },
    ])
    expect(importShots(bytes(exportShots(initialShots)), "empty.csv")).toEqual(
      []
    )
  })

  it("reads semicolons as prose under a one-column description header", () => {
    const csv = "description\nWide; actor enters\nClose up; hand on door"
    expect(
      importShots(bytes(csv), "list.csv").map((row) => row.description)
    ).toEqual(["Wide; actor enters", "Close up; hand on door"])
  })

  it("uses populated alternate columns when a primary column is blank", () => {
    const csv = "shot,description,notes,captured,filmed\n03,,Actor enters,,true"
    expect(importShots(bytes(csv), "list.csv")).toEqual([
      {
        scene: "",
        shot: "03",
        size: "",
        description: "Actor enters",
        captured: true,
      },
    ])
  })

  it("rejects an unrelated table, malformed CSV and unknown capture state", () => {
    expect(() =>
      importShots(bytes("product,price\nPen,1"), "list.csv")
    ).toThrow("Missing shot or description")
    expect(() =>
      importShots(bytes('shot,description\n5,"poorly closed'), "list.csv")
    ).toThrow("invalid")
    expect(() =>
      importShots(bytes("shot,captured\n1,maybe"), "list.csv")
    ).toThrow("Invalid captured value")
  })
})

describe("shot list draft", () => {
  it("moves shots with their descriptions and capture state", () => {
    const first = blankShot("a")
    const second = {
      ...blankShot("b"),
      description: "Wide shot",
      captured: true,
    }
    const shots = [first, second]
    expect(moveShot(shots, "b", -1)).toEqual([second, first])
    expect(moveShot(shots, "b", 1)).toEqual(shots)
    const third = blankShot("c")
    expect(moveShot([first, second, third], "c", -1, true)).toEqual([
      third,
      second,
      first,
    ])
    expect(readDraft(shots)).toEqual(shots)
    expect(readDraft([])).toEqual([])
    expect(() => readDraft([first, first])).toThrow("Invalid shot")
  })
})
