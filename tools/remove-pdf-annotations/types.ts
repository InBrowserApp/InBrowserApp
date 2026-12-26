import type english from "./messages/en.json"
export type Messages = { readonly [Key in keyof typeof english]: string }
export type Reply =
  | "failed"
  | "limit"
  | "empty"
  | "redactions"
  | "signed"
  | "encrypted"
  | {
      blob: Blob
      removed: number
      pages: number
    }
