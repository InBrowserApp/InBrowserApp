import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

export type Feedback = {
  sheet: string
  address: string
  kind: "note" | "comment" | "reply"
  author: string
  text: string
}
export type Reply = Feedback[] | "failed" | "limit"
