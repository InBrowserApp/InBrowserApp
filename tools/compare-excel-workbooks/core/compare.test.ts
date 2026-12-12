import { expect, test } from "vitest"
import { compare, csvReport, type Book, type Cell } from "./compare"
import { budget } from "../example"
import m from "../messages/en.json"

function book(values: Record<string, Cell>): Book {
  return new Map([["Sheet1", new Map(Object.entries(values))]])
}

test("includes changed formulas with equal results and changed saved values with equal formulas", () => {
  const before = book({
    C10: { value: "5", formula: "=A10" },
    A2: { value: "0", formula: "=A1" },
    B3: { value: "3" },
    D2: { value: '"3"' },
    A10: { value: "123" },
  })
  const after = book({
    C10: { value: "5", formula: "=A10+0" },
    A2: { value: "1", formula: "=A1" },
    B3: { value: "3", formula: "=1+2" },
    D2: { value: "3" },
    A10: { value: "123" },
  })
  expect(compare(before, after).map((row) => [row.address, row.kind])).toEqual([
    ["A2", "value"],
    ["D2", "value"],
    ["B3", "formula"],
    ["C10", "formula"],
  ])
})

test("reports a sheet once and ignores workbook tab order", () => {
  const left = budget(false)
  const right = budget(true)
  expect(compare(left, new Map([...left].reverse()))).toEqual([])
  const changes = compare(left, right)
  expect(
    changes.map(({ sheet, address, kind }) => [sheet, address, kind])
  ).toEqual([
    ["Budget", "B4", "formula"],
    ["Plan", "C3", "value"],
    ["Plan", "D4", "removedCell"],
    ["Plan", "C5", "addedCell"],
    ["Archive", undefined, "removedSheet"],
    ["Forecast", undefined, "addedSheet"],
  ])
  const csv = csvReport(changes, m)
  expect(csv).toContain(
    `Budget,B4,Formula changed,"'=SUM(B2:B3)","'=B2+B3",1500,1500`
  )
  expect(csv).toContain("Archive,,Sheet removed,,,,")
  expect(csv).toContain("Plan,D4,Cell cleared,,,200,")
  expect(csv).toContain("Plan,C5,Cell added,,,,100")
})

test("represents missing results separately from zero", () => {
  const a = book({ B4: { value: "", formula: "=B1+B2" } })
  const b = book({ B4: { value: "0", formula: "=B1+B2" } })
  expect(compare(a, b)[0]?.kind).toBe("value")
})

test("escapes worksheet expressions but keeps negative scientific notation numeric", () => {
  const csv = csvReport(
    [
      {
        sheet: "+1-2",
        kind: "value",
        before: { value: "-1e-9" },
        after: { value: "-5.5" },
      },
      { sheet: "-2023-2024", kind: "removedSheet" },
    ],
    m
  )
  expect(csv).toContain(`"'+1-2",,Value changed,,,-1e-9,-5.5`)
  expect(csv).toContain(`"'-2023-2024",,Sheet removed`)
})
