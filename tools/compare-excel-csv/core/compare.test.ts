import { describe, expect, it } from "vitest"
import { compareSheets } from "./compare"
import { columnNames, chooseKeys, toSheet } from "./table"

describe("compare Sheets", () => {
  it("matches keys and fields across reordered rows and columns", () => {
    const original = toSheet("Old", [
      ["SKU", "Price", "Notes", "Discontinued field"],
      ["0012", "15", "Old stock", "Legacy"],
      ["12", "15", "Current stock"],
      ["B", "9"],
    ])
    const updated = toSheet("New", [
      ["Notes", "Product ID", "Price", "Stock"],
      ["", "C", "3", "8"],
      ["Current stock", "12", "15"],
      ["", "0012", "13"],
    ])
    expect(compareSheets(original, updated, 0, 1)).toEqual({
      differences: {
        counts: { added: 1, removed: 1, changed: 1, unchanged: 1 },
        details: [
          {
            key: "0012",
            change: "changed",
            column: "Price",
            before: "15",
            after: "13",
          },
          {
            key: "0012",
            change: "changed",
            column: "Notes",
            before: "Old stock",
            after: "",
          },
          {
            key: "0012",
            change: "changed",
            column: "Discontinued field",
            before: "Legacy",
            after: "",
          },
          {
            key: "B",
            change: "removed",
            column: "Price",
            before: "9",
            after: "",
          },
          {
            key: "C",
            change: "added",
            column: "Price",
            before: "",
            after: "3",
          },
          {
            key: "C",
            change: "added",
            column: "Stock",
            before: "",
            after: "8",
          },
        ],
      },
    })
  })

  it("identifies all duplicate and blank keys with the source row number", () => {
    const original = toSheet("Old", [
      [],
      ["SKU", "Qty"],
      ["A", "2"],
      [],
      ["", "3"],
      ["A", "4"],
      ["A", "5"],
    ])
    const updated = toSheet("New", [
      ["ID", "Qty"],
      ["  ", "1"],
    ])
    expect(compareSheets(original, updated, 0, 0)).toEqual({
      issues: [
        { side: "original", row: 5, key: "", kind: "blankKey" },
        { side: "original", row: 3, key: "A", kind: "duplicateKey" },
        { side: "original", row: 6, key: "A", kind: "duplicateKey" },
        { side: "original", row: 7, key: "A", kind: "duplicateKey" },
        { side: "updated", row: 2, key: "  ", kind: "blankKey" },
      ],
    })
  })

  it("includes records made up of only their key", () => {
    const original = toSheet("Old", [["SKU"], ["A"]])
    const updated = toSheet("New", [["SKU"], ["B"], ["A "]])
    expect(compareSheets(original, updated, 0, 0).differences?.details).toEqual(
      [
        { key: "A", change: "removed", column: "", before: "", after: "" },
        { key: "B", change: "added", column: "", before: "", after: "" },
        { key: "A ", change: "added", column: "", before: "", after: "" },
      ]
    )
  })

  it("preserves extra cells, duplicate headings, and one-column key selection", () => {
    const sheet = toSheet("Data", [
      ["SKU", "Stock", "Stock"],
      ["xyz", "5", "6", "7"],
    ])
    expect(columnNames(sheet.columns)).toEqual([
      "SKU",
      "Stock",
      "Stock (2)",
      "#4",
    ])
    expect(toSheet("Empty", [[], [" "]]).columns).toEqual([])
  })

  it("keeps duplicate headers distinct from literal numbered headers", () => {
    const original = toSheet("Original", [
      ["ID", "Price", "Price", "Price (2)"],
      ["A", "1", "2", "3"],
    ])
    const updated = toSheet("Updated", [
      ["ID", "Price", "Price", "Price (2)"],
      ["A", "1", "5", "6"],
    ])
    expect(
      compareSheets(original, updated, 0, 0).differences?.details.map(
        ({ column }) => column
      )
    ).toEqual(["Price (3)", "Price (2)"])
  })

  it("suggests a column only when both files share a likely key", () => {
    const original = toSheet("Original", [["SKU", "Order ID"]])
    const updated = toSheet("Updated", [["order_id", "Product ID"]])
    expect(chooseKeys(original, updated)).toEqual([1, 0])
    expect(chooseKeys(original, toSheet("Other", [["Number"]]))).toEqual([
      -1, -1,
    ])
  })

  it("follows an explicit key only when the other sheet has an unambiguous match", () => {
    const original = toSheet("Original", [["SKU", "Order ID"]])
    const updated = toSheet("Updated", [["order_id", "SKU", "SKU"]])
    expect(chooseKeys(original, updated)).toEqual([1, 0])
    expect(chooseKeys(original, updated, 1)).toEqual([1, 0])
    expect(chooseKeys(original, updated, 0)).toEqual([0, -1])
    expect(chooseKeys(original, updated, undefined, 2)).toEqual([0, 2])
    expect(chooseKeys(original, updated, 1, 2)).toEqual([1, 2])
    expect(chooseKeys(original, updated, -1)).toEqual([-1, -1])
  })

  it("treats absent trailing cells as blank even when the header declares them", () => {
    const original = toSheet("Original", [
      ["ID", "Price"],
      ["X", "1"],
    ])
    const updated = toSheet("Updated", [["ID", "Price"], ["X"]])
    expect(compareSheets(original, updated, 0, 0).differences?.details).toEqual(
      [{ key: "X", change: "changed", column: "Price", before: "1", after: "" }]
    )
    const other = toSheet("Other", [["Price", "ID"], ["1"]])
    expect(compareSheets(original, other, 0, 1).issues).toEqual([
      { kind: "blankKey", side: "updated", row: 2, key: "" },
    ])
  })
})
