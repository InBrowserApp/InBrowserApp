import type messages from "./messages/en.json"

export type Messages = typeof messages
export type Kind = "group" | "dataset" | "link" | "datatype"

export type Entry = { name: string; path: string; kind: Kind }
export type Attribute = { name: string; type: string; value: string | null }
export type ObjectInfo = {
  entry: Entry
  children: Entry[]
  attributes: Attribute[]
  shape?: number[] | null
  type?: string
  target?: string
}

export type Coordinates = { indices: number[]; row: number; column: number }
export type Slice = {
  rows: string[][]
  fields: string[] | null
  startRow: number
  startColumn: number
}

export const ROWS = 24
export const COLUMNS = 12

export type Command =
  | { type: "open"; file: File }
  | { type: "inspect"; path: string }
  | { type: "slice"; path: string; coordinates: Coordinates }

export type Request = { id: number; command: Command }
export type Response =
  | { id: number; info: ObjectInfo | Slice }
  | { id: number; error: true }
