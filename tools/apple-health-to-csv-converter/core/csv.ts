export const headers = [
  "type",
  "value",
  "unit",
  "startDate",
  "endDate",
  "creationDate",
  "sourceName",
  "sourceVersion",
]
export type Group = {
  type: string
  total: number
  preview: string[][]
  body: Blob
}
export type Result =
  | { groups: Group[] }
  | { error: "large" | "zip" | "invalid" | "empty" | "error" }
export function csv(groups: Group[]) {
  return new Blob(
    ["\uFEFF", headers.join(",") + "\r\n", ...groups.map((g) => g.body)],
    { type: "text/csv;charset=utf-8" }
  )
}
export function label(type: string) {
  return type.replace(
    /^HK(?:Quantity|Category|Correlation)TypeIdentifier(?=.)/,
    ""
  )
}
