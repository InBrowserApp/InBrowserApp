import { expect, it } from "vitest"
import { chooseColumns, joinTables, makeTable, uniqueNames } from "./join"

it("returns every matching pair and unmatched rows from both sides", () => {
  const first = makeTable([
    ["SKU", "Name", "Quantity"],
    ["0012", "Cable", ""],
    ["0012", "Adapter", "2"],
    ["12", "Lamp", "4"],
    ["", "No SKU"],
  ])
  const second = makeTable([
    ["Product code", "Quantity"],
    ["0012", "8"],
    ["0012", "7"],
    ["012", "9"],
    [" ", "5"],
    ["X", "6"],
  ])
  const result = joinTables(first, second, 0, 0, "Status")
  expect(result.headers).toEqual([
    "Status",
    "SKU",
    "Name",
    "Quantity",
    "Quantity (2)",
  ])
  expect(result.counts).toEqual({
    all: 9,
    matched: 4,
    firstOnly: 2,
    secondOnly: 3,
  })
  expect(Array.from(result.rows("matched"), (row) => row.cells)).toEqual([
    ["0012", "Cable", "", "8"],
    ["0012", "Cable", "", "7"],
    ["0012", "Adapter", "2", "8"],
    ["0012", "Adapter", "2", "7"],
  ])
  expect(Array.from(result.rows("firstOnly"), (row) => row.cells)).toEqual([
    ["12", "Lamp", "4", ""],
    ["", "No SKU", "", ""],
  ])
  expect(Array.from(result.rows("secondOnly"), (row) => row.cells)).toEqual([
    ["012", "", "", "9"],
    [" ", "", "", "5"],
    ["X", "", "", "6"],
  ])
  expect(Array.from(result.rows("all"))).toHaveLength(9)
})

it("keeps ragged rows, rejects empty input, and resolves literal heading collisions", () => {
  const first = makeTable([
    [],
    ["ID", "Value", "Value (2)"],
    ["ID-1", "A", "B", "C"],
  ])
  const second = makeTable([["ID", "Value"], ["ID-2"], ["ID-3", ""]])
  expect(first.headers).toEqual(["ID", "Value", "Value (2)", "#4"])
  expect(uniqueNames(["Value", "Value", "Value", "Value (2)"])).toEqual([
    "Value",
    "Value (3)",
    "Value (4)",
    "Value (2)",
  ])
  expect(
    Array.from(
      joinTables(first, second, 0, 1, "Status").rows("all"),
      (row) => row.cells
    )
  ).toEqual([
    ["ID-1", "A", "B", "C", ""],
    ["", "", "", "", "ID-2"],
    ["", "", "", "", "ID-3"],
  ])
  expect(() => makeTable([[" "], []])).toThrow("The CSV needs column headers")
})

it("suggests unambiguous shared columns and respects explicit choices", () => {
  const first = makeTable([["SKU", "Item", "Order_ID"]])
  const second = makeTable([["item", "order id", "SKU", "SKU"]])
  expect(chooseColumns(first, second)).toEqual([2, 1])
  expect(chooseColumns(first, second, 0)).toEqual([0, -1])
  expect(chooseColumns(first, second, 1)).toEqual([1, 0])
  expect(chooseColumns(first, second, undefined, 3)).toEqual([0, 3])
  expect(chooseColumns(first, second, 1, 2)).toEqual([1, 2])
  expect(chooseColumns(first, second, -1)).toEqual([-1, -1])
  expect(chooseColumns(first, makeTable([["Item"]]))).toEqual([-1, -1])
  expect(chooseColumns(first, makeTable([["Other"]]))).toEqual([-1, -1])
  expect(chooseColumns(makeTable([["ID", "ID"]]), makeTable([["ID"]]))).toEqual(
    [-1, -1]
  )
})

it("prefers SKU over a generic row ID and never guesses a price as the key", () => {
  expect(
    chooseColumns(
      makeTable([["ID", "SKU", "Price"]]),
      makeTable([["ID", "SKU", "Stock"]])
    )
  ).toEqual([1, 1])
  expect(
    chooseColumns(
      makeTable([["SKU", "Price"]]),
      makeTable([["Product code", "Price", "Stock"]])
    )
  ).toEqual([-1, -1])
})

it("keeps explicit blank records after the header and never matches blank keys", () => {
  const first = makeTable([[""], ["SKU", "Price"], ["", ""], ["A", "5"]])
  const second = makeTable([["SKU"], [""], ["A"]])
  const result = joinTables(first, second, 0, 0, "Status")
  expect(result.counts).toEqual({
    all: 3,
    matched: 1,
    firstOnly: 1,
    secondOnly: 1,
  })
})

it("treats a missing first-file key cell as an unmatched record", () => {
  const first = makeTable([["Price", "SKU"], ["5"]])
  const second = makeTable([["SKU"]])
  expect(
    Array.from(joinTables(first, second, 1, 0, "Status").rows("all"))
  ).toEqual([{ status: "firstOnly", cells: ["", "5"] }])
})
