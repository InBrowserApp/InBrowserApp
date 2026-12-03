import { makeTable } from "./core/join"

export const example = {
  first: {
    name: "prices.csv",
    table: makeTable([
      ["SKU", "Product", "Price"],
      ["P-104", "Desk lamp", "24.95"],
      ["P-205", "USB-C cable", "9.50"],
      ["P-381", "Keyboard", "49.00"],
    ]),
  },
  second: {
    name: "inventory.csv",
    table: makeTable([
      ["SKU", "In stock"],
      ["P-205", "42"],
      ["P-104", "13"],
      ["P-410", "8"],
    ]),
  },
}
