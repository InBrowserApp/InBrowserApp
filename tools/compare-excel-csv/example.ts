import { toSheet } from "./core/table"

const original = "supplier-prices-nov.csv"
const updated = "supplier-prices-dec.csv"

export const example = {
  original: {
    name: original,
    sheets: [
      toSheet(original, [
        ["SKU", "Product", "Price"],
        ["LP-100", "Desk lamp", "29.95"],
        ["LP-200", "Floor lamp", "79.00"],
        ["CB-010", "USB-C cable", "9.50"],
      ]),
    ],
  },
  updated: {
    name: updated,
    sheets: [
      toSheet(updated, [
        ["SKU", "Product", "Price"],
        ["CB-010", "USB-C cable", "9.50"],
        ["LP-100", "Desk lamp", "27.95"],
        ["ST-220", "Monitor stand", "32.00"],
      ]),
    ],
  },
}
