import type en from "./messages/en.json"

export type Messages = typeof en
export type FieldValue = string | boolean | undefined
export type FormFields = Map<string, FieldValue>
export type PdfResult =
  | { state: "ready"; fields: FormFields }
  | { state: "noFields" | "xfa" | "unreadable" }
export type Entry = { id: number; name: string } & (
  | PdfResult
  | { state: "read" }
)
export type WorkbookRow = { id: number; name: string; fields: FormFields }
