import type messages from "./messages/en.json"

export type Messages = typeof messages
export type Category = "request" | "dns" | "connection" | "other"
export const pageSize = 25
export const fileLimit = 100
export const parameterLimit = 8000

export type Source = {
  key: string
  id: string
  type: string
  categories: Category[]
  target: string | null
  targets: string[]
  count: number
  failures: { label: string; index: number }[]
}

export type Event = {
  type: string
  time: number | null
  phase: "begin" | "end" | null
  failure: string | null
  parameters: string | null
  truncated: boolean
  related: string | null
}

export type Request =
  | { kind: "open"; file: File }
  | { kind: "details"; key: string; page: number }
export type SourcePage = {
  kind: "details"
  key: string
  page: number
  events: Event[]
}
export type Response =
  | { kind: "opened"; sources: Source[]; count: number }
  | SourcePage
  | { kind: "error"; reason: "invalid" | "tooLarge" }
