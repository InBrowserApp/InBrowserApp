import type { Book, Cell } from "./core/compare"

export function budget(updated: boolean): Book {
  const budget = new Map<string, Cell>([
    ["A2", { value: '"Rent"' }],
    ["B2", { value: "1200" }],
    ["A3", { value: '"Supplies"' }],
    ["B3", { value: "300" }],
    ["A4", { value: '"Total"' }],
    ["B4", { value: "1500", formula: updated ? "=B2+B3" : "=SUM(B2:B3)" }],
  ])
  const plan = new Map<string, Cell>([
    ["C3", { value: updated ? "1750" : "1600" }],
    [updated ? "C5" : "D4", { value: updated ? "100" : "200" }],
  ])
  return new Map([
    ["Budget", budget],
    ["Plan", plan],
    [updated ? "Forecast" : "Archive", new Map()],
  ])
}
