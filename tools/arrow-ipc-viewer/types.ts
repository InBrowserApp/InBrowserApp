import type messages from "./messages/en.json"

export type Messages = typeof messages

export type Field = {
  name: string
  type: string
  nullable: boolean
  children: Field[]
}

export type Info = { fields: Field[]; count: number; pageSize: number }
export type Rows = (string | null)[][]
export type Failure = "legacy" | "bigEndian" | "invalid"

export type Request =
  | { type: "open"; file: File }
  | { type: "page"; index: number }
export type Response =
  | { type: "open"; info: Info; rows: Rows }
  | { type: "page"; index: number; rows: Rows }
  | { type: "error"; reason: Failure }
