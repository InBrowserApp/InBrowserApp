import type messages from "./messages/en.json"

export type Messages = typeof messages

export type Attribute = { name: string; type: string; value: string }
export type Dimension = { name: string; length: number; unlimited: boolean }
type Variable = {
  name: string
  type: string
  dimensions: Dimension[]
  attributes: Attribute[]
}
export type Info = {
  format: "CDF-1" | "CDF-2"
  dimensions: Dimension[]
  variables: Variable[]
  attributes: Attribute[]
}
export type Sample = { total: number; values: string[] }
export type Request =
  | { type: "open"; file: File }
  | { type: "sample"; index: number }
export type Response =
  | { type: "open"; info: Info }
  | { type: "sample"; index: number; sample: Sample | null }
  | { type: "error"; reason: "invalid" | "unsupported" }
