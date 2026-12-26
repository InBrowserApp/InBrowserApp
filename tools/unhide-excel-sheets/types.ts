import type english from "./messages/en.json"
export type Messages = { readonly [Key in keyof typeof english]: string }
export type HiddenSheet = { name: string; state: "hidden" | "veryHidden" }
export type Reply =
  | "failed"
  | "limit"
  | "protected"
  | "empty"
  | { blob: Blob; sheets: HiddenSheet[] }
