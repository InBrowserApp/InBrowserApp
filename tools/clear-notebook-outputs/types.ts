import type english from "./messages/en.json"
export type Messages = { readonly [Key in keyof typeof english]: string }
export type Reply =
  | "failed"
  | "limit"
  | "empty"
  | {
      blob: Blob
      outputs: number
      counts: number
      widgets: boolean
    }
